# Faqat Tohirbek 2026-11-07 da ruxsat bergan xizmatlar: uguu.se, tmpfiles.org, catbox/litterbox
import requests, sys
p = sys.argv[1]; name = "t.jpg"; data = open(p, "rb").read()
def chk(u):
    try:
        r = requests.get(u, timeout=60, headers={"User-Agent": "facebookexternalhit/1.1"})
        return f"{r.status_code} {r.headers.get('content-type')} jpeg={r.content[:2]==b'\xff\xd8'}"
    except Exception as e: return f"GET err {e}"[:150]
def tmp():
    r = requests.post("https://tmpfiles.org/api/v1/upload", timeout=120, files={"file": (name, data, "image/jpeg")})
    print("   tmpfiles raw", r.status_code, r.text[:200])
    return r.json()["data"]["url"].replace("tmpfiles.org/", "tmpfiles.org/dl/", 1).replace("http://", "https://")
T = {
 "catbox": lambda: requests.post("https://catbox.moe/user/api.php", data={"reqtype": "fileupload"}, timeout=120, files={"fileToUpload": (name, data, "image/jpeg")}).text.strip(),
 "litterbox": lambda: requests.post("https://litterbox.catbox.moe/resources/internals/api.php", data={"reqtype": "fileupload", "time": "24h"}, timeout=120, files={"fileToUpload": (name, data, "image/jpeg")}).text.strip(),
 "tmpfiles": tmp,
 "uguu": lambda: requests.post("https://uguu.se/upload", timeout=120, files={"files[]": (name, data, "image/jpeg")}).json()["files"][0]["url"],
}
for k, f in T.items():
    try:
        u = f(); print(f"{k}: {str(u)[:150]} -> {chk(u) if str(u).startswith('http') else ''}")
    except Exception as e: print(f"{k}: ERR {str(e)[:150]}")
