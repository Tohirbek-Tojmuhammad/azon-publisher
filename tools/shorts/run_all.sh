#!/bin/bash
set -e
cd "$(dirname "$0")"
S=${RTV_ASSETS:-$PWD/assets}
python3 make_overlay.py $S
for id in 02_ota_yurt_ona_yurt 03_ozingizni_past_olmang 04_islom_majburan_kirmagan 05_ozbek_nomi_qayerdan 06_yevropa_zulmatda_buxoro_ilmda 07_meni_titratgan_duo 08_nega_bolalarim_toshkentda; do
  n=${id:0:2}
  tot=$(python3 -c "
from shorts_data import SHORTS
sh=[s for s in SHORTS if s['id']=='$id'][0]; print(sum(b-a for a,b in sh['seg_times'])/1.25+0.2)")
  python3 anim/render_anim.py anim/s$n.js $tot anim/anim_$id.mp4
  python3 render.py $S ${OUT:-$PWD/out} $id
done
echo ALLDONE
