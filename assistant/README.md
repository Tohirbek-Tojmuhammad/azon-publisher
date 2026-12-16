# Yordamchi bot (vazifalar)

Tohirbekning shaxsiy Telegram yordamchisi: topshiriqlarni qabul qiladi, mini ilovada vazifalar ro'yxatini ko'rsatadi, har kuni 10:00 (Istanbul) da kunlik ro'yxat yuboradi.

- `worker/` — Cloudflare Worker (webhook, mini ilova, KV ombor, cron)
- `deploy.py` — Worker'ni joylaydi, webhook va menyu tugmasini sozlaydi → `state/deploy.json`
- `sync.py` — `ops/*.json` dagi Claude buyruqlarini botga yuboradi, bot holatini `state/` ga yozadi
- GitHub secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `ASSIST_BOT_TOKEN`

## ops fayli formati
```json
{"upsert":[{"id":"t-...","title":"...","due":"2026-11-20","from":"...","project":"...","note":"...","claudeCan":false,"claudeDraft":null,"status":"pending"}],
 "remove":["t-..."], "inbox_done":["<chat>-<msg>"],
 "send":[{"text":"HTML matn","app_button":true}], "summary_now":false}
```

## Takrorlanadigan vazifalar (`repeat`)
Doimiy ishlar uchun vazifaga `repeat` qo'shiladi; bajarildi bosilganda nusxasi arxivga tushadi, asl vazifa keyingi sanaga o'tadi. O'tkazib yuborilgan kunlar to'planib qolmaydi, vazifa bugunga suriladi (`missed` hisoblanadi).
- `{"type":"daily"}` — har kuni
- `{"type":"interval","days":2,"anchor":"2026-12-16"}` — 2 kunda 1 (anchor kunidan boshlab)
- `{"type":"weekly","count":2}` — haftada 2 marta (muddat: yakshanba, `weekDone` hisoblagich)
- `"labels":["rasmli post","reels"], "anchor":"2026-12-16"` — navbat bilan almashadigan ish turi (`todayLabel`)
Takroriy vazifani qayta qo'shma: mavjud `repeat` li vazifa bo'lsa, faqat uni yangila.
