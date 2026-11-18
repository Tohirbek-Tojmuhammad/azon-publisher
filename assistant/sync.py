"""Claude <-> bot almashinuvi (GitHub Actions ichida).

assistant/ops/*.json  — Claude yozgan buyruqlar (vazifa qo'shish, xabar yuborish) -> botga
assistant/state/tasks.json, inbox.json — botdagi holat -> Claude o'qiydi
assistant/state/files/ — ovozli xabar va fayllar
"""
import glob, hashlib, json, os, subprocess
import requests

ROOT = os.path.dirname(os.path.abspath(__file__))
BOT = os.environ["ASSIST_BOT_TOKEN"].strip()
ADMIN = hashlib.sha256((BOT + ":admin").encode()).hexdigest()
URL = json.load(open(f"{ROOT}/state/deploy.json"))["url"]
H = {"x-admin": ADMIN}
log = []

for path in sorted(glob.glob(f"{ROOT}/ops/*.json")):
    op = json.load(open(path))
    r = requests.post(f"{URL}/admin/apply", headers=H, json=op, timeout=60)
    log.append({"op": os.path.basename(path), "status": r.status_code, "resp": r.text[:300]})
    if r.ok:
        subprocess.run(["git", "rm", "-q", path], check=False)

d = requests.get(f"{URL}/admin/export", headers=H, timeout=60).json()
os.makedirs(f"{ROOT}/state/files", exist_ok=True)
json.dump(d["tasks"], open(f"{ROOT}/state/tasks.json", "w"), ensure_ascii=False, indent=1)
json.dump(d["inbox"], open(f"{ROOT}/state/inbox.json", "w"), ensure_ascii=False, indent=1)
keep = set()
for m in d["inbox"]:
    if m.get("file_id") and m.get("kind") in ("voice", "audio", "photo", "document"):
        ext = {"voice": "ogg", "audio": "mp3", "photo": "jpg"}.get(m["kind"], "bin")
        fn = f"{ROOT}/state/files/{m['id']}.{ext}"
        keep.add(fn)
        if not os.path.exists(fn):
            r = requests.get(f"{URL}/admin/file", headers=H, params={"id": m["file_id"]}, timeout=120)
            if r.ok and len(r.content) < 20_000_000:
                open(fn, "wb").write(r.content)
for fn in glob.glob(f"{ROOT}/state/files/*"):
    if fn not in keep:
        os.remove(fn)
json.dump({"owner_connected": bool(d.get("owner")), "today": d.get("today"), "applied": log},
          open(f"{ROOT}/state/sync.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(log, ensure_ascii=False))
