#!/bin/bash
# cropchk.sh raw srcstart out "t:cx t:cx ..."
F=$1; O=$2; P=$3; shift 3; i=0; ins=""
for a in $@; do t=${a%%:*}; cx=${a##*:}; ss=$(python3 -c "print($t-$O)"); ffmpeg -nostdin -v error -y -ss $ss -i "$F" -frames:v 1 -vf "crop=810:1080:$cx:0,scale=203:270,drawtext=fontfile=/usr/share/fonts/opentype/inter/Inter-Bold.otf:text='$t/$cx':fontsize=18:fontcolor=yellow:box=1:boxcolor=black" /tmp/cc_$i.png; ins="$ins -i /tmp/cc_$i.png"; i=$((i+1)); done
ffmpeg -v error -y $ins -filter_complex "hstack=$i" $P.jpg
