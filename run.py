"""Navbatdagi vaqti kelgan postlarni joylaydi.

queue.json dagi har bir yozuv:
{
  "id": "2026-11-07-ilm-reel-01",
  "at": "2026-11-07T19:00:00+03:00",   # vaqt zonasi bilan
  "platform": "instagram",             # instagram | telegram | youtube
  "account": "ilm_chashmalari",        # accounts.json dagi kalit
  "type": "reel",                      # reel | story | image | carousel
  "media": "media/ilm-reel-01.mp4",    # yoki URL ro'yxati (rasm/karusel)
  "caption": "...",
  "status": "pending",                 # pending | done | error
  "trial": "MANUAL"                    # ixtiyoriy: sinov (trial) reels
}
"""
import argparse
import signal
import datetime as dt
import json
import os
import sys
import traceback

sys.path.insert(0, os.path.dirname(__file__))
from instagram import Instagram  # noqa: E402
from telegram import Telegram  # noqa: E402

ROOT = os.path.dirname(os.path.abspath(__file__))
QUEUE = os.path.join(ROOT, "queue.json")
ACCOUNTS = os.path.join(ROOT, "accounts.json")
MAX_RETRIES = 3
ITEM_LIMIT_S = 20 * 60


class ItemTimeout(Exception):
    pass


def _too_long(signum, frame):
    raise ItemTimeout(f"post {ITEM_LIMIT_S // 60} daqiqada tugamadi, keyingisiga o'tildi")


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def save_queue(items):
    with open(QUEUE, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)
        f.write("\n")


def secret(name):
    import tokenstore
    return tokenstore.load(name)


def safe_video(path):
    """Story'ga ham ulashsa bo'ladigan formatga keltiradi (audio 48 kHz stereo, BT.709)."""
    from normalize import story_safe
    from telegram import _ensure_ffmpeg
    _ensure_ffmpeg()
    return story_safe(path)


def publish_instagram(item, acc):
    ig = Instagram(acc["user_id"], secret(acc["token_secret"]))
    kind = item.get("type", "reel")
    media = item["media"]
    caption = item.get("caption", "")
    # soavtor: post o'zida berilsa o'shani, bo'lmasa sahifaning doimiy hammuallifini oladi
    collab = item.get("collaborators", acc.get("collaborators"))
    if kind == "reel":
        cover = item.get("cover")  # muqova rasmi: repodagi fayl yoki ochiq URL
        if cover and not cover.startswith("http"):
            from instagram import host_public
            cover = host_public(os.path.join(ROOT, cover))
        return ig.publish_reel(safe_video(os.path.join(ROOT, media)), caption,
                               share_to_feed=item.get("share_to_feed", True),
                               cover_url=cover,
                               # muqova berilmasa ham qora/tasodifiy kadr chiqmasin
                               thumb_offset_ms=None if cover else item.get("cover_ms", 1500),
                               trial=item.get("trial"), collaborators=collab)
    if kind == "story":
        if media.lower().endswith((".jpg", ".jpeg", ".png")):
            return ig.publish_image_story(media if media.startswith("http") else os.path.join(ROOT, media))
        return ig.publish_video_story(safe_video(os.path.join(ROOT, media)))
    if kind == "image":
        if not media.startswith("http"):  # repodagi fayl -> vaqtinchalik ochiq URL
            from instagram import host_public
            media = host_public(os.path.join(ROOT, media))
        return ig.publish_image(media, caption, collaborators=collab)
    if kind == "carousel":
        paths = [m if m.startswith("http") else os.path.join(ROOT, m) for m in media]
        try:
            return ig.publish_carousel(paths, caption, collaborators=collab)
        except Exception as e:  # noqa: BLE001
            # 3:4 qabul qilinmasa, tayyor 4:5 (1080x1350) nusxalari bilan qayta urinadi
            fb = item.get("media_45")
            if not fb or "aspect" not in str(e).lower() and "36003" not in str(e):
                raise
            print("3:4 qabul qilinmadi, 4:5 nusxasi bilan qayta urinilmoqda:", e)
            return ig.publish_carousel([os.path.join(ROOT, m) for m in fb], caption, collaborators=collab)
    raise ValueError(f"Noma'lum tur: {kind}")


