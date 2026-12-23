import cv2, numpy as np, subprocess, json, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
cfg=json.load(open(sys.argv[1]))
W,H,FPS=1080,1920,30
# --- fon
bg=cv2.imread(cfg['bg']); s=cfg['scale']
bg=cv2.resize(bg,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)
x0,y0=cfg['crop']; bg=bg[y0:y0+H,x0:x0+W].copy()
hsv=cv2.cvtColor(bg,cv2.COLOR_BGR2HSV); m=cv2.inRange(hsv,(40,110,70),(85,255,255))
cnts,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE); c=max(cnts,key=cv2.contourArea)
ap=cv2.approxPolyDP(c,0.02*cv2.arcLength(c,True),True).reshape(-1,2).astype(np.float32)
# tartib: TL,TR,BR,BL
ss=ap.sum(1); d=np.diff(ap,axis=1).ravel()
q=np.array([ap[ss.argmin()],ap[d.argmin()],ap[ss.argmax()],ap[d.argmax()]],np.float32)
cen=q.mean(0); q=cen+(q-cen)*cfg.get('grow',1.012)
b_,g_,r_=[bg[...,i].astype(np.int16) for i in range(3)]
spill=(g_>r_+25)&(g_>b_+25)
gray=((b_+r_)//2).clip(0,255).astype(np.uint8)
for i in range(3): bg[...,i]=np.where(spill,gray,bg[...,i])
# yuqori qismni o'qilishi uchun xiralashtirish
yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W*0.75))**2+((yy-H*0.55)/(H*0.7))**2)
vig=np.clip(1-0.55*r**2,0.35,1)*cfg.get('dark',0.5)
bg=(bg.astype(np.float32)*vig[...,None]).clip(0,255).astype(np.uint8)
# --- matn qatlamlari
def font(p,sz): return ImageFont.truetype(p,sz)
F_HOOK=font('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf',66); F_HOOK.set_variation_by_axes([700])
F_SUB=font('/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf',62)
F_SM=font('/usr/share/fonts/truetype/google-fonts/ofl/gelasio/Gelasio-Italic[wght].ttf',36); F_SM.set_variation_by_axes([500])
def wrap(dr,t,f,mw):
    out=[];cur=''
    for w in t.split():
        n=(cur+' '+w).strip()
        if dr.textlength(n,font=f)<=mw: cur=n
        else: out.append(cur);cur=w
    out.append(cur);return out
def layer(text,f,color,cy,mw=900,lh=1.22,shadow=True):
    im=Image.new('RGBA',(W,H),(0,0,0,0));dr=ImageDraw.Draw(im)
    lines=wrap(dr,text,f,mw);asc=f.size*lh;y=cy-asc*len(lines)/2
    for ln in lines:
        x=(W-dr.textlength(ln,font=f))/2;dr.text((x,y),ln,font=f,fill=color);y+=asc
    if shadow:
        a=im.split()[3];sh=Image.new('RGBA',(W,H),(0,0,0,0));sh.putalpha(a.filter(ImageFilter.GaussianBlur(9)).point(lambda v:min(255,int(v*1.6))))
        base=Image.new('RGBA',(W,H),(0,0,0,0));base.alpha_composite(sh,(0,3));base.alpha_composite(im);im=base
    return np.asarray(im)
def blend(frame,L):
    a=L[...,3:4].astype(np.float32)/255
    frame[:]=(frame*(1-a)+L[...,2::-1]*a).astype(np.uint8)
