"""Instagram Content Publishing (Instagram API with Instagram Login).

Reels va Story videolar fayldan to'g'ridan-to'g'ri yuklanadi (resumable upload),
shuning uchun videoni internetga ochiq joyga qo'yish shart emas.
Rasm va karusel uchun Meta ochiq havola (image_url) talab qiladi.
"""
import json
import os
import time
import requests

API_VERSION = "v25.0"
RUPLOAD = f"https://rupload.facebook.com/ig-api-upload/{API_VERSION}"


class InstagramError(Exception):
    pass


def _check(r):
    try:
        data = r.json()
    except ValueError:
        raise InstagramError(f"HTTP {r.status_code}: {r.text[:300]}")
    if r.status_code >= 400 or "error" in data:
        err = data.get("error", data)
        raise InstagramError(f"{err.get('message', err)} (code {err.get('code')})")
    return data


def _is_image(url):
    try:
        r = requests.get(url, timeout=60, headers={"User-Agent": "facebookexternalhit/1.1"})
        ct = r.headers.get("content-type", "")
        print(f"  host tekshiruv: {url} -> {r.status_code} {ct} {len(r.content)} bayt")
        return r.ok and ct.startswith("image/") and r.content[:2] == b"\xff\xd8"
    except requests.RequestException as e:
        print("  host xato:", e)
        return False


PUBLIC_REPO = "Tohirbek-Tojmuhammad/azon-media"  # Tohirbek ruxsati bilan (2026-12-16) ochiq media repo


def _github_public(path, kind):
    """Rasm/video oldindan ochiq azon-media repo'ga (xuddi shu yo'l bilan) qo'yilgan bo'lsa,
    GitHub Pages yoki raw havolasini qaytaradi."""
    rel = os.path.relpath(os.path.abspath(path), os.path.dirname(os.path.abspath(__file__)))
    owner, repo = PUBLIC_REPO.split("/")
    for url in (f"https://{owner.lower()}.github.io/{repo}/{rel}",
                f"https://raw.githubusercontent.com/{PUBLIC_REPO}/main/{rel}"):
        try:
            h = requests.get(url, timeout=120, headers={"User-Agent": "facebookexternalhit/1.1"}, stream=True)
            ct = h.headers.get("content-type", "")
            print(f"  github: {url} -> {h.status_code} {ct}")
            if h.ok and (ct.startswith(kind) or (kind == "video/" and "octet-stream" in ct)):
                return url
        except requests.RequestException as e:
            print("  github xato:", e)
    return None


def host_public_video(path):
    """Unified Login (EAA) tokenlarida rupload ishlamaydi (ProcessingFailedError),
    shuning uchun video vaqtinchalik ochiq hostingga qo'yilib, video_url bilan beriladi
    (2026-11-07, Registon sinovida tasdiqlandi)."""
    gh = _github_public(path, "video/")
    if gh:
        return gh
    data = open(path, "rb").read()
    ua = {"User-Agent": "Mozilla/5.0 (azon-publisher)"}

    def uguu():
        return requests.post("https://uguu.se/upload", headers=ua, timeout=300,
                             files={"files[]": ("video.mp4", data, "video/mp4")}).json()["files"][0]["url"]

    def tmpfiles():
        u = requests.post("https://tmpfiles.org/api/v1/upload", headers=ua, timeout=300,
                          files={"file": ("video.mp4", data, "video/mp4")}).json()["data"]["url"]
        return u.replace("tmpfiles.org/", "tmpfiles.org/dl/", 1).replace("http://", "https://")

    def catbox():
        return requests.post("https://catbox.moe/user/api.php", data={"reqtype": "fileupload"},
                             headers=ua, timeout=300,
                             files={"fileToUpload": ("video.mp4", data, "video/mp4")}).text.strip()

    for fn in (uguu, tmpfiles, catbox):
        try:
            url = fn()
            h = requests.head(url, timeout=60, allow_redirects=True,
                              headers={"User-Agent": "facebookexternalhit/1.1"})
            print(f"  {fn.__name__}: {url} -> {h.status_code} {h.headers.get('content-type')}")
            if str(url).startswith("http") and h.ok and "video" in h.headers.get("content-type", ""):
                return url
        except Exception as e:  # noqa: BLE001
            print(f"  {fn.__name__} xato: {str(e)[:120]}")
    raise InstagramError("Videoni ochiq hostingga qo'yib bo'lmadi")


