"""Torn-paper headline label. usage: make_title.py out.png "small line" "TITLE LINE 1|LINE 2" """
import sys, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

out, small, title = sys.argv[1], sys.argv[2], sys.argv[3]
random.seed(len(title))
W, H = 1080, 1920
CREAM = (240, 230, 205); TEAL = (3, 101, 127); DARK = (40, 30, 20); GOLD = (176, 128, 52)
fbig = ImageFont.truetype("/usr/share/fonts/opentype/inter/InterDisplay-Black.otf", 74)
fsmall = ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-SemiBoldItalic.otf", 30)
lines = title.upper().split("|")
d0 = ImageDraw.Draw(Image.new("RGB", (10, 10)))
lw = [d0.textlength(l, font=fbig) for l in lines]
bw = int(max(lw) + 110); bw = max(bw, 560); bw = min(bw, 940)
bh = 70 + len(lines) * 86 + 30
x0 = (W - bw) // 2; y0 = int(sys.argv[4]) if len(sys.argv) > 4 else 340
img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(sh).rectangle((x0 + 8, y0 + 14, x0 + bw + 8, y0 + bh + 14), fill=(0, 0, 0, 140))
img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
pts = []
amp = 5
for i in range(0, bw, 10): pts.append((x0 + i, y0 + random.uniform(-amp, amp)))
for i in range(0, bh, 10): pts.append((x0 + bw + random.uniform(-amp, amp), y0 + i))
for i in range(bw, 0, -10): pts.append((x0 + i, y0 + bh + random.uniform(-amp, amp)))
for i in range(bh, 0, -10): pts.append((x0 + random.uniform(-amp, amp), y0 + i))
lab = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(lab).polygon(pts, fill=CREAM + (255,))
n = Image.effect_noise((W, H), 30).point(lambda v: 200 + v // 5)
rgb = ImageChops.multiply(lab.convert("RGB"), Image.merge("RGB", (n, n, n)))
lab = Image.merge("RGBA", (*rgb.split(), lab.split()[3]))
img.alpha_composite(lab)
d = ImageDraw.Draw(img)
sw = d.textlength(small, font=fsmall)
d.text(((W - sw) / 2, y0 + 22), small, font=fsmall, fill=GOLD)
y = y0 + 64
for l, w_ in zip(lines, lw):
    d.text(((W - w_) / 2, y), l, font=fbig, fill=TEAL)
    y += 86
img.save(out)
