"""Telegram uchun videoni 25 MB dan kichik qilish, sifatni iloji boricha saqlab.

Usul: ikki o'tishli (2-pass) H.264 kodlash, bitreyt aniq maqsadli hajmdan
hisoblanadi. Bitreyt 1080p uchun juda past chiqsa, avval 720p ga tushiriladi
(past bitreytda 720p ko'zga tiniqroq ko'rinadi).
"""
import json
import os
import subprocess
import sys
import tempfile

LIMIT_MB = 25
TARGET_MB = 24.0          # zaxira bilan
AUDIO_KBPS = 128
MIN_1080_KBPS = 1800      # bundan past bo'lsa 720p ga o'tamiz


def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json",
         "-show_format", "-show_streams", path],
        capture_output=True, text=True, check=True).stdout
    info = json.loads(out)
    v = next(s for s in info["streams"] if s["codec_type"] == "video")
    return {
        "duration": float(info["format"]["duration"]),
        "width": int(v["width"]),
        "height": int(v["height"]),
        "size_mb": os.path.getsize(path) / 1024 / 1024,
    }


def for_telegram(src, dst=None):
    """25 MB dan katta bo'lsa siqadi, aks holda asl faylni qaytaradi."""
    meta = probe(src)
    if meta["size_mb"] <= LIMIT_MB:
        return src
    dst = dst or os.path.splitext(src)[0] + ".tg.mp4"

    total_kbps = TARGET_MB * 8 * 1024 / meta["duration"]
    v_kbps = int(total_kbps - AUDIO_KBPS)
    if v_kbps < 300:
        raise ValueError("Video juda uzun: 25 MB ga sifatli sig'maydi")

    long_side = max(meta["width"], meta["height"])
    vf = []
    if long_side > 1280 and v_kbps < MIN_1080_KBPS:
        # vertikal video: balandlik 1280, kenglik nisbat bo'yicha
        vf = ["-vf", "scale='if(gt(iw,ih),1280,-2)':'if(gt(iw,ih),-2,1280)':flags=lanczos"]

    common = ["-c:v", "libx264", "-preset", "medium", "-b:v", f"{v_kbps}k",
              "-maxrate", f"{int(v_kbps * 1.5)}k", "-bufsize", f"{v_kbps * 2}k",
              "-pix_fmt", "yuv420p", "-profile:v", "high"] + vf
    with tempfile.TemporaryDirectory() as tmp:
        log = os.path.join(tmp, "pass")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, *common,
                        "-pass", "1", "-passlogfile", log, "-an",
                        "-f", "mp4", os.devnull], check=True)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, *common,
                        "-pass", "2", "-passlogfile", log,
                        "-c:a", "aac", "-b:a", f"{AUDIO_KBPS}k",
                        "-movflags", "+faststart", dst], check=True)

    if os.path.getsize(dst) / 1024 / 1024 > LIMIT_MB:
        raise RuntimeError("Siqilgan fayl hali ham 25 MB dan katta")
    return dst


if __name__ == "__main__":
    out = for_telegram(sys.argv[1])
    print(out, round(os.path.getsize(out) / 1024 / 1024, 2), "MB")
