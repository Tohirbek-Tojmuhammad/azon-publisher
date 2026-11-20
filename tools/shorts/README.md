# Registon TV shorts toolkit

Uzun ko'rsatuvdan tasdiqlangan uslubdagi shortlar yasaydi: 1080x1920, teal fon, yirtiq qog'oz ramka, Registon logotipi, 1.25x tezlik, ~80% animatsiya + ~20% spiker, karaoke subtitr (yangi o'zbek alifbosi).

## Fayllar
- `render.py` — yakuniy kompozit: segmentlarni kesib, spiker kadri + animatsiya + ramka + sarlavha + ASS subtitrni yig'adi.
  `python3 render.py <assets_dir> <out_dir> [id ...]`  (data moduli `DATA` env bilan tanlanadi)
- `data_ixlos.py` — Ixlos, 40 Hadis, Izohlar ko'rsatuvlari uchun shortlar ro'yxati (09–22): manba vaqtlari, crop (`cx`), subtitr qatorlari, sarlavha. `mk()` kerakli segmentlarni o'zi kesadi.
- `shorts_data.py` — Erkan Avcı ko'rsatuvi shortlari (01–08).
- `anim/lib.js` — SVG animatsiya kutubxonasi (person, registan, horse, label, card, meter, stamp va h.k.).
- `anim/sNN.js` — har bir shortning sahnalari: `SPEAKER` (spiker oraliqlari, chiqish soniyalarida) va `SCENES`.
- `anim/render_anim.py` — sahna faylini Playwright orqali 960x1280 mp4 ga aylantiradi: `render_anim.py sNN.js <davomiylik> out.mp4`.
- `anim/sheet.sh` — tekshirish uchun kadrlar varag'i: `anim/sheet.sh anim/sNN.js 5 12 30` → `$SHEET_DIR/sheet.jpg`.
- `make_overlay.py` — `bg.png` va `frame.png` ni qayta yasaydi (`assets/` da tayyori bor).
- `make_title.py` — boshlang'ich sarlavha yorlig'i.
- `cover.py` — reels muqovasi: `python3 cover.py <out_dir> <id>=<anim_soniya> ...`
- `runx.sh` — bitta shortni to'liq render qilish: `./runx.sh 09_osmonda_qolgan_ayol 121.2` (env: `DATA`, `OUT`, `RTV_ASSETS`).
- `probe.sh`, `cropchk.sh`, `env.py` — manba klipni tahlil qilish: pauzalar, kadr almashishlari, crop tekshiruvi, 50 ms ovoz energiyasi (kesish nuqtasini aniq topish uchun).

## Env o'zgaruvchilar
- `RAW` — qurilmadan olingan xom kliplar papkasi (`r_*.mp4`)
- `SEG` — kesilgan segmentlar keshi (default `/tmp/rtv_seg`)
- `SEGDIR` — `shorts_data.py` (01–08) segmentlari papkasi
- `OUT`, `RTV_ASSETS`, `SHEET_DIR`

## Talablar
ffmpeg, Python 3 (Pillow, numpy, playwright + chromium), Inter shriftlari (`/usr/share/fonts/opentype/inter/`).

## Qoidalar (tasdiqlangan)
- Har short to'liq gap bilan, qiziq joydan boshlanadi; oldingi gapdan qolgan so'z bo'lmasin; oxiri gap tugagan joyda.
- Kesish nuqtalarini `env.py` bilan pauzaga to'g'rilash.
- Spiker faqat gapirayotgan odamning yakka kadrida; split-ekran va "Obuna/Like" yozuvlari animatsiya bilan yopiladi.
- Payg'ambarlar tasvirlanmaydi (faqat yozuv yoki nur).
- Avval bitta short yuboriladi, fikrdan keyin qolganlari.
