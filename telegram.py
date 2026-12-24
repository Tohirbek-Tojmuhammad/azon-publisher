"""Telegram Bot API: tayyor postni (video + matn) belgilangan chatga yuboradi.

Video 25 MB dan katta bo'lsa, compress.py orqali sifatini saqlab kichraytiriladi.
Telegram'da video izohi 1024 belgigacha; uzunroq matn videodan keyin
alohida xabar bo'lib keladi (4096 belgigacha).
"""
import json
import os
import shutil
import subprocess

import requests

CAPTION_LIMIT = 1024
TEXT_LIMIT = 4096


class TelegramError(Exception):
    pass


def _check(r):
    data = r.json()
    if not data.get("ok"):
        raise TelegramError(f"{data.get('description')} (code {data.get('error_code')})")
    return data["result"]


def _ensure_ffmpeg():
    if shutil.which("ffmpeg"):
        return
    # apt ba'zan osilib qoladi: vaqt chegarasi bilan, bir necha urinish
    for cmd in ("sudo apt-get install -y -qq --no-install-recommends ffmpeg",
                "sudo apt-get update -qq -o Acquire::Retries=3 && sudo apt-get install -y -qq --no-install-recommends ffmpeg"):
        try:
            subprocess.run(cmd, shell=True, check=True, timeout=240)
            if shutil.which("ffmpeg"):
                return
        except Exception as e:
            print("ffmpeg o'rnatishda xato:", e)
    raise RuntimeError("ffmpeg o'rnatilmadi")


def _probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                          "-show_entries", "stream=width,height:format=duration",
                          "-of", "json", path], capture_output=True, text=True, check=True)
    info = json.loads(out.stdout)
    s = info["streams"][0]
    return int(s["width"]), int(s["height"]), int(float(info["format"]["duration"]))


def _make_thumb(video, out, at=1.0, width=320):
    """Telegram uchun muqova: 1-soniyadagi kadr, JPEG, 200 KB dan kichik."""
    for q in (3, 5, 8, 12):
        seek = [] if at is None else ["-ss", str(at)]  # rasm uchun at=None
        subprocess.run(["ffmpeg", "-v", "error", "-y", *seek, "-i", video,
                        "-frames:v", "1", "-vf", f"scale={width}:-2", "-q:v", str(q), out],
                       check=True)
        if os.path.getsize(out) < 200 * 1024:
            return out
    return out


def _make_cover(video, out, at=1.0):
    """To'liq o'lchamli muqova (Telegram'da video ustida ko'rinadi)."""
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(at), "-i", video,
                    "-frames:v", "1", "-q:v", "2", out], check=True)
    return out


def _chunks(text, size):
    while text:
        if len(text) <= size:
            yield text
            return
        cut = text.rfind("\n", 0, size)
        cut = cut if cut > size // 2 else size
        yield text[:cut]
        text = text[cut:].lstrip("\n")


