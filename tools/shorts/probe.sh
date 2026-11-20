#!/bin/bash
# probe.sh rawfile srcstart outprefix : silences, scene cuts (abs src times), contact sheet every 3s
F=$1; O=$2; P=$3
echo "SIL:"; ffmpeg -nostdin -i "$F" -af silencedetect=n=-32dB:d=0.25 -f null - 2>&1 | grep -o "silence_\(start\|end\): [0-9.]*" | awk -v o=$O '{printf "%s%.1f ", ($1=="silence_start:"?"[":""), $2+o; if($1=="silence_end:") printf "] "}'; echo
echo "CUTS:"; ffmpeg -nostdin -i "$F" -vf "scale=320:-1,select='gt(scene,0.2)',showinfo" -an -f null - 2>&1 | grep -o "pts_time:[0-9.]*" | awk -F: -v o=$O '{printf "%.1f ", $2+o}'; echo
ffmpeg -nostdin -v error -y -i "$F" -vf "fps=1/3,scale=192:-1,drawtext=fontfile=/usr/share/fonts/opentype/inter/Inter-Bold.otf:text='%{eif\:t+$O\:d}':x=4:y=4:fontsize=20:fontcolor=yellow:box=1:boxcolor=black,tile=8x6" -frames:v 1 $P.jpg