def publish_telegram(item, acc):
    """Tayyor postni Tohirbek'ning chatiga bot orqali yuboradi (kanalga u o'zi uzatadi)."""
    tg = Telegram(secret(acc["token_secret"]), acc["chat_id"])
    if acc.get("channel"):
        # kanalga ketadigan post: avval kanal qoidalari tekshiriladi
        from channel_rules import check
        check(item.get("caption", ""), acc.get("rules"), item.get("type", "video"))
    tg.parse_mode = item.get("parse_mode")
    kind = item.get("type", "video")
    caption = item.get("caption", "")
    if kind == "edit":
        if item.get("text"):
            tg.edit_text(item["message_id"], caption, item.get("parse_mode"))
        else:
            tg.edit_caption(item["message_id"], caption, item.get("parse_mode"))
        return str(item["message_id"]), "izoh yangilandi"
    if kind in ("video", "reel"):
        cover = item.get("cover")
        msg_id, mb = tg.send_video(safe_video(os.path.join(ROOT, item["media"])), caption,
                                   cover_s=(item.get("cover_ms") or 0) / 1000,
                                   cover_image=os.path.join(ROOT, cover) if cover else None)
        return str(msg_id), f"bot chatiga yuborildi ({mb} MB)"
    if kind == "image":
        media = item["media"]
        src = media if media.startswith("http") else os.path.join(ROOT, media)
        return str(tg.send_photo(src, caption)), "bot chatiga yuborildi"
    if kind in ("album", "carousel"):
        paths = [os.path.join(ROOT, m) for m in item["media"]]
        return str(tg.send_album(paths, caption)), f"bot chatiga albom yuborildi ({len(paths)} ta rasm)"
    if kind == "text":
        return str(tg.send_text(caption)["message_id"]), "bot chatiga yuborildi"
    if kind == "document":
        return str(tg.send_document(os.path.join(ROOT, item["media"]), caption)), "fayl yuborildi"
    raise ValueError(f"Noma'lum tur: {kind}")


HANDLERS = {"instagram": publish_instagram, "telegram": publish_telegram}


def cleanup_media(items, done_item):
    """Boshqa kutilayotgan post ishlatmasa, joylangan videoni repodan o'chiradi."""
    media = done_item.get("media")
    if isinstance(media, list):
        return  # albom/karusel rasmlari kichik, boshqa post ham ishlatishi mumkin
    if not isinstance(media, str) or media.startswith("http"):
        return
    still_needed = any(i is not done_item and i.get("status", "pending") == "pending"
                       and media in (i.get("media"), i.get("cover")) for i in items)
    path = os.path.join(ROOT, media)
    if not still_needed and os.path.exists(path):
        os.remove(path)


_OYLAR = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust",
          "sentabr", "oktabr", "noyabr", "dekabr"]


def post_title(item):
    """Hisobot uchun: izohning birinchi qatori (HTML, emoji va ortiqcha belgilarsiz)."""
    import re
    cap = item.get("caption") or ""
    for line in cap.split("\n"):
        t = re.sub(r"<[^>]+>", "", line)
        t = re.sub(r"[^\w\s'ʻʼ‘’\"“”«»?!.,:;()\-–—/%+]", "", t).strip()
        if t and not t.startswith("@") and "Устоз Муҳаммад" not in t:
            return t[:120]
    return item["id"]


def human_time(iso=None):
    """'23-dekabr, soat 16:00' (Istanbul vaqti)."""
    from zoneinfo import ZoneInfo
    d = dt.datetime.fromisoformat(iso) if iso else dt.datetime.now(dt.timezone.utc)
    d = d.astimezone(ZoneInfo("Europe/Istanbul"))
    return f"{d.day}-{_OYLAR[d.month - 1]}, soat {d:%H:%M}"


def report(item, acc, ok=True, extra=""):
    where = acc.get("name", item["account"]) if acc else item["account"]
    head = "✅ Joylandi" if ok else extra
    lines = [f"{head}: «{post_title(item)}»", f"Qayerga: {where}",
             f"Qachon: {human_time(item.get('published_at') if ok else None)}"]
    link = item.get("link")
    if ok and link and str(link).startswith("http"):
        lines.append(link)
    return "\n".join(lines)


