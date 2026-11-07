import json, tokenstore
from instagram import Instagram
acc = json.load(open("accounts.json"))["instagram"]["registon"]
ig = Instagram(acc["user_id"], tokenstore.load(acc["token_secret"]))
q = [i for i in json.load(open("queue.json")) if i["id"] == "2026-11-07-registon-reel-01"][0]
mid = q["media_id"]
for f in ["media_product_type,is_shared_to_feed,permalink", "trial_params", "is_trial_reel"]:
    try: print(f, "->", ig._get(mid, fields=f))
    except Exception as e: print(f, "-> xato:", e)
lst = ig._get(f"{acc['user_id']}/media", fields="id", limit=5)
print("profil oxirgi 5 ta ichida:", mid in [m["id"] for m in lst.get("data", [])])
