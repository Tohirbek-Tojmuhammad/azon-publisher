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


def build(now=None):
    now = (now or dt.datetime.now(dt.timezone.utc)).astimezone(TZ)
    today = now.date()
    days = [today, today + dt.timedelta(days=1)]
    q = run.load(run.QUEUE)
    acc = run.load(run.ACCOUNTS)
    out = ["🗓 Publisher rejasi"]
    for d in days:
        items = []
        for it in q:
            if it.get("status", "pending") != "pending":
                continue
            if it["platform"] == "telegram" and it["account"] == "tohirbek":
                continue  # sizga yuboriladigan nusxalar rejaga kirmaydi
            t = dt.datetime.fromisoformat(it["at"]).astimezone(TZ)
            if t.date() == d:
                items.append((t, it))
        out.append("")
        out.append(f"📌 {day_label(d, today)}")
        if not items:
            out.append("— reja yo'q")
            continue
        groups = {}
        for t, it in sorted(items, key=lambda x: x[0]):
            name = acc.get(it["platform"], {}).get(it["account"], {}).get("name", it["account"])
            groups.setdefault(name, []).append(f"soat {t:%H:%M} — «{run.post_title(it)}»")
        for name, rows in groups.items():
            out.append(f"{name}:")
            out.extend(f"  • {r}" for r in rows)
    return "\n".join(out)


def main():
    # GitHub jadvali kechikishi mumkin: biroz oldin ishga tushib, 09:00 gacha kutamiz
    if "--now" not in sys.argv:
        now = dt.datetime.now(TZ)
        target = now.replace(hour=9, minute=0, second=0, microsecond=0)
        if dt.timedelta(0) < target - now < dt.timedelta(minutes=40):
            time.sleep((target - now).total_seconds())
    text = build()
    print(text)
    if "--dry-run" not in sys.argv:
        run.notify(text)


if __name__ == "__main__":
    main()
