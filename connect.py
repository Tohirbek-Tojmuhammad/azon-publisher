"""Unified Login (Instagram login, Facebook sahifasiz) orqali olingan `code`ni
tokenga almashtiradi va tokens/<token_secret>.enc ga shifrlab yozadi.

GitHub Actions'da: connect.yml -> inputs: account, code
"""
import json
import os
import sys

import requests

import tokenstore

APP_ID = "1591508138964629"
REDIRECT = "https://github.com/Tohirbek-Tojmuhammad/azon-publisher"
GRAPH = "https://graph.facebook.com/v25.0"

account, code = sys.argv[1], sys.argv[2].strip()
code = code.split("code=")[-1].split("&")[0].split("#")[0]
accounts = json.load(open(os.path.join(tokenstore.ROOT, "accounts.json")))
acc = accounts["instagram"][account]
secret = os.environ["META_APP_SECRET"].strip()
print("Secret uzunligi:", len(secret), "| faqat hex:", all(c in "0123456789abcdef" for c in secret))

r = requests.get(f"{GRAPH}/oauth/access_token", params={
    "client_id": APP_ID, "client_secret": secret, "redirect_uri": REDIRECT, "code": code}, timeout=60)
data = r.json()
if "access_token" not in data:
    print("Almashtirishda xato:", data.get("error", data))
    sys.exit(1)
token = data["access_token"]
print("Token olindi, turi:", data.get("token_type"), "| muddati (s):", data.get("expires_in"))

# Iloji bo'lsa uzoq muddatli tokenga almashtiramiz (Unified Login tokeni odatda muddatsiz)
try:
    ll = requests.get(f"{GRAPH}/oauth/access_token", params={
        "grant_type": "fb_exchange_token", "client_id": APP_ID, "client_secret": secret,
        "fb_exchange_token": token}, timeout=60).json()
    if "access_token" in ll:
        token = ll["access_token"]
        print("Uzoq muddatli token, muddati (s):", ll.get("expires_in"))
except Exception as e:  # noqa: BLE001
    print("Uzoq muddatli almashtirish o'tkazib yuborildi:", e)

ig = requests.get(f"{GRAPH}/me/assigned_instagram_accounts",
                  params={"fields": "id,username", "access_token": token}, timeout=60).json()
print("Ulangan Instagram akkauntlar:", [(a.get("username"), a.get("id")) for a in ig.get("data", [])], ig.get("error", ""))
found = [(a.get("username"), a.get("id")) for a in ig.get("data", [])]

# Facebook Login (sahifa admini orqali): sahifalarga ulangan Instagram akkauntlar
pages = requests.get(f"{GRAPH}/me/accounts", params={
    "fields": "name,instagram_business_account{id,username}", "access_token": token}, timeout=60).json()
for p in pages.get("data", []):
    iba = p.get("instagram_business_account")
    if iba:
        print(f"Sahifa: {p.get('name')} -> @{iba.get('username')} ({iba.get('id')})")
        found.append((iba.get("username"), iba.get("id")))
if pages.get("error"):
    print("Sahifalar ro'yxatida xato:", pages["error"])

# Facebook Login for Business: ruxsat berilgan akkauntlar debug_token'da (granular_scopes)
dbg = requests.get(f"{GRAPH}/debug_token", params={
    "input_token": token, "access_token": f"{APP_ID}|{secret}"}, timeout=60).json()
for g in dbg.get("data", {}).get("granular_scopes", []):
    if g.get("scope", "").startswith("instagram"):
        for tid in g.get("target_ids", []):
            u = requests.get(f"{GRAPH}/{tid}", params={"fields": "username",
                             "access_token": token}, timeout=60).json()
            print(f"Ruxsat berilgan akkaunt: @{u.get('username')} ({tid})", u.get("error", ""))
            found.append((u.get("username"), tid))

ids = [i for _, i in found]
if not acc.get("user_id"):
    want = (acc.get("username") or "").lower()
    match = [i for u, i in found if (u or "").lower() == want] or (ids if len(set(ids)) == 1 else [])
    if not match:
        print("Instagram akkaunt aniqlanmadi:", found)
        sys.exit(1)
    acc["user_id"] = match[0]
    with open(os.path.join(tokenstore.ROOT, "accounts.json"), "w", encoding="utf-8") as f:
        json.dump(accounts, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("accounts.json'ga user_id yozildi:", match[0])
elif ids and acc["user_id"] not in ids:
    print(f"OGOHLANTIRISH: accounts.json'dagi {acc['user_id']} ro'yxatda yo'q")

tokenstore.save(acc["token_secret"], token)
print(f"Saqlandi: tokens/{acc['token_secret']}.enc")