def mark_bot_copies(items, accounts, dry_run=False):
    """Kanalga rejalashtirilgan postning bot chatidagi nusxasidan keyin (javob sifatida)
    "✅ Joylandi: «sarlavha» / Qayerga / Qachon" xabari yuboriladi (bir marta)."""
    import html
    tg_acc = accounts["telegram"]["tohirbek"]
    tg = None
    by_id = {i["id"]: i for i in items}
    for it in items:
        if it.get("platform") != "telegram" or it.get("bot_marked"):
            continue
        if not it.get("bot_msg"):  # nusxa keyinroq yuborilgan bo'lsa, uning id'sini olamiz
            src = by_id.get(it.get("bot_copy_of"), {})
            if src.get("status") == "done" and src.get("media_id"):
                it["bot_msg"] = src["media_id"]
            else:
                continue
        acc = accounts["telegram"].get(it["account"], {})
        if not acc.get("channel") or it.get("status") == "blocked":
            continue
        head = "\n".join([f"✅ Joylandi: «{post_title(it)}»",
                          f"Qayerga: {acc.get('name', it['account'])}",
                          f"Qachon: {human_time(it['at'])}"])
        if dry_run:
            print(f"[dry-run] belgilanardi {it['bot_msg']}:\n{head}")
            continue
        notify(head, reply_to=it["bot_msg"])
        it["bot_marked"] = True
        print(f"Bot nusxasi belgilandi: {it['id']}")


def channel_link(acc, message_id):
    chat = str(acc.get("chat_id", ""))
    return f"https://t.me/{chat.lstrip('@')}/{message_id}" if chat.startswith("@") else str(message_id)


def notify(text, reply_to=None):
    """Telegram orqali xabar (TG_NOTIFY_TOKEN va TG_NOTIFY_CHAT bo'lsa)."""
    token = os.environ.get("TG_NOTIFY_TOKEN")
    chat = os.environ.get("TG_NOTIFY_CHAT") or "1157950632"
    if not (token and chat):
        print("[xabar]", text)
        return
    import requests
    requests.post(f"https://api.telegram.org/bot{token}/sendMessage",
                  data={"chat_id": chat, "text": text, "disable_web_page_preview": "true",
                        **({"reply_to_message_id": int(reply_to),
                            "allow_sending_without_reply": "true"} if reply_to else {})}, timeout=30)


def due(items, now):
    for it in items:
        if it.get("status", "pending") != "pending":
            continue
        if dt.datetime.fromisoformat(it["at"]) <= now:
            yield it


# GitHub jadvali (cron) ishlarni ko'pincha 30-90 daqiqa kechiktiradi yoki tashlab ketadi.
# Shuning uchun ishga tushgan run yaqin WAIT_MAX daqiqa ichida vaqti keladigan post
# bo'lsa, o'sha vaqtgacha kutib, postni aniq vaqtida chiqaradi.
# Kutish GitHub daqiqalarini yeydi: rejali (cron) ishga tushishda deyarli kutmaydi,
# aniq vaqtdagi (16:22, 17:52, 18:52) qo'lda ishga tushirishda esa ozgina kutadi.
WAIT_MAX_MIN = 3 if os.environ.get('GITHUB_EVENT_NAME') == 'schedule' else 12


def next_upcoming(items, now):
    times = [dt.datetime.fromisoformat(i["at"]) for i in items
             if i.get("status", "pending") == "pending"
             and dt.datetime.fromisoformat(i["at"]) > now]
    return min(times) if times else None


def already_done_remote(item_id):
    """origin/main dagi navbatda bu post 'done' bo'lsa True (ikki run bir postni takrorlamasin)."""
    import subprocess
    try:
        subprocess.run(["git", "fetch", "-q", "origin", "main"], cwd=ROOT, check=True, timeout=60,
                       capture_output=True)
        out = subprocess.run(["git", "show", "origin/main:queue.json"], cwd=ROOT, check=True,
                             timeout=30, capture_output=True, text=True).stdout
        return any(i["id"] == item_id and i.get("status") == "done" for i in json.loads(out))
    except Exception as e:  # noqa: BLE001
        print(f"origin tekshiruvi o'tkazib yuborildi: {e}")
        return False


