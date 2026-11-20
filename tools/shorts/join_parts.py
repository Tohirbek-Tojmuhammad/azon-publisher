"""Kam xotira uchun: shortning qismlarini (har biri o'z crop x bilan) bitta 810x1080 faylga ketma-ket birlashtiradi.
usage: DATA=data_yt python3 join_parts.py <id>   -> SEG/<nn>_joined.mov ; render.py da JOIN=1 bilan ishlatiladi"""
import os, sys, subprocess, importlib
sys.path.insert(0, os.path.dirname(__file__))
d = importlib.import_module(os.environ.get("DATA", "data_yt"))
sh = [s for s in d.SHORTS if s["id"] == sys.argv[1]][0]
seg = os.environ.get("SEG", "/tmp/rtv_seg_yt"); n = sh["id"][:2]
lst = f"{seg}/{n}_list.txt"; outs = []
for k, (s, cx) in enumerate(zip(sh["segs"], sh["cx"])):
    o = f"{seg}/{n}_c{k}.mov"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-threads", "2", "-i", s, "-vf", f"crop=810:1080:{cx}:0",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-c:a", "pcm_s16le", o], check=True)
    outs.append(o)
open(lst, "w").write("".join(f"file '{o}'\n" for o in outs))
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", f"{seg}/{n}_joined.mov"], check=True)
print("joined", f"{seg}/{n}_joined.mov")
