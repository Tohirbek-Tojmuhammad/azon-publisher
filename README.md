# Azon Publisher

Navbatdagi (`queue.json`) postlarni belgilangan vaqtda Instagram'ga (keyin Telegram va YouTube Shorts'ga) joylaydi.

- `run.py` — vaqti kelgan postlarni joylaydi (GitHub Actions har 30 daqiqada ishga tushiradi)
- `instagram.py` — Instagram Content Publishing API (Reels, Story, rasm, karusel)
- `compress.py` — Telegram uchun videoni 25 MB dan kichik qilib siqadi
- `accounts.json` — sahifalar ro'yxati; tokenlar GitHub Secrets'da
- `media/` — joylanadigan videolar; joylangach avtomatik o'chiriladi
