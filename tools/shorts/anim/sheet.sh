#!/bin/bash
# usage: sheet.sh sNN.js times...
js=$1; shift; S=${SHEET_DIR:-/tmp/rtv_sheet}; rm -rf $S; mkdir -p $S
python3 "$(dirname "$0")/render_anim.py" $js 200 $S/f "$@" && python3 -c "
import glob
from PIL import Image
fs=sorted(glob.glob('$S/f_*.jpg'), key=lambda f: float(f.split('_')[-1][:-4]))
ims=[Image.open(f).resize((240,320)) for f in fs]; n=len(ims); cols=min(n,7); rows=(n+cols-1)//cols
c=Image.new('RGB',(240*cols,320*rows))
for i,im in enumerate(ims): c.paste(im,((i%cols)*240,(i//cols)*320))
c.save('$S/sheet.jpg')"
