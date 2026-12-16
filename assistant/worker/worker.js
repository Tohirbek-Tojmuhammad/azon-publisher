// Tohirbek yordamchi boti — Cloudflare Worker.
// Telegram webhook, mini ilova (vazifalar), 10:00 kunlik xulosa, GitHub orqali Claude bilan almashinuv.
import APP_HTML from "./app.html";

const TZ = "Europe/Istanbul";
let BASE = "";
const enc = new TextEncoder();

async function sha256hex(s) {
  const b = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", typeof key === "string" ? enc.encode(key) : key,
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
const hex = u => [...u].map(x => x.toString(16).padStart(2, "0")).join("");
const keys = async env => ({
  admin: await sha256hex(env.BOT_TOKEN + ":admin"),
  hook: (await sha256hex(env.BOT_TOKEN + ":hook")).slice(0, 32),
  claim: (await sha256hex(env.BOT_TOKEN + ":claim")).slice(0, 12),
});

const json = (d, s = 200) => new Response(JSON.stringify(d), {
  status: s, headers: { "content-type": "application/json; charset=utf-8" } });

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  return r.json();
}

async function getJ(env, k, d) { const v = await env.KV.get(k); return v ? JSON.parse(v) : d; }
const putJ = (env, k, v) => env.KV.put(k, JSON.stringify(v));

function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
function addDays(s, n) { const d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
const MONTHS = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];
function nice(s) { const [, m, d] = s.split("-").map(Number); return `${d}-${MONTHS[m - 1]}`; }
// ---------- Takrorlanadigan vazifalar ----------
// repeat: {type:"daily"} | {type:"interval",days:N,anchor:"YYYY-MM-DD"} | {type:"weekly",count:N}
//         ixtiyoriy labels:["rasmli post","reels"], anchor — navbat bilan almashadigan ish turi
const dayDiff = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 864e5);
function weekEnd(s) { const d = new Date(s + "T12:00:00Z"); const wd = (d.getUTCDay() + 6) % 7; return addDays(s, 6 - wd); }
function occursOn(r, s) {
  if (r.type === "interval") { const n = dayDiff(r.anchor || s, s); return n >= 0 && n % (r.days || 1) === 0; }
  return true;
}
function nextFrom(r, s) { let d = s; for (let i = 0; i < 60 && !occursOn(r, d); i++) d = addDays(d, 1); return d; }
function labelFor(t, s) {
  const r = t.repeat; if (!r || !r.labels || !r.labels.length || !s) return null;
  const step = r.type === "interval" ? (r.days || 1) : 1;
  const n = Math.floor(dayDiff(r.anchor || s, s) / step);
  return r.labels[((n % r.labels.length) + r.labels.length) % r.labels.length];
}
function repeatText(t) {
  const r = t.repeat; if (!r) return null;
  if (r.type === "daily") return "Har kuni";
  if (r.type === "interval") return `${r.days} kunda 1`;
  if (r.type === "weekly") return `Haftada ${r.count} marta (${t.weekDone || 0}/${r.count})`;
  return null;
}
// O'tib ketgan takroriy vazifalarni bugunga suradi (qarz bo'lib to'planib qolmasin)
function normalize(tasks) {
  const t = today(); let changed = false;
  for (const x of tasks) {
    const r = x.repeat; if (!r || x.status !== "pending") continue;
    if (r.type === "weekly") {
      if (!x.due || x.due < t) { x.due = weekEnd(t); x.weekDone = 0; changed = true; }
    } else if (!x.due || x.due < t) {
      x.missed = (x.missed || 0) + (x.due ? 1 : 0); x.due = nextFrom(r, t); changed = true;
    }
    const lab = labelFor(x, x.due); if (lab !== (x.todayLabel ?? null)) { x.todayLabel = lab; changed = true; }
  }
  return changed;
}
async function loadTasks(env) {
  const tasks = await getJ(env, "tasks", []);
  if (normalize(tasks)) await putJ(env, "tasks", tasks);
  return tasks;
}
// Takroriy vazifa bajarilganda: bajarilgan nusxa arxivga, asl vazifa keyingi sanaga
function completeRepeat(tasks, t) {
  const now = new Date().toISOString(), day = today(), r = t.repeat;
  const copy = { ...t, id: `${t.id}@${day}`, parent: t.id, status: "done", doneAt: now,
    title: t.todayLabel ? `${t.title} — ${t.todayLabel}` : t.title,
    prev: { due: t.due, weekDone: t.weekDone || 0 } };
  delete copy.repeat;
  tasks.push(copy);
  if (r.type === "weekly") {
    t.weekDone = (t.weekDone || 0) + 1;
    if (t.weekDone >= r.count) { t.due = addDays(weekEnd(day), 7); t.weekDone = 0; }
  } else {
    t.due = nextFrom(r, addDays(day, 1));
  }
  t.missed = 0; t.lastDoneAt = now; t.todayLabel = labelFor(t, t.due);
}

