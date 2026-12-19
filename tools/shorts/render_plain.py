"""Animatsiyasiz Registon reels: spiker/manba kadri butun davomida, ramka + sarlavha + karaoke subtitr + CTA.
usage: python3 render_plain.py clips.json out_dir [id ...]
clips.json: [{id, src, segs:[[a,b],...], cx, title:"L1|L2", small, caps:[[start,end,"text"],...]}]
"""
import sys, os, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
SP = float(os.environ.get("SP", "1.25"))
ASSET = f"{HERE}/assets"; CTA = f"{HERE}/../cta/cta_rg.mp4"
cfg = json.load(open(sys.argv[1])); OUT = sys.argv[2]; only = sys.argv[3:]
os.makedirs(OUT, exist_ok=True)

def uz(s):
    for a, b in [("O'", "Ö"), ("o'", "ö"), ("G'", "Ğ"), ("g'", "ğ"), ("SH", "Ş"), ("Sh", "Ş"), ("sh", "ş"),
                 ("CH", "Ç"), ("Ch", "Ç"), ("ch", "ç"), ("ʻ", "'"), ("’", "'")]:
        s = s.replace(a, b)
    s = s.replace("Ö'", "Ö").replace("ö'", "ö")
    return s.replace("'", "ʼ")

def ts(t):
    t = max(0, t); return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"

HEAD = open(f"{HERE}/render.py").read().split('ASS_HEAD = """')[1].split('"""')[0]

def chunks(caps, maxc=30):
    out = []
    for st, en, txt in caps:
        words = txt.split(); groups = []; cur = []
        for w in words:
            if cur and (len(" ".join(cur + [w])) > maxc or cur[-1][-1] in ".?!"):
                groups.append(cur); cur = []
            cur.append(w)
        if cur: groups.append(cur)
        mg = []
        for g in groups:
            if mg and (len(" ".join(g)) < 12 or len(" ".join(mg[-1])) < 12) and len(" ".join(mg[-1] + g)) <= 38: mg[-1] = mg[-1] + g
            else: mg.append(g)
        groups = mg
        tot = sum(len(" ".join(g)) + 2 for g in groups); t = st
        for g in groups:
            d = (en - st) * (len(" ".join(g)) + 2) / tot
            out.append((t, t + d, " ".join(g))); t += d
    return out

def build_ass(sh):
    segs = sh["segs"]; offs = []; acc = 0
    for a, b in segs: offs.append(acc); acc += b - a
    def mp(t):
        for i, (a, b) in enumerate(segs):
            if a - 0.01 <= t <= b + 0.01: return (offs[i] + t - a) / SP
        return None
    ev = []
    for st, en, txt in chunks(sh["caps"]):
        s0, e0 = mp(max(st, min(a for a, _ in segs))), mp(min(en, max(b for _, b in segs)))
        if s0 is None or e0 is None or e0 <= s0: continue
        words = uz(txt).split(); wts = [len(w) + 2 for w in words]; tot = sum(wts); speak = (e0 - s0) * 0.92
        parts = ["{\\k%d}%s" % (max(1, round(speak * wt / tot * 100)), w) for w, wt in zip(words, wts)]
        ev.append(f"Dialogue: 0,{ts(s0)},{ts(e0)},Cap,,0,0,0,,{{\\pos(540,1752)\\fad(60,0)}}" + " ".join(parts))
    return HEAD + "\n".join(ev) + "\n", acc / SP