def host_public(path):
    """Repo yopiq, Meta esa rasmni ochiq URL orqali oladi. Tohirbek ruxsati bilan
    (2026-11-07) karusel rasmlari catbox.moe'ga (bo'lmasa litterbox, 24 soat) qo'yiladi
    va haqiqatan JPEG qaytarayotgani tekshiriladi."""
    gh = _github_public(path, "image/")
    if gh:
        return gh
    name = os.path.basename(path)
    data = open(path, "rb").read()
    ua = {"User-Agent": "Mozilla/5.0 (azon-publisher)"}

    def uguu():
        r = requests.post("https://uguu.se/upload", headers=ua, timeout=120,
                          files={"files[]": (name, data, "image/jpeg")})
        return r.json()["files"][0]["url"]

    def tmpfiles():
        r = requests.post("https://tmpfiles.org/api/v1/upload", headers=ua, timeout=120,
                          files={"file": (name, data, "image/jpeg")})
        u = r.json()["data"]["url"].replace("tmpfiles.org/", "tmpfiles.org/dl/", 1)
        return u.replace("http://", "https://")

    def litterbox():
        r = requests.post("https://litterbox.catbox.moe/resources/internals/api.php",
                          data={"reqtype": "fileupload", "time": "24h"}, headers=ua,
                          timeout=120, files={"fileToUpload": (name, data, "image/jpeg")})
        return r.text.strip()

    # Tohirbek ruxsat bergan xizmatlar (2026-11-07): uguu.se, tmpfiles.org, catbox/litterbox
    for fn in (uguu, tmpfiles, litterbox):
        try:
            url = fn()
            print(f"  {fn.__name__}: {str(url)[:90]}")
            if str(url).startswith("http") and _is_image(url):
                return url
        except Exception as e:  # noqa: BLE001
            print(f"  {fn.__name__} xato: {str(e)[:120]}")
    raise InstagramError(f"Rasmni ochiq hostingga qo'yib bo'lmadi: {name}")