static=np.zeros((H,W,4),np.uint8)
logo=Image.open(cfg['logo']).convert('RGBA');lw=230;logo=logo.resize((lw,int(logo.height*lw/logo.width)),Image.LANCZOS)
st=Image.new('RGBA',(W,H),(0,0,0,0));st.alpha_composite(logo,((W-lw)//2,70))
if cfg.get('hook'): st.alpha_composite(Image.fromarray(layer(cfg['hook'],F_HOOK,(255,211,37,255),cfg['hook_y'])))
if cfg.get('credit'): st.alpha_composite(Image.fromarray(layer(cfg['credit'],F_SM,(255,255,255,230),cfg['credit_y'])))
static=np.asarray(st)
segs=cfg['segs'];offs=[];o=0
for a,b in segs: offs.append(o);o+=b-a
TOTAL=o
def chunks(t0,t1,txt,mx=cfg.get('chunk',22)):
    ws=[w for w in txt.replace(' – ','\u00a0– ').split(' ') if w];out=[];cur=''
    for w in ws:
        n=(cur+' '+w).strip()
        if len(n)<=mx or not cur: cur=n
        else: out.append(cur);cur=w
    out.append(cur);tot=sum(len(c) for c in out);t=t0;res=[]
    for c in out:
        d=(t1-t0)*len(c)/tot;res.append((t,t+d,c));t+=d
    return res
raw=cfg['subs'];cfg['subs']=[]
for sb in raw:
    for a,b,c in chunks(sb[0],sb[1],sb[2]): cfg['subs'].append([a,b,c]+(['y'] if len(sb)>3 else []))
subs=[]
for sb in cfg['subs']:
    t0,t1,txt=sb[0],sb[1],sb[2];col=(255,211,37,255) if len(sb)>3 else (255,255,255,255)
    for (a,b),of in zip(segs,offs):
        if a-0.3<=t0<=b: subs.append((of+max(t0,a)-a,of+min(t1,b)-a,layer(txt,F_SUB,col,cfg['sub_y']),len(sb)>3));break
# --- manba videoni tayyorlash (kesish+qo'shish, 4:3 markaz)
parts=[]
for i,(a,b) in enumerate(segs):
    p=f'part{i}.mp4';parts.append(p)
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-i',cfg['src'],'-t',str(b-a),'-vf','fps=30,crop=ih*4/3:ih,scale=960:720','-af',f'afade=t=in:d=0.04,afade=t=out:st={b-a-0.05}:d=0.05','-c:v','libx264','-preset','veryfast','-crf','16','-c:a','aac','-b:a','192k','-ar','48000','-threads','2',p],check=True)
open('parts.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','parts.txt','-c','copy','cut.mp4'],check=True)
cap=cv2.VideoCapture('cut.mp4')
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i','cut.mp4','-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-c:a','copy','-shortest','-movflags','+faststart',cfg['out']],stdin=subprocess.PIPE)
src=np.float32([[0,0],[960,0],[960,720],[0,720]])
fi=0
while True:
    ok,v=cap.read()
    if not ok: break
    t=fi/FPS
    si=max(i for i,of in enumerate(offs) if of<=t+1e-6)
    z=1.0 if si%2==0 else 1.07  # kesimni yashirish uchun navbatma-navbat yaqinlashtirish
    if z!=1.0:
        h,w=v.shape[:2];cw,ch=int(w/z),int(h/z);v=cv2.resize(v[(h-ch)//2:(h+ch)//2,(w-cw)//2:(w+cw)//2],(w,h))
    M=cv2.getPerspectiveTransform(src,q)
    warped=cv2.warpPerspective(v,M,(W,H),flags=cv2.INTER_LINEAR)
    mask=cv2.warpPerspective(np.full((720,960),255,np.uint8),M,(W,H))
    mask=cv2.GaussianBlur(mask,(3,3),0).astype(np.float32)[...,None]/255
    fr=(bg*(1-mask)+warped*mask).astype(np.uint8)
    blend(fr,static)
    for a,b,L,y in subs:
        if a<=t<b+(0.9 if (y and b>=TOTAL-0.5) else 0):
            fa=min(1,(t-a)/0.12); L2=L.copy(); L2[...,3]=(L2[...,3]*fa).astype(np.uint8); blend(fr,L2)
    enc.stdin.write(fr.tobytes()); fi+=1
enc.stdin.close();enc.wait();print('frames',fi,'total',TOTAL)
