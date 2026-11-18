"""Yordamchi botni Cloudflare'ga joylaydi (GitHub Actions ichida ishlaydi).

Kerakli secrets: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, ASSIST_BOT_TOKEN.
Natija assistant/state/deploy.json ga yoziladi (Claude Actions loglarini ko'ra olmaydi).
"""
import hashlib, json, os, re, subprocess, sys, time
from datetime import datetime, timezone
import requests

ACC = os.environ["CLOUDFLARE_ACCOUNT_ID"].strip()
CF = {"Authorization": f"Bearer {os.environ['CLOUDFLARE_API_TOKEN'].strip()}"}
BOT = os.environ["ASSIST_BOT_TOKEN"].strip()
API = f"https://api.cloudflare.com/client/v4/accounts/{ACC}"
W = os.path.join(os.path.dirname(__file__), "worker")
STATE = os.path.join(os.path.dirname(__file__), "state", "deploy.json")
out = {"at": datetime.now(timezone.utc).isoformat(), "steps": []}


def step(name, ok, info=""):
    out["steps"].append({"step": name, "ok": ok, "info": str(info)[:800]})
    print(("OK  " if ok else "ERR ") + name, str(info)[:300])


def save():
    os.makedirs(os.path.dirname(STATE), exist_ok=True)
    json.dump(out, open(STATE, "w"), ensure_ascii=False, indent=2)


def main():
    # 1) workers.dev subdomeni
    r = requests.get(f"{API}/workers/subdomain", headers=CF).json()
    sub = (r.get("result") or {}).get("subdomain")
    if not sub:
        for cand in ["tohirbek", "tohirbek-yordam", f"tohirbek-{int(time.time()) % 100000}"]:
            r = requests.put(f"{API}/workers/subdomain", headers=CF, json={"subdomain": cand}).json()
            if r.get("success"):
                sub = cand
                break
    step("subdomain", bool(sub), sub or r)
    if not sub:
        return

    # 2) KV
    r = requests.get(f"{API}/storage/kv/namespaces?per_page=100", headers=CF).json()
    ns = next((n["id"] for n in r.get("result") or [] if n["title"] == "tohirbek_yordamchi"), None)
    if not ns:
        r = requests.post(f"{API}/storage/kv/namespaces", headers=CF, json={"title": "tohirbek_yordamchi"}).json()
        ns = (r.get("result") or {}).get("id")
    step("kv", bool(ns), ns or r)
    if not ns:
        return
    toml = open(f"{W}/wrangler.toml").read().replace("__KV_ID__", ns)
    open(f"{W}/wrangler.toml", "w").write(toml)

    env = {**os.environ, "CLOUDFLARE_API_TOKEN": os.environ["CLOUDFLARE_API_TOKEN"].strip(), "CLOUDFLARE_ACCOUNT_ID": ACC}
    # 3) deploy
    for attempt in range(4):  # birinchi yuklashdan keyin Cloudflare bir oz kechikadi
        p = subprocess.run(["npx", "-y", "wrangler@4", "deploy"], cwd=W, env=env, capture_output=True, text=True)
        log = p.stdout + p.stderr
        if p.returncode == 0:
            break
        time.sleep(20)
    m = re.search(r"https://[a-z0-9.-]+\.workers\.dev", log)
    url = m.group(0) if m else f"https://tohirbek-yordamchi.{sub}.workers.dev"
    step("deploy", p.returncode == 0, url if p.returncode == 0 else log[-800:])
    if p.returncode != 0:
        return
    out["url"] = url

    # 4) bot token secret
    p = subprocess.run(["npx", "-y", "wrangler@4", "secret", "put", "BOT_TOKEN"], cwd=W, env=env,
                       input=BOT, capture_output=True, text=True)
    step("secret", p.returncode == 0, (p.stdout + p.stderr)[-300:])

    # 5) webhook + menyu
    admin = hashlib.sha256((BOT + ":admin").encode()).hexdigest()
    res = None
    for _ in range(8):  # yangi workers.dev manzil bir oz kechroq ochiladi
        try:
            r = requests.post(f"{url}/admin/setup", headers={"x-admin": admin}, timeout=30)
            if r.ok:
                res = r.json()
                break
        except Exception as e:  # noqa
            pass
        time.sleep(15)
    step("setup", bool(res and res.get("webhook", {}).get("ok")), res)
    if res:
        out["bot"] = res.get("bot")
        out["owner_connected"] = bool(res.get("owner"))
        claim = hashlib.sha256((BOT + ":claim").encode()).hexdigest()[:12]
        out["connect_link"] = f"https://t.me/{res.get('bot')}?start={claim}"


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        step("exception", False, repr(e))
    save()
    sys.exit(0 if all(s["ok"] for s in out["steps"]) else 1)