class Instagram:
    def __init__(self, user_id: str, token: str):
        self.user_id = user_id
        self.token = token
        # "IG..." tokenlar Instagram Login, qolganlari (EAA..., system-user)
        # Facebook Graph orqali ishlaydi
        host = "graph.instagram.com" if token.startswith("IG") else "graph.facebook.com"
        self.graph = f"https://{host}/{API_VERSION}"

    def _post(self, path, **params):
        params["access_token"] = self.token
        return _check(requests.post(f"{self.graph}/{path}", data=params, timeout=120))

    def _get(self, path, **params):
        params["access_token"] = self.token
        return _check(requests.get(f"{self.graph}/{path}", params=params, timeout=60))

    @staticmethod
    def _collab(params, collaborators):
        """Hammualliflar (soavtor): 3 tagacha Instagram username, @ belgisisiz."""
        names = [c.strip().lstrip("@") for c in (collaborators or []) if c and c.strip()]
        if names:
            params["collaborators"] = json.dumps(names[:3])
        return params

    # --- video (Reels / Story) -------------------------------------------
    def _video_container(self, media_type, caption=None, share_to_feed=True,
                         cover_url=None, thumb_offset_ms=None, trial=None, collaborators=None):
        params = {"media_type": media_type, "upload_type": "resumable"}
        if caption and media_type == "REELS":
            params["caption"] = caption
        if media_type == "REELS":
            params["share_to_feed"] = "true" if share_to_feed else "false"
            if cover_url:
                params["cover_url"] = cover_url
            if thumb_offset_ms is not None:
                params["thumb_offset"] = str(int(thumb_offset_ms))
            if trial:
                # Sinov (trial) reels: faqat obunachi bo'lmaganlarga ko'rsatiladi.
                # MANUAL — profilga o'zi qo'lda o'tkazadi; SS_PERFORMANCE — Instagram natijaga qarab o'tkazadi
                strategy = trial if isinstance(trial, str) else "MANUAL"
                params["trial_params"] = json.dumps({"graduation_strategy": strategy})
            self._collab(params, collaborators)
        res = self._post(f"{self.user_id}/media", **params)
        return res["id"], res.get("uri") or f"{RUPLOAD}/{res['id']}"

    def _upload_file(self, upload_uri, path, attempts=3):
        """Videoni butun holida (bayt sifatida) yuklaydi; ba'zan birinchi urinish
        rad etiladi, shuning uchun bir necha marta qayta urinadi."""
        with open(path, "rb") as f:
            data = f.read()
        last = None
        for i in range(attempts):
            print(f"  video yuklash urinishi {i+1}/{attempts}: {len(data)//1024} KB", flush=True)
            r = requests.post(
                upload_uri,
                headers={
                    "Authorization": f"OAuth {self.token}",
                    "offset": "0",
                    "file_size": str(len(data)),
                },
                data=data,
                timeout=(30, 180),
            )
            try:
                return _check(r)
            except InstagramError as e:
                last = e
                time.sleep(5 * (i + 1))
        raise last

    def _wait_ready(self, container_id, timeout_s=900):
        start = time.time()
        while time.time() - start < timeout_s:
            st = self._get(container_id, fields="status_code,status")
            code = st.get("status_code")
            if code == "FINISHED":
                return
            if code in ("ERROR", "EXPIRED"):
                raise InstagramError(f"Video qayta ishlanmadi: {st.get('status')}")
            time.sleep(10)
        raise InstagramError("Video qayta ishlash vaqti tugadi (15 daqiqa)")

    def _publish(self, container_id):
        media_id = self._post(f"{self.user_id}/media_publish",
                              creation_id=container_id)["id"]
        link = self._get(media_id, fields="permalink").get("permalink")
        return media_id, link

    def publish_reel(self, video_path, caption="", share_to_feed=True,
                     cover_url=None, thumb_offset_ms=None, trial=None, collaborators=None):
        if not self.token.startswith("IG"):
            # Unified Login tokeni: video_url orqali
            params = {"media_type": "REELS", "video_url": host_public_video(video_path),
                      "share_to_feed": "true" if share_to_feed else "false"}
            if caption:
                params["caption"] = caption
            if cover_url:
                params["cover_url"] = cover_url
            elif thumb_offset_ms is not None:
                params["thumb_offset"] = str(int(thumb_offset_ms))
            if trial:
                params["trial_params"] = json.dumps(
                    {"graduation_strategy": trial if isinstance(trial, str) else "MANUAL"})
            self._collab(params, collaborators)
            cid = self._post(f"{self.user_id}/media", **params)["id"]
            self._wait_ready(cid)
            return self._publish(cid)
        cid, uri = self._video_container("REELS", caption, share_to_feed,
                                         cover_url, thumb_offset_ms, trial, collaborators)
        self._upload_file(uri, video_path)
        self._wait_ready(cid)
        return self._publish(cid)

    def publish_video_story(self, video_path):
        cid, uri = self._video_container("STORIES")
        self._upload_file(uri, video_path)
        self._wait_ready(cid)
        return self._publish(cid)

    # --- rasm (ochiq URL kerak) -------------------------------------------
    def publish_image_story(self, image):
        """Rasmli story: repodagi fayl (ochiq hostga qo'yiladi) yoki ochiq URL."""
        url = image if image.startswith("http") else host_public(image)
        cid = self._post(f"{self.user_id}/media", image_url=url,
                         media_type="STORIES")["id"]
        self._wait_ready(cid, timeout_s=120)
        return self._publish(cid)

    def publish_image(self, image_url, caption="", collaborators=None):
        cid = self._post(f"{self.user_id}/media", **self._collab(
            {"image_url": image_url, "caption": caption}, collaborators))["id"]
        self._wait_ready(cid, timeout_s=120)
        return self._publish(cid)

    def publish_carousel(self, image_urls, caption="", collaborators=None):
        """image_urls: ochiq URL'lar yoki repodagi fayl yo'llari (tartib saqlanadi)."""
        image_urls = [u if u.startswith("http") else host_public(u) for u in image_urls]
        children = [
            self._post(f"{self.user_id}/media", image_url=u,
                       is_carousel_item="true")["id"]
            for u in image_urls
        ]
        for c in children:
            self._wait_ready(c, timeout_s=120)
        cid = self._post(f"{self.user_id}/media", **self._collab(
            {"media_type": "CAROUSEL", "children": ",".join(children), "caption": caption},
            collaborators))["id"]
        self._wait_ready(cid, timeout_s=180)
        return self._publish(cid)

    # --- token ------------------------------------------------------------
    @staticmethod
    def refresh_token(token):
        r = requests.get(
            "https://graph.instagram.com/refresh_access_token",
            params={"grant_type": "ig_refresh_token", "access_token": token},
            timeout=60,
        )
        return _check(r)["access_token"]
