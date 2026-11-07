"""Videoni Instagram (Reels + Story) va Telegram uchun "xavfsiz" formatga keltiradi.

Muammo: 96 kHz audio (loudnorm filtri sababli), mono audio va rang
belgilari yo'q videolar Instagram Story'ga yuklanmay qolishi mumkin.

Yechim (video sifati o'zgarmaydi):
- Video: H.264 yuv420p bo'lsa nusxalanadi, faqat BT.709 rang belgisi qo'yiladi;
  aks holda yuqori sifatda (CRF 18) qayta kodlanadi.
- Audio: AAC-LC, 48 kHz, stereo, 192 kbps.
- moov boshida (faststart), ortiqcha metama'lumotlar olib tashlanadi.
"""
import json
import os
import subprocess
import sys
import tempfile

TAGS = ("colour_primaries=1:transfer_characteristics=1:"
        "matrix_coefficients=1:video_full_range_flag=0")


def _probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-of", "json", path],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)["streams"]


def is_safe(path):
    st = _probe(path)
    v = next((s for s in st if s["codec_type"] == "video"), None)
    a = next((s for s in st if s["codec_type"] == "audio"), None)
    if not v or v.get("codec_name") != "h264" or v.get("pix_fmt") != "yuv420p":
        return False
    if v.get("color_primaries") != "bt709":
        return False
    if a and (a.get("codec_name") != "aac" or a.get("sample_rate") not in ("44100", "48000")
              or int(a.get("channels", 2)) != 2):
        return False
    with open(path, "rb") as f:
        head = f.read(1024 * 1024)
    return head.find(b"moov") != -1 and (head.find(b"mdat") == -1 or head.find(b"moov") < head.find(b"mdat"))


def story_safe(src, dst=None):
    """Mos bo'lsa src'ni qaytaradi, aks holda tuzatilgan nusxani yaratadi."""
    if is_safe(src):
        return src
    # repoga tushib qolmasligi uchun vaqtinchalik papkaga yoziladi
    dst = dst or os.path.join(tempfile.mkdtemp(prefix="safe_"), os.path.basename(src))
    st = _probe(src)
    v = next(s for s in st if s["codec_type"] == "video")
    has_audio = any(s["codec_type"] == "audio" for s in st)
    if v.get("codec_name") == "h264" and v.get("pix_fmt") == "yuv420p":
        vargs = ["-c:v", "copy", "-bsf:v", f"h264_metadata={TAGS}"]
    else:
        vargs = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
                 "-profile:v", "high", "-level", "4.1", "-r", "30",
                 "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
                 "-color_range", "tv"]
    aargs = (["-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2"] if has_audio
             else ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-shortest",
                   "-c:a", "aac", "-b:a", "128k"])
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", src]
    if has_audio:
        cmd += ["-map", "0:v:0", "-map", "0:a:0"] + vargs + aargs
    else:
        cmd += aargs[:5] + ["-map", "0:v:0", "-map", "1:a:0"] + vargs + aargs[5:]
    cmd += ["-map_metadata", "-1", "-movflags", "+faststart", dst]
    subprocess.run(cmd, check=True)
    return dst


if __name__ == "__main__":
    for p in sys.argv[1:]:
        print(p, "->", story_safe(p), "(allaqachon mos)" if is_safe(p) else "")
