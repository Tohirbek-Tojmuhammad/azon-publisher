"""Ilm Chashmalari reels muqovasi (tasdiqlangan uslub, 2026-11-08).

Uslub: odam markazda, yuzi kameraga tabassum bilan; pastki uchdan birida
2-3 qatorli savol-sarlavha (oq, Inter Display Black Italic), birinchi qator
yonida ingichka yashil chiziqlar, oxirgi qator yorqin yashil nurli "pill"
ichida; pastki burchaklarda yashil nur. Boshqa ma'lumot yo'q.

Ishlatish (Playwright kerak):
  python tools/make_cover.py VIDEO SONIYA "1-qator|2-qator|pill qatori" OUT.jpg [--zoom 1.0] [--shift 0]
"""
import argparse
import os
import subprocess
import tempfile

HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:H;src:url(file://%(font)s)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#062b12}
.bg{position:absolute;inset:0;background:url(file://%(frame)s) center %(shift)dpx/%(zoom)d%% auto no-repeat;
 filter:saturate(1.06) contrast(1.05) brightness(1.02)}
.shade{position:absolute;left:0;right:0;bottom:0;height:900px;
 background:linear-gradient(to bottom,rgba(3,30,12,0) 0%%,rgba(3,30,12,.42) 45%%,rgba(3,30,12,.72) 100%%)}
.glowL{position:absolute;left:-260px;bottom:-260px;width:760px;height:760px;border-radius:50%%;
 background:radial-gradient(circle,rgba(40,230,80,.55) 0%%,rgba(40,230,80,0) 65%%)}
.glowR{position:absolute;right:-300px;bottom:-200px;width:820px;height:820px;border-radius:50%%;
 background:radial-gradient(circle,rgba(40,230,80,.5) 0%%,rgba(40,230,80,0) 65%%)}
.wrap{position:absolute;left:40px;right:40px;bottom:%(bottom)dpx;display:flex;flex-direction:column;align-items:center}
.l{font:120px/1.08 H;color:#fff;letter-spacing:-1px;text-shadow:0 4px 18px rgba(0,0,0,.28);white-space:nowrap}
.first{display:flex;align-items:center;gap:30px}
.first i{display:block;width:96px;height:5px;border-radius:3px;background:#34e05a;box-shadow:0 0 12px rgba(52,224,90,.8)}
.pill{margin-top:22px;padding:6px 46px 20px;border-radius:30px;transform:rotate(-2.5deg) skewX(-6deg);
 background:linear-gradient(180deg,#22b834 0%%,#0f8a22 100%%);border:4px solid #6dff86;
 box-shadow:0 0 34px rgba(70,255,100,.85),0 0 90px rgba(70,255,100,.35),inset 0 0 18px rgba(255,255,255,.18)}
.pill .l{transform:skewX(6deg);text-shadow:0 3px 10px rgba(0,0,0,.25)}
</style></head><body>
<div class="bg"></div><div class="shade"></div><div class="glowL"></div><div class="glowR"></div>
<div class="wrap">%(lines)s</div></body></html>"""


def frame_at(video, t, out):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", video,
                    "-frames:v", "1", "-q:v", "1", out], check=True)


def render(frame, lines, out, zoom=1.0, shift=0, bottom=270, size=120):
    font = "/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf"
    parts = []
    for i, txt in enumerate(lines):
        if i == len(lines) - 1:
            parts.append(f'<div class="pill"><div class="l">{txt}</div></div>')
        elif i == 0:
            parts.append(f'<div class="first"><i></i><div class="l">{txt}</div><i></i></div>')
        else:
            parts.append(f'<div class="l">{txt}</div>')
    html = HTML % {"font": font, "frame": frame, "zoom": int(zoom * 100), "shift": shift,
                   "bottom": bottom, "lines": "".join(parts)}
    html = html.replace("font:120px", f"font:{size}px")
    tmp = tempfile.mkdtemp()
    hp = os.path.join(tmp, "c.html")
    open(hp, "w").write(html)
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto("file://" + hp)
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(300)
        # juda uzun qator bo'lsa shriftni kichraytiramiz
        for _ in range(12):
            w = pg.evaluate("Math.max(...[...document.querySelectorAll('.first,.pill,.wrap>.l')].map(e=>e.getBoundingClientRect().width))")
            if w <= 1000:
                break
            size -= 6
            pg.evaluate(f"document.querySelectorAll('.l').forEach(e=>e.style.fontSize='{size}px')")
        png = os.path.join(tmp, "c.png")
        pg.screenshot(path=png)
        b.close()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", png, "-q:v", "2", out], check=True)
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("t", type=float)
    ap.add_argument("lines"); ap.add_argument("out")
    ap.add_argument("--zoom", type=float, default=1.0)
    ap.add_argument("--shift", type=int, default=0)
    ap.add_argument("--bottom", type=int, default=270)
    a = ap.parse_args()
    fr = os.path.join(tempfile.mkdtemp(), "f.jpg")
    frame_at(a.video, a.t, fr)
    print(render(fr, a.lines.split("|"), a.out, a.zoom, a.shift, a.bottom))
