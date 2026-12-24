"""Har bir Instagram tokeni: qanday ruxsatlari bor, qachongacha amal qiladi (tokenning o'zini chiqarmaydi)."""
import datetime as dt, json, os, sys
import requests
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import tokenstore
APP_ID = "1591508138964629"
G = "https://graph.facebook.com/v25.0"
secret = os.environ["META_APP_SECRET"].strip()
acc = json.load(open(os.path.join(tokenstore.ROOT, "accounts.json")))["instagram"]
for key, a in acc.items():
    try:
        tok = tokenstore.load(a["token_secret"])
    except Exception as e:
        print(key, "TOKEN YO'Q", e); continue
    d = requests.get(f"{G}/debug_token", params={"input_token": tok, "access_token": f"{APP_ID}|{secret}"}, timeout=60).json().get("data", {})
    exp = d.get("expires_at") or 0
    print(f"== {key}: type={d.get('type')} valid={d.get('is_valid')} app={d.get('application')} "
          f"expires={'hech qachon' if not exp else dt.datetime.utcfromtimestamp(exp).date()} prefix={tok[:4]}")
    print("   scopes:", d.get("scopes"))
    for g in d.get("granular_scopes", []):
        print("   ", g.get("scope"), "targets:", len(g.get("target_ids", [])) if g.get("target_ids") else "hammasi")
