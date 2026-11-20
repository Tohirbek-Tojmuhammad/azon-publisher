# Registon YouTube ko'rsatuvlaridan shortlar (Nov 2026): 40 Hadis 11-dars, Muhammad alayhissalom hayoti 5-qism.
# Manba vaqtlari ko'rsatuv faylidagi soniyalar; RAW papkada -c copy bilan kesilgan bo'laklar (rawstart = bo'lak boshi manbada).
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
os.environ.setdefault("RAW", "/mnt/user-data/uploads/Downloads/Registon TV/RegistonTV_shorts/yt_work")
os.environ.setdefault("SEG", "/tmp/rtv_seg_yt")
os.makedirs(os.environ["SEG"], exist_ok=True)
import os, subprocess
def mk(id, title, parts, lines, end=None, small=None):
    """parts: [(rawname, rawstart, a, b, cx)] in source seconds; cuts precise segments once."""
    segs, st, cxs = [], [], []
    for k, (rn, rs, a, b, cx) in enumerate(parts):
        out = f"{os.environ["SEG"]}/{id[:2]}_{k}.mov"
        if not os.path.exists(out):
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{os.environ["RAW"]}/{rn}", "-ss", f"{a - rs:.3f}", "-to", f"{b - rs:.3f}",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-c:a", "pcm_s16le", out], check=True)
        segs.append(out); st.append((a, b)); cxs.append(cx)
    d = dict(id=id, title=title, segs=segs, seg_times=st, cx=cxs, chunks=chunk(lines, end or parts[-1][3]))
    if small: d["small"] = small
    return d

def chunk(lines, end, maxc=28):
    out = []
    for k, (t, txt) in enumerate(lines):
        if txt is None: continue
        t2 = lines[k + 1][0] if k + 1 < len(lines) else end
        words = txt.replace('«', '"').replace('»', '"').split(); parts = []; cur = ""
        for w in words:
            if cur and len(cur) + 1 + len(w) > maxc:
                parts.append(cur); cur = w
            else:
                cur = (cur + " " + w).strip()
            if cur.endswith((".", "?", "!", ",", "»", ":")) and len(cur) > 12:
                parts.append(cur); cur = ""
        if cur: parts.append(cur)
        tot = sum(len(p) + 3 for p in parts); acc = 0
        for p in parts:
            out.append(f"{t + (t2 - t) * acc / tot:.2f} {p}")
            acc += len(p) + 3
    return "\n".join(out)


SMALL = "Registon TV"
SMALL_H11 = "40 Hadis · 11-dars"
SHORTS = []

# ---- 23: Imom Hasan nimadan voz kechdi? (src 149.86–297.80) ----
W, CL = 525, 355   # crop x: wide shot / close-up
R = ("h_src_140.mp4", 139.32)
_sh = [(149.78, 168.92, W), (168.92, 175.00, CL), (175.00, 194.32, W), (194.32, 199.36, CL), (199.36, 211.80, W),
       (211.80, 215.60, CL), (215.60, 234.80, W), (234.80, 240.08, CL), (240.08, 266.60, W), (266.60, 277.92, CL), (277.92, 297.80, W)]
L23 = [
 (149.80, "Imom Hasan roziyallohu anhu"),
 (152.10, "Payg'ambar sollallohu alayhi vasallamning nabiralari,"),
 (155.50, "Ali ibn Abu Tolibning o'g'illari, Payg'ambarimizning qizlari Fotima onamizning"),
 (162.06, "o'g'illari."),
 (163.53, "Rasululloh sollallohu alayhi vasallam Imom Hasan va Imom Husaynni"),
 (169.06, "\"Rayhonatayya fil janna\","),
 (172.04, "\"Jannatdagi ikki rayhonim\""),
 (175.30, "deb marhamat qilganlar."),
 (178.47, "Boshqa bir joyda esa Hasan va Husaynni"),
 (182.38, "\"Sayyida shababi ahlil janna\","),
 (186.18, "\"Jannatdagi yigitlarning eng ulug'laridir\", deb"),
 (191.53, "bu ikki nabiralari haqida xabar berganlar."),
 (194.41, "Imom Husayn roziyallohu anhu"),
 (197.90, "Karbaloda"),
 (199.50, "mazlumlarcha shahid bo'ldilar,"),
 (202.22, "bir fitnaning qurboni bo'lib ketdilar."),
 (205.13, "Imom Hasan roziyallohu anhu esa"),
 (208.33, "Payg'ambarimiz bashorat berganlaridek, Islom ummatini —"),
 (214.09, "parchalanib qolgan,"),
 (215.85, "ayrilib,"),
 (217.10, "ikki bo'lakka bo'linib qolgan ikki katta"),
 (220.30, "musulmon jamoasining orasini"),
 (222.92, "isloh qilishlikdek"),
 (224.81, "o'z hayotidagi eng katta"),
 (228.20, "g'oyani amalga oshirdilar. Payg'ambarimizning bashoratlarini"),
 (232.49, "haqiqatga aylantirdilar. Otalari Ali roziyallohu anhu vafot etganlaridan so'ng"),
 (238.86, "xalifalik maqomiga"),
 (242.86, "o'tirgan Imom Hasan roziyallohu anhu"),
 (246.47, "olti oy atrofida"),
 (248.26, "xalifalikni davom ettirganlaridan so'ng,"),
 (252.68, "Muoviya roziyallohu anhu bilan — ya'ni ikkinchi tarafning"),
 (256.62, "lideri,"),
 (257.74, "boshlig'i bo'lgan, u ham sahobiy kishi —"),
 (261.77, "Muoviya roziyallohu anhu bilan"),
 (265.35, "sulh tuzdilar"),
 (266.73, "va o'z ixtiyorlari bilan,"),
 (269.03, "ummatning birligi uchun, barobarligi uchun,"),
 (272.71, "ummatning"),
 (273.99, "tafriqaga tushishining oldini olish uchun Imom Hasan roziyallohu anhu"),
 (280.55, "vazifadan voz kechdilar,"),
 (282.82, "xalifalik maqomini"),
 (284.87, "Muoviya roziyallohu anhuga"),
 (287.30, "topshirdilar va"),
 (289.00, "Payg'ambarimizning bashoratlari ro'yobga chiqdi."),
 (292.01, "Islom ummatining birligi, barobarligi uchun"),
 (295.24, "juda katta bir fidokorlik qildilar."),
]
SHORTS.append(mk("23_imom_hasan", "Imom Hasan|nimadan voz kechdi?",
   [(R[0], R[1], a, b, cx) for a, b, cx in _sh], L23, end=297.80, small=SMALL_H11))
