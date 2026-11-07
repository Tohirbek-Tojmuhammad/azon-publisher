"""Joylamasdan Registon reels yuklashni sinaydi (container + upload + status)."""
import json, os, sys, time, requests
import tokenstore
from instagram import Instagram, RUPLOAD
acc = json.load(open("accounts.json"))["instagram"]["registon"]
tok = tokenstore.load(acc["token_secret"])
print("token turi:", tok[:3], "uzunlik", len(tok))
ig = Instagram(acc["user_id"], tok)
print("graph:", ig.graph)
data = open("media/registon-03.mp4", "rb").read()
def variant(name, trial, auth):
    params = {"media_type": "REELS", "upload_type": "resumable", "caption": "test"}
    if trial: params["trial_params"] = json.dumps({"graduation_strategy": "MANUAL"})
    try:
        res = ig._post(f"{acc['user_id']}/media", **params)
    except Exception as e:
        print(name, "container XATO:", e); return
    uri = res.get("uri") or f"{RUPLOAD}/{res['id']}"
    print(name, "container:", res.get("id"), "uri:", uri)
    r = requests.post(uri, headers={"Authorization": f"{auth} {tok}", "offset": "0", "file_size": str(len(data))}, data=data, timeout=600)
    print(name, "upload:", r.status_code, r.text[:300])
    if r.ok:
        for _ in range(30):
            st = ig._get(res["id"], fields="status_code,status")
            if st.get("status_code") in ("FINISHED", "ERROR", "EXPIRED"): break
            time.sleep(10)
        print(name, "status:", st)
variant("A_trial_OAuth", True, "OAuth")
variant("B_notrial_OAuth", False, "OAuth")
variant("C_trial_Bearer", True, "Bearer")
