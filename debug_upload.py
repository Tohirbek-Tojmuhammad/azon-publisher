"""Joylamasdan: konteyner yaratib, videoni turli usulda yuklab ko'radi va javoblarni chiqaradi."""
import json, os, sys, time, requests
from instagram import API_VERSION
acc = json.load(open("accounts.json"))["instagram"]["ilm_chashmalari"]
tok = os.environ[acc["token_secret"]]; uid = acc["user_id"]
path = sys.argv[1]; size = os.path.getsize(path)
print("token type:", tok[:3], "len", len(tok), "| file", size)
for host in ["graph.facebook.com", "graph.instagram.com"]:
    r = requests.post(f"https://{host}/{API_VERSION}/{uid}/media",
                      data={"media_type": "REELS", "upload_type": "resumable", "access_token": tok})
    print(host, "container:", r.status_code, r.text[:300])
    if r.status_code != 200:
        continue
    cid = r.json()["id"]; uri = r.json().get("uri")
    print("uri:", uri)
    data = open(path, "rb").read()
    for name, hdr in [("bytes+octet", {"Content-Type": "application/octet-stream"}), ("bytes", {})]:
        h = {"Authorization": f"OAuth {tok}", "offset": "0", "file_size": str(size), **hdr}
        target = uri or f"https://rupload.facebook.com/ig-api-upload/{API_VERSION}/{cid}"
        u = requests.post(target, headers=h, data=data, timeout=600)
        print(" upload", name, "->", u.status_code, u.text[:400])
        if u.status_code == 200:
            break
    for _ in range(12):
        s = requests.get(f"https://{host}/{API_VERSION}/{cid}", params={"fields": "status_code,status", "access_token": tok}).json()
        print(" status:", s)
        if s.get("status_code") in ("FINISHED", "ERROR"): break
        time.sleep(10)
    break