def publish_due(items, accounts, now, dry_run):
    todo = sorted(due(items, now), key=lambda i: dt.datetime.fromisoformat(i["at"]))
    for it in todo:
        label = f"{it['platform']}/{it['account']} · {it['id']}"
        handler = HANDLERS.get(it["platform"])
        if handler is None:
            print(f"Hozircha ulanmagan tarmoq, kutib turadi: {label}")
            continue
        if dry_run:
            print(f"[dry-run] joylanardi: {label}")
            continue
        if already_done_remote(it["id"]):  # boshqa run allaqachon joylagan bo'lsa, takrorlamaymiz
            it["status"] = "done"
            print(f"Allaqachon joylangan (origin/main): {label}")
            continue
        try:
            acc = accounts[it["platform"]][it["account"]]
            signal.signal(signal.SIGALRM, _too_long)
            signal.alarm(ITEM_LIMIT_S)  # bitta post butun navbatni to'sib qolmasin
            try:
                media_id, link = handler(it, acc)
            finally:
                signal.alarm(0)
            it.update(status="done", media_id=media_id, link=link,
                      published_at=dt.datetime.now(dt.timezone.utc).isoformat())
            cleanup_media(items, it)
            if acc.get("channel"):
                it["link"] = channel_link(acc, media_id)
            twins = [x for x in items if x.get("bot_copy_of") == it["id"]
                     and x.get("status", "pending") == "pending" and not x.get("bot_marked")]
            if it.get("type") == "edit":
                pass  # izohni tuzatish: alohida xabar shart emas
            elif twins:
                for tw in twins:
                    tacc = accounts["telegram"].get(tw["account"], {})
                    notify("\n".join([f"✅ Joylandi: «{post_title(tw)}»",
                                      f"Qayerga: {tacc.get('name', tw['account'])}",
                                      f"Qachon: {human_time(tw['at'])}"]), reply_to=media_id)
                    tw.update(bot_msg=media_id, bot_marked=True)
            else:
                notify(report(it, acc))
        except Exception as e:  # noqa: BLE001
            from channel_rules import RuleError
            if isinstance(e, RuleError):  # qoida buzilsa qayta urinmaymiz
                it["status"] = "blocked"
                it["last_error"] = str(e)
                notify(report(it, acc, False, "⛔ Kanalga chiqarilmadi") + f"\nSabab: {e}")
                save_queue(items)
                continue
            traceback.print_exc()
            it["retries"] = it.get("retries", 0) + 1
            it["last_error"] = str(e)[:500]
            if it["retries"] >= MAX_RETRIES:
                it["status"] = "error"
                notify(report(it, accounts.get(it["platform"], {}).get(it["account"]), False,
                              f"❌ Joylanmadi ({MAX_RETRIES} urinish)") + f"\nSabab: {e}")
        save_queue(items)
    return len(todo)


def main():
    import time
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--now", help="sinov uchun vaqt (ISO)")
    ap.add_argument("--no-wait", action="store_true", help="yaqin postlarni kutmaslik")
    args = ap.parse_args()

    clock = (lambda: dt.datetime.fromisoformat(args.now)) if args.now \
        else (lambda: dt.datetime.now(dt.timezone.utc))
    items, accounts = load(QUEUE), load(ACCOUNTS)
    started = clock()
    mark_bot_copies(items, accounts, args.dry_run or bool(args.now))
    if not (args.dry_run or args.now) and any(i.get("bot_marked") for i in items):
        save_queue(items)
    done_any = publish_due(items, accounts, started, args.dry_run)
    saved_upto = 0

    # yaqin orada vaqti keladigan postlarni kutib, aniq vaqtida chiqarish
    while not (args.no_wait or args.dry_run or args.now):
        now = clock()
        nxt = next_upcoming(items, now)
        if nxt is None or nxt - now > dt.timedelta(minutes=WAIT_MAX_MIN):
            break
        if now - started > dt.timedelta(minutes=WAIT_MAX_MIN):
            break
        wait = (nxt - now).total_seconds() + 5
        if done_any > saved_upto:  # kutishdan oldin chiqqanlarning holatini darhol saqlash
            import subprocess, sys
            subprocess.run([sys.executable, "tools/save_status.py"], cwd=ROOT, check=False)
            saved_upto = done_any
        print(f"Keyingi post {nxt.isoformat()} da — {int(wait // 60)} daqiqa kutyapman.", flush=True)
        time.sleep(max(wait, 0))
        done_any += publish_due(items, accounts, clock(), False)

    if not done_any:
        print("Vaqti kelgan post yo'q.")


if __name__ == "__main__":
    main()
