import sys, os, subprocess, importlib
sys.path.insert(0, os.path.dirname(__file__))
import re
def uz(s):
    # Yangilangan o'zbek lotin alifbosi (2026): oʻ->ö, gʻ->ğ, sh->ş, ch->ç; tutuq belgisi ʼ
    for a, b in [("O'", "Ö"), ("o'", "ö"), ("G'", "Ğ"), ("g'", "ğ"), ("SH", "Ş"), ("Sh", "Ş"), ("sh", "ş"),
                 ("CH", "Ç"), ("Ch", "Ç"), ("ch", "ç")]:
        s = s.replace(a, b)
    return s.replace("'", "ʼ")

d = importlib.import_module(os.environ.get("DATA", "data_ixlos"))
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
A = os.environ.get("RTV_ASSETS", os.path.join(HERE, "assets"))
out_dir = sys.argv[1]; picks = dict(a.split("=") for a in sys.argv[2:])
for sh in d.SHORTS:
    if sh["id"] not in picks: continue
    t = picks[sh["id"]]; tmp = f"/tmp/cov_{sh['id']}"
    subprocess.run(["python3", "make_title.py", tmp + "_t.png", uz(sh.get("small", d.SMALL)), uz(sh["title"]), "1060"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", t, "-i", f"anim/anim_{sh['id']}.mp4", "-frames:v", "1", tmp + "_a.png"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{A}/bg.png", "-i", tmp + "_a.png", "-i", f"{A}/frame.png", "-i", tmp + "_t.png",
                    "-filter_complex", "[0][1]overlay=60:300[a];[a][2]overlay=0:0[b];[b][3]overlay=0:0", "-q:v", "2", f"{out_dir}/{sh['id']}.jpg"], check=True)
    print("cover", sh["id"])
