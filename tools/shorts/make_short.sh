#!/bin/bash
# make_short.sh <id> <seconds> <outname>  — animatsiya + kompozit (JOIN, kam xotira) + CTA. env: DATA, OUT
set -e; cd "$(dirname "$0")"; id=$1; n=${id:0:2}; O=${OUT:-/home/claude/rtv/out}; mkdir -p "$O"
[ -f "/tmp/rtv_seg_yt/${n}_joined.mov" ] || DATA=${DATA:-data_yt} nice python3 join_parts.py $id
[ -n "$REANIM" ] || [ ! -f anim/anim_$id.mp4 ] && nice python3 anim/render_anim.py anim/s$n.js $2 anim/anim_$id.mp4
JOIN=1 DATA=${DATA:-data_yt} nice python3 render.py assets "$O" $id
nice ffmpeg -nostdin -v error -y -threads 2 -i "$O/RegistonTV_$id.mp4" -i ../cta/cta_rg.mp4 -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];[0:a]aresample=48000[a0];[1:a]aresample=48000[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 192k -movflags +faststart "$O/$3.mp4"
echo "DONE $O/$3.mp4"
