#!/bin/bash
# runx.sh id total_seconds  -> animation + final composite
# env: DATA (data module, default data_ixlos), OUT (output dir, default ./out), RTV_ASSETS (bg/frame, default ./assets)
cd "$(dirname "$0")"; id=$1; n=${id:0:2}; A=${RTV_ASSETS:-$PWD/assets}; O=${OUT:-$PWD/out}
python3 anim/render_anim.py anim/s$n.js $2 anim/anim_$id.mp4 && DATA=${DATA:-data_ixlos} python3 render.py "$A" "$O" $id && echo "DONE $id"
