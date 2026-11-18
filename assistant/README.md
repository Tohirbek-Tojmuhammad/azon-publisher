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
