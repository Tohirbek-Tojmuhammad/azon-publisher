import sys, os, re, subprocess, json
ANIMDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anim')
sys.path.insert(0, os.path.dirname(__file__))
import importlib
_d = importlib.import_module(os.environ.get("DATA", "shorts_data"))
SHORTS, SMALL = _d.SHORTS, _d.SMALL

SP = 1.25
SEGDIR = os.environ.get("SEGDIR", "/mnt/user-data/uploads/Downloads/RegistonTV_shorts/_work")
ASSET = sys.argv[1]
OUTDIR = sys.argv[2]
only = sys.argv[3:]  # optional ids
os.makedirs(OUTDIR, exist_ok=True)

def uz(s):
    # Yangilangan o'zbek lotin alifbosi (2026): oʻ->ö, gʻ->ğ, sh->ş, ch->ç; tutuq belgisi ʼ
    for a, b in [("O'", "Ö"), ("o'", "ö"), ("G'", "Ğ"), ("g'", "ğ"), ("SH", "Ş"), ("Sh", "Ş"), ("sh", "ş"),
                 ("CH", "Ç"), ("Ch", "Ç"), ("ch", "ç")]:
        s = s.replace(a, b)
    return s.replace("'", "ʼ")

def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

ASS_HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Inter,62,&H00FFFFFF,&H0084AAC4,&H00101010,&H96000000,1,0,0,0,100,100,0,0,1,0,3,5,70,70,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

def build_ass(sh):
    segs = sh["seg_times"]
    offs = []; acc = 0
    for a, b in segs:
        offs.append(acc); acc += b - a
    total = acc / SP
    def segidx(t):
        for i, (a, b) in enumerate(segs):
            if a - 0.5 <= t <= b + 0.5: return i
        raise ValueError(t)
    def mp(t, i):
        a, b = segs[i]; t = min(max(t, a), b)
        return (offs[i] + t - a) / SP
    rows = []
    for line in sh["chunks"].strip().splitlines():
        t, txt = line.split(" ", 1)
        rows.append((float(t), uz(txt.strip())))
    ev = []
    for k, (t, txt) in enumerate(rows):
        i = segidx(t)
        st = mp(t, i)
        if k + 1 < len(rows) and segidx(rows[k + 1][0]) == i:
            en = mp(rows[k + 1][0], i)
        else:
            en = mp(segs[i][1], i)
        en = min(en, st + 4.2)
        dur = en - st
        words = txt.split()
        speak = dur * 0.88
        wts = [len(w) + 2 for w in words]; tot = sum(wts)
        parts = []
        for w, wt in zip(words, wts):
            cs = max(1, int(round(speak * wt / tot * 100)))
            parts.append("{\\k%d}%s" % (cs, w))
        text = "{\\pos(540,1752)\\fad(60,0)}" + " ".join(parts)
        ev.append(f"Dialogue: 0,{ts(st)},{ts(en)},Cap,,0,0,0,,{text}")
    return ASS_HEAD + "\n".join(ev) + "\n", total

for sh in SHORTS:
    if only and sh["id"] not in only: continue
    if os.environ.get("JOIN"):  # pre-joined 810x1080 track (join_parts.py) -> 1 input, low memory
        j = f"{os.environ.get('SEG', '/tmp/rtv_seg_yt')}/{sh['id'][:2]}_joined.mov"
        sh = dict(sh, segs=[j], seg_times=[(sh["seg_times"][0][0], sh["seg_times"][0][0] + sum(b - a for a, b in sh["seg_times"]))], cx=[0])
    ass, total = build_ass(sh)
    work = f"{OUTDIR}/_tmp_{sh['id']}"; os.makedirs(work, exist_ok=True)
    open(f"{work}/cap.ass", "w").write(ass)
    subprocess.run(["python3", os.path.join(os.path.dirname(__file__), "make_title.py"), f"{work}/title.png", uz(sh.get("small", SMALL)), uz(sh["title"]), "1060"], check=True)
    n = len(sh["segs"])
    args = ["ffmpeg", "-v", "error", "-y", "-threads", "2", "-loop", "1", "-framerate", "30", "-i", f"{ASSET}/bg.png"]
    for s in sh["segs"]:
        args += ["-i", s if s.startswith("/") else f"{SEGDIR}/seg_{s}.mp4"]
    args += ["-loop", "1", "-framerate", "30", "-i", f"{ASSET}/frame.png",
             "-loop", "1", "-framerate", "30", "-t", "5", "-i", f"{work}/title.png"]
    anim = f"{ANIMDIR}/anim_{sh['id']}.mp4"
    spk = json.loads(re.search(r"SPEAKER = (\[.*?\]);", open(f"{ANIMDIR}/s{sh['id'][:2]}.js").read()).group(1))
    args += ["-i", anim]
    ai = n + 3
    fi = n + 1; ti = n + 2
    fc = []
    cat = ""
    for k in range(n):
        fc.append(f"[{k+1}:v]crop=810:1080:{(sh.get('cx') or [300]*n)[k]}:0,scale=960:1280:flags=lanczos,eq=brightness=0.02:contrast=1.04:saturation=1.05:gamma=1.04,setsar=1,fps=25,setpts=PTS-STARTPTS[v{k}]")
        fc.append(f"[{k+1}:a]aresample=48000,asetpts=PTS-STARTPTS[a{k}]")
        cat += f"[v{k}][a{k}]"
    fc.append(f"{cat}concat=n={n}:v=1:a=1[vc][ac]")
    fc.append(f"[vc]setpts=PTS/{SP},fps=30[vs]")
    fc.append(f"[ac]atempo={SP},loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
    fc.append(f"[0:v][vs]overlay=60:300:shortest=1[b1]")
    en = "+".join(f"between(t,{a},{b})" for a, b in spk)
    fc.append(f"[b1][{ai}:v]overlay=60:300:enable='not({en})'[b1a]")
    fc.append(f"[b1a][{fi}:v]overlay=0:0:shortest=1[b2]")
    fc.append(f"[{ti}:v]format=rgba,fade=in:st=0:d=0.25:alpha=1,fade=out:st=4.4:d=0.5:alpha=1[tt]")
    fc.append(f"[b2][tt]overlay=0:0:eof_action=pass[b3]")
    fc.append(f"[b3]ass={work}/cap.ass,format=yuv420p[vout]")
    args += ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", "[aout]", "-t", os.environ.get("TLIM", f"{total:.2f}"),
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", "30", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{OUTDIR}/RegistonTV_{sh['id']}.mp4"]
    print("render", sh["id"], f"{total:.1f}s", flush=True)
    subprocess.run(args, check=True)
    print("ok", sh["id"], flush=True)