for sh in cfg:
    if only and sh["id"] not in only: continue
    modes = [x[2] if len(x) > 2 else "crop" for x in sh["segs"]]
    sh["segs"] = [x[:2] for x in sh["segs"]]
    ass, total = build_ass(sh)
    work = f"{OUT}/_tmp_{sh['id']}"; os.makedirs(work, exist_ok=True)
    open(f"{work}/cap.ass", "w").write(ass)
    subprocess.run(["python3", f"{HERE}/make_title.py", f"{work}/title.png", uz(sh["small"]), uz(sh["title"]), str(sh.get("ty", 1060))], check=True)
    args = ["ffmpeg", "-v", "error", "-y", "-threads", "2", "-loop", "1", "-framerate", "30", "-i", f"{ASSET}/bg.png"]
    for a, b in sh["segs"]:
        args += ["-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", sh["src"]]
    n = len(sh["segs"])
    args += ["-loop", "1", "-framerate", "30", "-i", f"{ASSET}/frame.png", "-loop", "1", "-framerate", "30", "-t", "5", "-i", f"{work}/title.png", "-i", CTA]
    fi, ti, ci = n + 1, n + 2, n + 3
    cxs = sh.get("cx", 555); cxs = cxs if isinstance(cxs, list) else [cxs] * n
    fc = []; cat = ""
    for k in range(n):
        if modes[k] == "fit":
            fc.append(f"[{k+1}:v]split[fa{k}][fb{k}]")
            fc.append(f"[fa{k}]crop=810:1080:{cxs[k]}:0,scale=240:320,boxblur=12,scale=960:1280,eq=brightness=-0.12[fbg{k}]")
            fc.append(f"[fb{k}]scale=960:540:flags=lanczos[ffg{k}]")
            fc.append(f"[fbg{k}][ffg{k}]overlay=0:370,eq=brightness=0.02:contrast=1.03:saturation=1.04:gamma=1.04,setsar=1,fps=25,setpts=PTS-STARTPTS[v{k}]")
        elif isinstance(modes[k], dict):
            fc.append(f"[{k+1}:v]crop={modes[k]['crop']},scale=960:1280:flags=lanczos,unsharp=5:5:0.4,eq=brightness=0.02:contrast=1.03:saturation=1.04:gamma=1.04,setsar=1,fps=25,setpts=PTS-STARTPTS[v{k}]")
        else:
            fc.append(f"[{k+1}:v]crop=810:1080:{cxs[k]}:0,scale=960:1280:flags=lanczos,eq=brightness=0.02:contrast=1.03:saturation=1.04:gamma=1.04,setsar=1,fps=25,setpts=PTS-STARTPTS[v{k}]")
        fc.append(f"[{k+1}:a]aresample=48000,asetpts=PTS-STARTPTS[a{k}]"); cat += f"[v{k}][a{k}]"
    fc.append(f"{cat}concat=n={n}:v=1:a=1[vc][ac]")
    fc.append(f"[vc]setpts=PTS/{SP},fps=30[vs]")
    fc.append(f"[ac]atempo={SP},loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=in:d=0.08,afade=t=out:st={total-0.25:.2f}:d=0.25[am]")
    fc.append(f"[0:v][vs]overlay=60:300:shortest=1[b1]")
    fc.append(f"[b1][{fi}:v]overlay=0:0:shortest=1[b2]")
    fc.append(f"[{ti}:v]format=rgba,fade=in:st=0:d=0.25:alpha=1,fade=out:st=4.4:d=0.5:alpha=1[tt]")
    fc.append(f"[b2][tt]overlay=0:0:eof_action=pass[b3]")
    fc.append(f"[b3]ass={work}/cap.ass,format=yuv420p,setsar=1,trim=duration={total:.3f}[vm]")
    fc.append(f"[{ci}:v]fps=30,format=yuv420p,setsar=1[vct]")
    fc.append(f"[{ci}:a]aresample=48000[act]")
    fc.append(f"[vm][am][vct][act]concat=n=2:v=1:a=1[vcat][aout]")
    if sh.get("cover"):
        args += ["-loop", "1", "-framerate", "30", "-t", "1", "-i", sh["cover"]]
        fc.append(f"[{ci+1}:v]scale=1080:1920,format=yuv420p[cov]")
        fc.append(f"[vcat][cov]overlay=0:0:enable='lt(t,0.1)':eof_action=pass[vout]")
    else:
        fc.append("[vcat]null[vout]")
    args += ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", "[aout]",
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", "30", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{OUT}/RegistonTV_{sh['id']}.mp4"]
    print("render", sh["id"], f"{total:.1f}s", flush=True)
    subprocess.run(args, check=True); print("ok", sh["id"], flush=True)