const escH = s => String(s ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

function appButton(env) {
  return { inline_keyboard: [[{ text: "📋 Vazifalarni ochish", web_app: { url: `${BASE}/app` } }]] };
}

function summary(tasks) {
  const t = today(), tm = addDays(t, 1);
  const open = tasks.filter(x => x.status === "pending");
  const over = open.filter(x => x.due && x.due < t);
  const tod = open.filter(x => x.due === t);
  const tom = open.filter(x => x.due === tm);
  const nod = open.filter(x => !x.due);
  const ready = open.filter(x => x.claudeDraft);
  if (!open.length) return "☀️ Xayrli tong! Bugun kutib turgan vazifa yo'q.";
  const line = x => `• ${escH(x.title)}${x.todayLabel ? ` — <b>${escH(x.todayLabel)}</b>` : ""}${x.repeat?.type === "weekly" ? ` <i>(bu hafta ${x.weekDone || 0}/${x.repeat.count})</i>` : ""}${x.from && !x.repeat ? ` <i>(${escH(x.from)})</i>` : ""}`;
  let s = "☀️ <b>Xayrli tong! Bugungi ishlar:</b>\n";
  if (over.length) s += `\n🔴 <b>Muddati o'tgan</b>\n${over.map(x => line(x) + ` — ${nice(x.due)}`).join("\n")}\n`;
  if (tod.length) s += `\n🟠 <b>Bugun</b>\n${tod.map(line).join("\n")}\n`;
  if (tom.length) s += `\n🗓 <b>Ertaga</b>\n${tom.map(line).join("\n")}\n`;
  const wk = open.filter(x => x.repeat?.type === "weekly" && x.due > tm && x.due <= weekEnd(t));
  if (wk.length) s += `\n🔁 <b>Shu hafta</b>\n${wk.map(line).join("\n")}\n`;
  if (nod.length) s += `\n⚪️ Muddatsiz ishlar: ${nod.length} ta\n`;
  if (ready.length) s += `\n✅ Men tayyorlab qo'yganlarim: ${ready.length} ta, ilovada ko'rib chiqing.`;
  return s.trim();
}

async function sendSummary(env) {
  const owner = await env.KV.get("owner");
  if (!owner) return;
  const tasks = await loadTasks(env);
  await tg(env, "sendMessage", { chat_id: owner, text: summary(tasks), parse_mode: "HTML", reply_markup: appButton(env) });
}

// ---------- Telegram webhook ----------
async function onUpdate(env, u) {
  const m = u.message || u.edited_message;
  if (!m || !m.chat || m.chat.type !== "private") return;
  const owner = await env.KV.get("owner");
  const chat = String(m.chat.id);
  const text = m.text || m.caption || "";

  if (text.startsWith("/start")) {
    const arg = text.split(" ")[1] || "";
    const { claim } = await keys(env);
    if (!owner && arg === claim) {
      await env.KV.put("owner", chat);
      await tg(env, "setChatMenuButton", { chat_id: Number(chat),
        menu_button: { type: "web_app", text: "Vazifalar", web_app: { url: `${BASE}/app` } } });
      await tg(env, "sendMessage", { chat_id: chat, parse_mode: "HTML", reply_markup: appButton(env),
        text: "Assalomu alaykum, Tohirbek! Bot ulandi ✅\n\nSizga aytilgan topshiriqlarni shu yerga yozing yoki forward qiling. Men ularni ro'yxatga qo'shib boraman, har kuni soat 10 da kunlik ro'yxatni yuboraman.\n\nVazifalar ro'yxati pastdagi <b>Vazifalar</b> tugmasida turadi." });
      return;
    }
    if (owner === chat) {
      await tg(env, "sendMessage", { chat_id: chat, text: "Bot ishlab turibdi. Topshiriqlarni shu yerga yuboravering.", reply_markup: appButton(env) });
    }
    return;
  }
  if (owner !== chat) return; // begonalarga javob yo'q

  if (text === "/vazifalar" || text === "/bugun") {
    const tasks = await loadTasks(env);
    await tg(env, "sendMessage", { chat_id: chat, text: summary(tasks), parse_mode: "HTML", reply_markup: appButton(env) });
    return;
  }

  const fwd = m.forward_origin || null;
  let from = null;
  if (fwd) from = fwd.sender_user ? [fwd.sender_user.first_name, fwd.sender_user.last_name].filter(Boolean).join(" ")
    : fwd.sender_user_name || (fwd.chat && fwd.chat.title) || null;
  const kind = m.voice ? "voice" : m.audio ? "audio" : m.photo ? "photo" : m.document ? "document" : m.video ? "video" : "text";
  const fileId = m.voice?.file_id || m.audio?.file_id || m.document?.file_id || m.video?.file_id ||
    (m.photo ? m.photo[m.photo.length - 1].file_id : null);
  const inbox = await getJ(env, "inbox", []);
  inbox.push({ id: `${m.chat.id}-${m.message_id}`, date: new Date(m.date * 1000).toISOString(), text, from,
    kind, file_id: fileId, duration: m.voice?.duration || null, reply_to: m.reply_to_message?.text || null });
  await putJ(env, "inbox", inbox.slice(-500));
  await tg(env, "setMessageReaction", { chat_id: chat, message_id: m.message_id, reaction: [{ type: "emoji", emoji: "✍" }] });
}

// ---------- Mini ilova API ----------
async function authApp(env, req) {
  const init = req.headers.get("x-init-data") || "";
  const p = new URLSearchParams(init);
  const hash = p.get("hash"); if (!hash) return false;
  p.delete("hash");
  const dcs = [...p.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n");
  const secret = await hmac("WebAppData", env.BOT_TOKEN);
  if (hex(await hmac(secret, dcs)) !== hash) return false;
  const user = JSON.parse(p.get("user") || "{}");
  return String(user.id) === (await env.KV.get("owner"));
}

async function onApi(env, req, url) {
  if (!(await authApp(env, req))) return json({ error: "ruxsat yo'q" }, 403);
  if (req.method === "GET" && url.pathname === "/api/tasks") return json({ tasks: (await loadTasks(env)).map(x => ({ ...x, repeatText: repeatText(x) })), today: today() });
  if (req.method === "POST" && url.pathname === "/api/task") {
    const { id, patch } = await req.json();
    const allowed = {};
    for (const k of ["status", "due", "moved", "doneAt"]) if (k in patch) allowed[k] = patch[k];
    const tasks = await getJ(env, "tasks", []);
    const t = tasks.find(x => x.id === id); if (!t) return json({ error: "topilmadi" }, 404);
    if (t.repeat && allowed.status === "done") {
      completeRepeat(tasks, t);
    } else if (t.parent && allowed.status === "pending") {
      // takroriy vazifaning bajarilgan nusxasini qaytarish: asl vazifani avvalgi holatga
      const p = tasks.find(x => x.id === t.parent);
      if (p && t.prev) { p.due = t.prev.due; p.weekDone = t.prev.weekDone; p.todayLabel = labelFor(p, p.due); }
      tasks.splice(tasks.indexOf(t), 1);
    } else {
      Object.assign(t, allowed, { updatedAt: new Date().toISOString(), updatedBy: "app" });
      if (t.repeat && allowed.due) t.todayLabel = labelFor(t, t.due);
    }
    normalize(tasks);
    await putJ(env, "tasks", tasks);
    return json({ ok: true, tasks: tasks.map(x => ({ ...x, repeatText: repeatText(x) })) });
  }
  return json({ error: "noma'lum" }, 404);
}

// ---------- Claude (GitHub Actions) uchun admin API ----------
async function onAdmin(env, req, url) {
  const { admin } = await keys(env);
  if (req.headers.get("x-admin") !== admin) return json({ error: "ruxsat yo'q" }, 403);
  if (url.pathname === "/admin/export") {
    return json({ owner: await env.KV.get("owner"), tasks: await loadTasks(env), inbox: await getJ(env, "inbox", []), today: today() });
  }
  if (url.pathname === "/admin/file") {
    const r = await tg(env, "getFile", { file_id: url.searchParams.get("id") });
    if (!r.ok) return json(r, 400);
    return fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${r.result.file_path}`);
  }
  if (url.pathname === "/admin/apply" && req.method === "POST") {
    const op = await req.json();
    const tasks = await getJ(env, "tasks", []);
    const now = new Date().toISOString();
    for (const u of op.upsert || []) {
      const t = tasks.find(x => x.id === u.id);
      if (t) Object.assign(t, u, { updatedAt: now });
      else tasks.push({ status: "pending", createdAt: now, ...u });
    }
    const rm = new Set(op.remove || []);
    const kept = tasks.filter(x => !rm.has(x.id));
    normalize(kept);
    await putJ(env, "tasks", kept);
    if (op.inbox_done?.length) {
      const done = new Set(op.inbox_done);
      await putJ(env, "inbox", (await getJ(env, "inbox", [])).filter(x => !done.has(x.id)));
    }
    const owner = await env.KV.get("owner");
    const sent = [];
    for (const s of op.send || []) {
      if (!owner) break;
      const r = await tg(env, "sendMessage", { chat_id: owner, text: s.text, parse_mode: "HTML",
        ...(s.app_button ? { reply_markup: appButton(env) } : {}) });
      sent.push(r.ok);
    }
    if (op.summary_now) await sendSummary(env);
    return json({ ok: true, tasks: kept.length, sent });
  }
  if (url.pathname === "/admin/setup" && req.method === "POST") {
    const { hook } = await keys(env);
    await env.KV.put("base", BASE);
    const a = await tg(env, "setWebhook", { url: `${BASE}/tg`, secret_token: hook,
      allowed_updates: ["message", "edited_message"], drop_pending_updates: false });
    await tg(env, "setMyCommands", { commands: [{ command: "bugun", description: "Bugungi vazifalar" }] });
    await tg(env, "setChatMenuButton", { menu_button: { type: "web_app", text: "Vazifalar", web_app: { url: `${BASE}/app` } } });
    const me = await tg(env, "getMe", {});
    return json({ webhook: a, bot: me.result?.username, owner: await env.KV.get("owner") });
  }
  return json({ error: "noma'lum" }, 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    BASE = url.origin;
    if (url.pathname === "/tg" && req.method === "POST") {
      const { hook } = await keys(env);
      if (req.headers.get("x-telegram-bot-api-secret-token") !== hook) return new Response("no", { status: 403 });
      try { await onUpdate(env, await req.json()); } catch (e) { console.log("update xato", e.stack); }
      return new Response("ok");
    }
    if (url.pathname === "/app") return new Response(APP_HTML, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (url.pathname.startsWith("/api/")) return onApi(env, req, url);
    if (url.pathname.startsWith("/admin/")) return onAdmin(env, req, url);
    return new Response("ok");
  },
  async scheduled(event, env, ctx) {
    BASE = (await env.KV.get("base")) || "";
    ctx.waitUntil(sendSummary(env));
  },
};
