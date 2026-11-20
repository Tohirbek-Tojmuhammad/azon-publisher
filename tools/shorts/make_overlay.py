import os
import random, math, sys
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageFont

W, H = 1080, 1920
VX, VY, VW, VH = 60, 300, 960, 1280          # video window
OUT = sys.argv[1]
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "registon_logo.png")
random.seed(7)

BG1 = (9, 44, 54)      # deep teal
BG2 = (6, 33, 41)
CREAM = (238, 226, 199)
GOLD = (220, 172, 98)

# ---------- background: diagonal stripes + grain ----------
bg = Image.new("RGB", (W, H), BG1)
d = ImageDraw.Draw(bg)
step = 64
for x in range(-H, W + H, step):
    d.polygon([(x, 0), (x + step // 2, 0), (x + step // 2 + H, H), (x + H, H)], fill=BG2)
noise = Image.effect_noise((W, H), 22).convert("RGB")
bg = ImageChops.blend(bg, ImageChops.multiply(bg, noise.point(lambda v: 150 + v // 3)), 0.5)
# soft vignette
vig = Image.new("L", (W, H), 0)
ImageDraw.Draw(vig).ellipse((-300, -200, W + 300, H + 200), fill=255)
vig = vig.filter(ImageFilter.GaussianBlur(220))
bg = Image.composite(bg, Image.new("RGB", (W, H), (2, 14, 18)), vig)
bg.save(f"{OUT}/bg.png")

# ---------- torn paper frame (transparent window) ----------
def torn_rect(x0, y0, x1, y1, amp, seg=14):
    pts = []
    def edge(a, b, n):
        for i in range(n):
            t = i / n
            pts.append((a[0] + (b[0] - a[0]) * t + random.uniform(-amp, amp) * (a[1] == b[1] and 0 or 1),
                        a[1] + (b[1] - a[1]) * t + random.uniform(-amp, amp) * (a[0] == b[0] and 0 or 1)))
    edge((x0, y0), (x1, y0), int((x1 - x0) / seg))
    edge((x1, y0), (x1, y1), int((y1 - y0) / seg))
    edge((x1, y1), (x0, y1), int((x1 - x0) / seg))
    edge((x0, y1), (x0, y0), int((y1 - y0) / seg))
    return pts

frame = Image.new("RGBA", (W, H), (0, 0, 0, 0))
pad = 22
shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rectangle((VX - pad + 6, VY - pad + 12, VX + VW + pad + 6, VY + VH + pad + 12), fill=(0, 0, 0, 150))
shadow = shadow.filter(ImageFilter.GaussianBlur(18))
frame.alpha_composite(shadow)
paper = Image.new("RGBA", (W, H), (0, 0, 0, 0))
pd = ImageDraw.Draw(paper)
pd.polygon(torn_rect(VX - pad, VY - pad, VX + VW + pad, VY + VH + pad, 4, 9), fill=CREAM + (255,))
# paper grain
pn = Image.effect_noise((W, H), 30).point(lambda v: 205 + v // 5)
paper_rgb = ImageChops.multiply(paper.convert("RGB"), Image.merge("RGB", (pn, pn, pn)))
paper = Image.merge("RGBA", (*paper_rgb.split(), paper.split()[3]))
# cut window with rounded corners
hole = Image.new("L", (W, H), 0)
ImageDraw.Draw(hole).rounded_rectangle((VX, VY, VX + VW, VY + VH), 26, fill=255)
pa = ImageChops.subtract(paper.split()[3], hole)
paper.putalpha(pa)
frame.alpha_composite(paper)
frame.putalpha(ImageChops.subtract(frame.split()[3], hole))
# inner vignette over the video (vintage card feel)
iv = Image.new("L", (VW, VH), 0)
ImageDraw.Draw(iv).rounded_rectangle((40, 40, VW - 40, VH - 40), 60, fill=255)
iv = iv.filter(ImageFilter.GaussianBlur(45))
ivA = Image.new("L", (W, H), 0)
ivA.paste(iv.point(lambda v: int((255 - v) * 0.0)), (VX, VY))
ivA = ImageChops.multiply(ivA, hole)
dark = Image.new("RGBA", (W, H), (4, 18, 22, 0)); dark.putalpha(ivA)
frame.alpha_composite(dark)
# thin dark inner line
ImageDraw.Draw(frame).rounded_rectangle((VX, VY, VX + VW, VY + VH), 26, outline=(60, 50, 35, 200), width=3)

# ---------- logo above card ----------
logo = Image.open(LOGO).convert("RGBA")
lh = 200
logo = logo.resize((int(logo.width * lh / logo.height), lh), Image.LANCZOS)
frame.alpha_composite(logo, ((W - logo.width) // 2, 62))
frame.save(f"{OUT}/frame.png")

# preview
prev = bg.convert("RGBA")
ImageDraw.Draw(prev).rectangle((VX, VY, VX + VW, VY + VH), fill=(120, 140, 150, 255))
prev.alpha_composite(frame)
prev.convert("RGB").save(f"{OUT}/preview.jpg")
