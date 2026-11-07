"""Hech narsa joylamasdan har bir Instagram akkaunt tokenini tekshiradi."""
import json
import os
import requests

from instagram import Instagram
import tokenstore

accounts = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "accounts.json")))
ok = True
for key, acc in accounts["instagram"].items():
    try:
        token = tokenstore.load(acc["token_secret"])
    except Exception as e:  # noqa: BLE001
        print(f"[{key}] XATO: {e}")
        ok = False
        continue
    ig = Instagram(acc["user_id"], token)
    try:
        who = ig._get("me", fields="user_id,username") if token.startswith("IG") else {"user_id": acc["user_id"]}
        if acc["user_id"] != who.get("user_id"):
            print(f"[{key}] user_id accounts.json'da {acc['user_id']}, token esa {who.get('user_id')} (@{who.get('username')})")
            ig.user_id = acc["user_id"] = who.get("user_id")
        me = ig._get(acc["user_id"], fields="username,media_count")
        lim = ig._get(f"{acc['user_id']}/content_publishing_limit",
                      fields="quota_usage,config")
        print(f"[{key}] OK: @{me.get('username')} | postlar: {me.get('media_count')} "
              f"| bugungi limit: {lim}")
    except Exception as e:  # noqa: BLE001
        print(f"[{key}] XATO: {e}")
        ok = False
raise SystemExit(0 if ok else 1)
