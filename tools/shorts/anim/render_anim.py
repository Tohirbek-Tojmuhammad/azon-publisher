"""Render scene animation for a short as 960x1280 30fps mp4 (speaker intervals = black frames, overlaid later).
usage: render_anim.py s01.js total_seconds out.mp4 [still_times...]"""
import sys, subprocess, os, asyncio
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
js, total, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
stills = [float(x) for x in sys.argv[4:]]
FPS = 30
HTML = f"""<!doctype html><html><head><meta charset=utf-8><style>html,body{{margin:0;background:#000}}svg{{display:block}}
#grain{{position:absolute;inset:0;pointer-events:none;opacity:.10;mix-blend-mode:multiply;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")}}</style>
<script>{open(os.path.join(HERE,'lib.js')).read()}</script><script>{open(js).read()}</script></head>
<body><div style="position:relative;width:960px;height:1280px"><svg id=s width=960 height=1280 viewBox="0 0 960 1280"></svg><div id=grain></div></div>
<script>
function frame(t){{
  const sc = SCENES.find(s=>t>=s.a && t<s.b);
  if(!sc){{ document.getElementById('s').innerHTML=''; return 0; }}
  const l=t-sc.a, z=1+0.04*(l/(sc.b-sc.a));
  document.getElementById('s').innerHTML = `<g transform="translate(480,640) scale(${{z}}) translate(-480,-640)">${{sc.d(t,l)}}</g>` + vignette();
  return 1;
}}
</script></body></html>"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 960, "height": 1280})
        await pg.set_content(HTML); await pg.wait_for_timeout(300)
        if stills:
            for t in stills:
                await pg.evaluate(f"frame({t})")
                await pg.screenshot(path=f"{out}_{t:.1f}.jpg", type="jpeg", quality=90)
            await b.close(); return
        n = int(round(total * FPS))
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", out + ".tmp.mp4"], stdin=subprocess.PIPE)
        blank = None
        for i in range(n):
            t = i / FPS
            vis = await pg.evaluate(f"frame({t})")
            if not vis:
                if blank is None:
                    blank = await pg.screenshot(type="jpeg", quality=92)
                ff.stdin.write(blank); continue
            ff.stdin.write(await pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close(); ff.wait()
        await b.close()
        if ff.returncode == 0: os.replace(out + ".tmp.mp4", out)
asyncio.run(main())
