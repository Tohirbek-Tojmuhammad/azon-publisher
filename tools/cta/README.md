# Video oxiri CTA (layk / izoh / ulashing)

3.5 s klip, 1080x1920, 30 fps. Har yangi Ilm Chashmalari (cta_ic.mp4) va Registon (cta_rg.mp4) reelsi oxiriga ulanadi:

ffmpeg -i video.mp4 -i tools/cta/cta_ic.mp4 -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];[0:a]aresample=48000[a0];[1:a]aresample=48000[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" out.mp4
