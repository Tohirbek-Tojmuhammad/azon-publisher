"""Joylamasdan Registon reels yuklashni sinaydi: ochiq havola (video_url) va file_url usullari."""
import json, os, time, requests
import tokenstore
from instagram import Instagram
acc = json.load(open("accounts.json"))["instagram"]["registon"]
tok = tokenstore.load(acc["token_secret"])
ig = Instagram(acc["user_id"], tok)
path = "media/registon-03.mp4"; data = open(path, "rb").read()
ua = {"User-Agent": "Mozilla/5.0 (azon-publisher)"}
url = None
for fn in ("litterbox", "uguu", "tmpfiles"):
    try:
        if fn == "litterbox":
            u = requests.post("https://litterbox.catbox.moe/resources/internals/api.php", data={"reqtype": "fileupload", "time": "24h"}, headers=ua, timeout=300, files={"fileToUpload": ("v.mp4", data, "video/mp4")}).text.strip()
        elif fn == "uguu":
            u = requests.post("https://uguu.se/upload", headers=ua, timeout=300, files={"files[]": ("v.mp4", data, "video/mp4")}).json()["files"][0]["url"]
        else:
            u = requests.post("https://tmpfiles.org/api/v1/upload", headers=ua, timeout=300, files={"file": ("v.mp4", data, "video/mp4")}).json()["data"]["url"].replace("tmpfiles.org/", "tmpfiles.org/dl/", 1).replace("http://", "https://")
        h = requests.head(u, timeout=60, allow_redirects=True, headers={"User-Agent": "facebookexternalhit/1.1"})
        print(fn, u, h.status_code, h.headers.get("content-type"), h.headers.get("content-length"))
        if u.startswith("http") and h.ok: url = u; break
    except Exception as e:
        print(fn, "xato", str(e)[:100])
def wait(cid, name):
    for _ in range(40):
        st = ig._get(cid, fields="status_code,status")
        if st.get("status_code") in ("FINISHED", "ERROR", "EXPIRED"): break
        time.sleep(10)
    print(name, "status:", st)
if url:
    try:
        res = ig._post(f"{acc['user_id']}/media", media_type="REELS", video_url=url, caption="test", trial_params=json.dumps({"graduation_strategy": "MANUAL"}))
        print("D_video_url container:", res); wait(res["id"], "D_video_url")
    except Exception as e: print("D xato:", e)
    try:
        res = ig._post(f"{acc['user_id']}/media", media_type="REELS", upload_type="resumable", caption="test")
        r = requests.post(res["uri"], headers={"Authorization": f"OAuth {tok}", "file_url": url}, timeout=300)
        print("E_file_url upload:", r.status_code, r.text[:200])
        if r.ok: wait(res["id"], "E_file_url")
    except Exception as e: print("E xato:", e)
