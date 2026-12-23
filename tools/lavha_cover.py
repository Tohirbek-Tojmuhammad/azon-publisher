import sys,json
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
W,H=1080,1920
NAVY=(28,56,96);YEL=(255,211,37)
def make(src,cx,name,title,out,zoom=1.0,cy=None):
    im=Image.open(src).convert('RGB');w,h=im.size
    ch=int(h/zoom);cw=int(ch*9/16);cy=cy or h//2
    x0=max(0,min(w-cw,int(cx-cw/2)));y0=max(0,min(h-ch,int(cy-ch/2)))
    im=im.crop((x0,y0,x0+cw,y0+ch)).resize((W,H),Image.LANCZOS)
    a=np.asarray(im).astype(np.float32)
    y=np.linspace(0,1,H)[:,None]
    g=np.clip((y-0.52)/0.26,0,1)**1.3*0.93            # pastdan navy gradient
    t=np.clip((0.16-y)/0.16,0,1)*0.55                 # tepada logo uchun yengil soya
    a=a*(1-g[...,None])+np.array(NAVY)*g[...,None]
    a=a*(1-t[...,None])
    im=Image.fromarray(a.clip(0,255).astype(np.uint8)).convert('RGBA')
    logo=Image.open('logo_w.png');lw=260;logo=logo.resize((lw,int(logo.height*lw/logo.width)),Image.LANCZOS)
    im.alpha_composite(logo,((W-lw)//2,80))
    f1=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf',52);f1.set_variation_by_axes([500])
    f2=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf',96);f2.set_variation_by_axes([700])
    L=Image.new('RGBA',(W,H));d=ImageDraw.Draw(L)
    def wrap(t,f,mw):
        out=[];cur=''
        for wd in t.split(' '):
            n=(cur+' '+wd).strip()
            if d.textlength(n,font=f)<=mw or not cur: cur=n
            else: out.append(cur);cur=wd
        return out+[cur]
    lines=wrap(title,f2,940);y=1420-len(lines)*112//2   # sarlavha gridda kesilmasligi uchun markazroqda
    d.text((70,y-80),name,font=f1,fill=(255,255,255,255))
    for ln in lines: d.text((70,y),ln,font=f2,fill=YEL+(255,));y+=112
    sh=Image.new('RGBA',(W,H),(0,0,0,0));sh.putalpha(L.split()[3].filter(ImageFilter.GaussianBlur(10)).point(lambda v:int(v*0.6)))
    im.alpha_composite(sh,(0,4));im.alpha_composite(L)
    im.convert('RGB').save(out,quality=93)
U='/mnt/user-data/uploads/'
make(U+'463a5705-image.png',1250,'Shayx G‘asson Horun','Yo mehrob, yo kitob','cov_kallas.jpg')
make(U+'60220877-image.jpg',1180,'Shayx Suhayb Saqqor','Ilm qulni podshohlar taxtiga ko‘taradi','cov_abuloliya.jpg')
make(U+'16feb425-image.jpg',1280,'Shayx Suhayb Saqqor','Xalifadan ham sharafli inson','cov_horun.jpg')
ims=[Image.open(f).resize((360,640)) for f in ['cov_kallas.jpg','cov_abuloliya.jpg','cov_horun.jpg']]
c=Image.new('RGB',(1080,640));[c.paste(x,(i*360,0)) for i,x in enumerate(ims)];c.save('cov_sheet.jpg')