class Telegram:
    def __init__(self, token, chat_id):
        self.api = f"https://api.telegram.org/bot{token}"
        self.chat_id = chat_id

    def send_text(self, text):
        last = None
        for part in _chunks(text, TEXT_LIMIT):
            last = _check(requests.post(f"{self.api}/sendMessage", data={
                "chat_id": self.chat_id, "text": part,
                "disable_web_page_preview": "true",
                **({"parse_mode": self.parse_mode} if self.parse_mode else {})}, timeout=60))
        return last

    parse_mode = None  # "HTML" bo'lsa izohdagi <a href> havolalar ishlaydi

    def send_video(self, path, caption="", cover_s=0, cover_image=None):
        """cover_image berilsa (tayyor muqova rasmi), u video oblojkasi bo'ladi;
        aks holda cover_s soniyadagi kadr olinadi."""
        _ensure_ffmpeg()
        from compress import for_telegram
        video = for_telegram(path)
        w, h, dur = _probe(video)
        thumb = video + ".thumb.jpg"
        if cover_image:
            _make_thumb(cover_image, thumb, at=None)
        else:
            _make_thumb(video, thumb, cover_s)
        short = caption if len(caption) <= CAPTION_LIMIT else ""
        data = {"chat_id": self.chat_id, "caption": short, "width": w, "height": h,
                **({"parse_mode": self.parse_mode} if self.parse_mode else {}),
                "duration": dur, "supports_streaming": "true",
                "thumbnail": "attach://thumb"}
        handles = [open(video, "rb"), open(thumb, "rb")]
        files = {"video": (os.path.basename(path), handles[0], "video/mp4"),
                 "thumb": ("thumb.jpg", handles[1], "image/jpeg")}
        if cover_image:
            data["cover"] = "attach://cover"
            handles.append(open(cover_image, "rb"))
            files["cover"] = ("cover.jpg", handles[2], "image/jpeg")
        try:
            msg = _check(requests.post(f"{self.api}/sendVideo", data=data,
                                       files=files, timeout=(30, 300)))
        finally:
            for fh in handles:
                fh.close()
        os.remove(thumb)
        if caption and not short:
            self.send_text(caption)
        size_mb = os.path.getsize(video) / 1024 / 1024
        if video != path:
            os.remove(video)
        return msg["message_id"], round(size_mb, 1)

    def edit_text(self, message_id, text, parse_mode=None):
        data = {"chat_id": self.chat_id, "message_id": int(message_id), "text": text,
                "disable_web_page_preview": "true"}
        if parse_mode:
            data["parse_mode"] = parse_mode
        _check(requests.post(f"{self.api}/editMessageText", data=data, timeout=60))
        return message_id

    def edit_caption(self, message_id, caption, parse_mode=None):
        data = {"chat_id": self.chat_id, "message_id": int(message_id),
                "caption": caption[:CAPTION_LIMIT]}
        if parse_mode:
            data["parse_mode"] = parse_mode
        _check(requests.post(f"{self.api}/editMessageCaption", data=data, timeout=60))
        return message_id

    def send_album(self, paths, caption=""):
        """Rasmlarni bitta albom qilib, berilgan tartibda yuboradi (2-10 ta).
        Izoh birinchi rasmga yoziladi."""
        short = caption if len(caption) <= CAPTION_LIMIT else ""
        media, files, handles = [], {}, []
        for i, p in enumerate(paths):
            key = f"p{i}"
            item = {"type": "photo", "media": f"attach://{key}"}
            if i == 0 and short:
                item["caption"] = short
                if self.parse_mode:
                    item["parse_mode"] = self.parse_mode
            media.append(item)
            fh = open(p, "rb"); handles.append(fh)
            files[key] = (os.path.basename(p), fh, "image/jpeg")
        try:
            msgs = _check(requests.post(f"{self.api}/sendMediaGroup", data={
                "chat_id": self.chat_id, "media": json.dumps(media)},
                files=files, timeout=300))
        finally:
            for fh in handles:
                fh.close()
        if caption and not short:
            self.send_text(caption)
        return msgs[0]["message_id"]

    def send_photo(self, path_or_url, caption=""):
        short = caption if len(caption) <= CAPTION_LIMIT else ""
        if path_or_url.startswith("http"):
            msg = _check(requests.post(f"{self.api}/sendPhoto", data={
                "chat_id": self.chat_id, "photo": path_or_url, "caption": short,
                **({"parse_mode": self.parse_mode} if self.parse_mode else {})}, timeout=60))
        else:
            with open(path_or_url, "rb") as f:
                msg = _check(requests.post(f"{self.api}/sendPhoto", data={
                    "chat_id": self.chat_id, "caption": short,
                    **({"parse_mode": self.parse_mode} if self.parse_mode else {})},
                    files={"photo": f}, timeout=120))
        if caption and not short:
            self.send_text(caption)
        return msg["message_id"]

    def send_document(self, path, caption=""):
        """Faylni siqmasdan (asl sifatda) yuboradi."""
        with open(path, "rb") as f:
            msg = _check(requests.post(f"{self.api}/sendDocument", data={
                "chat_id": self.chat_id, "caption": caption[:CAPTION_LIMIT]},
                files={"document": (os.path.basename(os.path.dirname(path)) + "-" + os.path.basename(path), f)},
                timeout=(30, 300)))
        return msg["message_id"]
