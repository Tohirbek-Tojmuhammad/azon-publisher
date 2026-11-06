"""Botga /start bosgan chatlarning ID raqamini ko'rsatadi."""
import os, requests
tok = os.environ.get("TG_BOT_TOKEN", "")
print("token bor:", bool(tok))
me = requests.get(f"https://api.telegram.org/bot{tok}/getMe", timeout=30).json()
print("BOT", me.get("ok"), (me.get("result") or {}).get("username"), me.get("description", ""))
r = requests.get(f"https://api.telegram.org/bot{tok}/getUpdates", timeout=30).json()
seen = set()
for u in r.get("result", []):
    m = u.get("message") or u.get("my_chat_member") or {}
    c = m.get("chat", {})
    if c and c["id"] not in seen:
        seen.add(c["id"])
        print("CHAT", c["id"], c.get("type"), c.get("username") or c.get("title") or c.get("first_name"))
if not seen:
    print("Hali hech kim botga /start bosmagan")
