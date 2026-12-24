"""Har kuni 09:00 (Istanbul) da bugungi va ertangi post rejasini Telegram'ga yuboradi."""
import datetime as dt
import json
import os
import sys
import time
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import run  # noqa: E402

TZ = ZoneInfo("Europe/Istanbul")


def day_label(d, base):
    name = "Bugun" if d == base else "Ertaga"
    return f"{name}, {d.day}-{run._OYLAR[d.month - 1]}"


TG_CHANNELS = [  # hisobotda doim birinchi, shu tartibda
    ("moliya_kanal", "Islom moliyasi"),
    ("arab_kanal", "Arab tili va Qur'on"),
]
IG_ORDER = ["ilm_chashmalari", "registon", "mezana"]


def load_manual():
    path = os.path.join(ROOT, "manual_schedule.json")
    if not os.path.exists(path):
        return []
    out = []
    for m in run.load(path).get("items", []):
        t = dt.datetime.fromisoformat(m["at"])
        if t.tzinfo is None:
            t = t.replace(tzinfo=TZ)
        out.append((t.astimezone(TZ), "telegram", m["account"], m["title"], False, m.get("kind")))
    return out


KINDS = {"video": "video", "reel": "video", "image": "rasm", "carousel": "rasm",
         "album": "rasm", "text": "matn", "document": "fayl"}


def kind_of(it):
    if it.get("type") == "story":
        m = str(it.get("media", "")).lower()
        return "video" if m.endswith((".mp4", ".mov")) else "rasm"
    return KINDS.get(it.get("type"))


def collect():
    rows = load_manual()
    for it in run.load(run.QUEUE):
        if it.get("status", "pending") != "pending":
            continue
        if it["platform"] == "telegram" and it["account"] == "tohirbek":
            continue  # sizga yuboriladigan nusxalar rejaga kirmaydi
        t = dt.datetime.fromisoformat(it["at"]).astimezone(TZ)
        rows.append((t, it["platform"], it["account"], run.post_title(it), True, kind_of(it)))
    return rows


def line(t, title, bot, kind=None):
    k = f"({kind}) " if kind else ""
    return f"  • {t:%H:%M} — {k}«{title}»" + (" 🤖" if bot else "")


def build(now=None):
    now = (now or dt.datetime.now(dt.timezone.utc)).astimezone(TZ)
    today = now.date()
    acc = run.load(run.ACCOUNTS)
    rows = collect()
    out = ["🗓 Kunlik reja"]
    for d in (today, today + dt.timedelta(days=1)):
        day = sorted((r for r in rows if r[0].date() == d), key=lambda r: r[0])
        out += ["", f"📌 {day_label(d, today)}", "", "📢 TELEGRAM KANALLAR"]
        for key, label in TG_CHANNELS:
            items = [r for r in day if r[1] == "telegram" and r[2] == key]
            out.append(f"{label}:")
            out += [line(r[0], r[3], r[4], r[5]) for r in items] or ["  — post yo'q"]
        ig = [r for r in day if r[1] == "instagram"]
        out += ["", "📸 INSTAGRAM"]
        if not ig:
            out.append("  — post yo'q")
        keys = sorted({r[2] for r in ig}, key=lambda k: IG_ORDER.index(k) if k in IG_ORDER else 99)
        for k in keys:
            name = acc["instagram"].get(k, {}).get("name", k).replace(" (Instagram)", "")
            out.append(f"{name}:")
            out += [line(r[0], r[3], r[4], r[5]) for r in ig if r[2] == k]
    out += ["", "🤖 — bot o'zi joylaydi; belgisizlarini siz kanalga qo'lda rejalagansiz."]
    return "\n".join(out)


def token_warnings(days=10):
    """Instagram tokeni muddati yaqin yoki ishlamay qolgan bo'lsa ogohlantirish qatorlari."""
    secret = (os.environ.get("META_APP_SECRET") or "").strip()
    if not secret:
        return []
    import requests
    import tokenstore
    out = []
    for key, a in run.load(run.ACCOUNTS).get("instagram", {}).items():
        name = a.get("name", key).replace(" (Instagram)", "")
        try:
            tok = tokenstore.load(a["token_secret"])
            d = requests.get("https://graph.facebook.com/v25.0/debug_token", params={
                "input_token": tok, "access_token": f"1591508138964629|{secret}"}, timeout=60).json().get("data", {})
        except Exception:  # noqa: BLE001
            continue
        exp = d.get("expires_at") or 0
        if not d.get("is_valid"):
            out.append(f"⚠️ {name}: Publisher ulanishi ishlamayapti — qayta ulash kerak")
        elif exp:
            left = (dt.datetime.fromtimestamp(exp, TZ).date() - dt.datetime.now(TZ).date()).days
            if left <= days:
                e = dt.datetime.fromtimestamp(exp, TZ)
                out.append(f"⚠️ {name}: Publisher ulanishi {e.day}-{run._OYLAR[e.month - 1]} kuni tugaydi ({left} kun qoldi) — qayta ulash kerak")
    return out


def main():
    # GitHub jadvali kechikishi mumkin: biroz oldin ishga tushib, 09:00 gacha kutamiz
    if "--now" not in sys.argv:
        now = dt.datetime.now(TZ)
        target = now.replace(hour=9, minute=0, second=0, microsecond=0)
        if dt.timedelta(0) < target - now < dt.timedelta(minutes=40):
            time.sleep((target - now).total_seconds())
    # Reja endi mini ilovada; bot faqat ulanish muddati yaqinlashganda yozadi
    warn = token_warnings()
    if not warn:
        print("Ogohlantirish yo'q, xabar yuborilmadi.")
        return
    text = "\n".join(warn)
    print(text)
    if "--dry-run" not in sys.argv:
        run.notify(text)


if __name__ == "__main__":
    main()
