"""Telegram kanallariga joylashdan oldingi tekshiruv.

Har kanalning qoidalari accounts.json -> telegram -> <kanal> -> "rules" da:
  "script": "cyrillic"      matn asosan kirill yozuvida bo'lishi shart
  "footer": "t.me/..."      izohda shu havola bo'lishi shart
  "no_emoji_title": true    birinchi qatorda emoji bo'lmasin
Qoida buzilsa post kanalga CHIQMAYDI, sababi Tohirbekka yoziladi.
"""
import re


class RuleError(Exception):
    pass


_EMOJI = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\U0001F000-\U0001F2FF]")


def _plain(text):
    text = re.sub(r"<[^>]+>", " ", text or "")
    text = re.sub(r"https?://\S+|t\.me/\S+|@\w+", " ", text)
    return text


def check(caption, rules, kind="video"):
    if not rules:
        return
    problems = []
    plain = _plain(caption)
    if rules.get("script") == "cyrillic":
        cyr = len(re.findall(r"[\u0400-\u04FF]", plain))
        lat = len(re.findall(r"[A-Za-z]", plain))
        if cyr == 0 or lat > cyr * 0.15:
            problems.append(f"matn kirillda emas (kirill {cyr}, lotin {lat} harf)")
    if rules.get("footer") and rules["footer"] not in (caption or ""):
        problems.append(f"kanal havolasi ({rules['footer']}) yo'q")
    if rules.get("no_emoji_title"):
        first = (caption or "").strip().split("\n", 1)[0]
        if _EMOJI.search(first):
            problems.append("sarlavhada emoji bor")
    if rules.get("required") and kind in ("video", "reel"):  # ustoz nomi faqat videolarda shart
        for need in rules["required"]:
            if need not in (caption or ""):
                problems.append(f"\"{need}\" qatori yo'q")
    if problems:
        raise RuleError("; ".join(problems))
