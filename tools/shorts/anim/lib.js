// Tiny SVG animation kit for RegistonTV shorts. Canvas 960x1280.
const W = 960, H = 1280;
const C = {
  sky1: '#F1E4C3', sky2: '#D8C08F', ground: '#33505A', ground2: '#28414A', road: '#E2CFA4',
  teal: '#0E6A7F', tealD: '#0A4B5A', gold: '#DCAC62', goldD: '#B8873E', ink: '#22303A',
  skin: '#D9A882', cream: '#F4EAD2', red: '#B34A3C', redD: '#8E3328', blue: '#2C8BA3', sand: '#C9A46A', sandD: '#A9864F',
};
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, d) => clamp((t - a) / d);
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
const easeIO = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const back = x => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const g = (inner, tf = '', op = 1) => `<g transform="${tf}" opacity="${op}">${inner}</g>`;
// pop-in at time a (scale with overshoot + fade)
function pop(t, a, inner, x, y, s = 1, d = .45) {
  const p = prog(t, a, d); if (p <= 0) return '';
  const k = back(p) * s;
  return `<g transform="translate(${x},${y}) scale(${k})" opacity="${clamp(p * 2)}">${inner}</g>`;
}
function fadeIn(t, a, inner, d = .4) { const p = prog(t, a, d); return p <= 0 ? '' : `<g opacity="${ease(p)}">${inner}</g>`; }
function txt(s, x, y, size = 48, fill = C.ink, weight = 900, anchor = 'middle', fam = 'Inter Display') {
  return `<text x="${x}" y="${y}" font-family="${fam}" font-weight="${weight}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" letter-spacing="1">${s}</text>`;
}
// ---------- backdrop ----------
function sky(top = C.sky1, bot = C.sky2, horizon = 820) {
  return `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sk)"/>`;
}
function ground(y = 860, col = C.ground) {
  return `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${col}"/><rect x="0" y="${y}" width="${W}" height="10" fill="${C.ground2}" opacity=".6"/>`;
}
function sun(x, y, r = 60, col = '#FFF3D6', op = .9) {
  return `<circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${col}" opacity="${op * .25}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${op}"/>`;
}
function darkBg(col1 = '#2B3A40', col2 = '#152227') {
  return `<defs><radialGradient id="db" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="${col1}"/><stop offset="1" stop-color="${col2}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#db)"/>`;
}
// ---------- person ----------
// x,y = feet position. o: {s, face:1|-1, coat, shirt, cap, walk(phase), arm: 'down'|'up'|'wave'|'open'|'head', woman, t}
function person(x, y, o = {}) {
  const s = (o.s || 1) * 1.28, f = o.face || 1;
  const coat = o.coat || C.teal, shirt = o.shirt || C.gold, pants = o.pants || C.ink;
  const ph = o.walk === undefined ? null : o.walk;
  const sw = ph === null ? 0 : Math.sin(ph) * 22;
  const bob = ph === null ? 0 : Math.abs(Math.sin(ph)) * -4;
  let legs = `
    <g transform="translate(-14,-170) rotate(${sw})"><rect x="-11" y="0" width="22" height="170" rx="9" fill="${pants}"/><rect x="-13" y="160" width="40" height="14" rx="7" fill="#151c21"/></g>
    <g transform="translate(14,-170) rotate(${-sw})"><rect x="-11" y="0" width="22" height="170" rx="9" fill="${pants}"/><rect x="-13" y="160" width="40" height="14" rx="7" fill="#151c21"/></g>`;
  let body;
  if (o.woman) {
    legs = `<rect x="-26" y="-60" width="18" height="60" rx="8" fill="${pants}"/><rect x="8" y="-60" width="18" height="60" rx="8" fill="${pants}"/>`;
    body = `<path d="M-38,-330 Q0,-350 38,-330 L70,-40 Q0,-20 -70,-40 Z" fill="${coat}"/>
      <path d="M-34,-250 L34,-250 L44,-200 L-44,-200 Z" fill="${shirt}" opacity=".85"/>
      <path d="M-60,-120 L60,-120 L66,-90 L-66,-90 Z" fill="${shirt}" opacity=".7"/>`;
  } else if (o.robe) {
    legs = `<rect x="-26" y="-50" width="20" height="50" rx="8" fill="${pants}"/><rect x="6" y="-50" width="20" height="50" rx="8" fill="${pants}"/>`;
    body = `<path d="M-42,-340 Q0,-355 42,-340 L62,-45 Q0,-30 -62,-45 Z" fill="${coat}"/>
      <path d="M-6,-340 L6,-340 L14,-45 L-14,-45Z" fill="${shirt}" opacity=".9"/><rect x="-46" y="-215" width="92" height="14" rx="6" fill="${shirt}" opacity=".8"/>`;
  } else {
    body = `<rect x="-40" y="-345" width="80" height="185" rx="26" fill="${coat}"/>
      <rect x="-14" y="-340" width="28" height="160" rx="10" fill="${shirt}"/>
      <rect x="-42" y="-205" width="84" height="16" rx="6" fill="${shirt}" opacity=".9"/>`;
  }
  const armRot = { down: [8, -8], up: [-160, 8], wave: [-150 + Math.sin((o.t || 0) * 9) * 18, -8], open: [-55, 55], head: [-150, -8], point: [-80, -8], hold: [-40, 40], pray: [-48, -48], hang: [-162, -162], bow: [20, -20] }[o.arm || 'down'];
  const arm = (side, r) => `<g transform="translate(${side * 36},-330) rotate(${side * r})"><rect x="-12" y="0" width="24" height="135" rx="11" fill="${coat}" stroke="${C.tealD}" stroke-width="2"/><circle cx="0" cy="138" r="13" fill="${C.skin}"/></g>`;
  const head = `<rect x="-11" y="-372" width="22" height="30" fill="${C.skin}"/>
    <ellipse cx="0" cy="-405" rx="37" ry="42" fill="${C.skin}"/>
    <path d="M-37,-410 Q-36,-448 0,-450 Q30,-450 37,-425 L37,-412 Q8,-428 -8,-400 L-30,-392 Z" fill="${o.woman ? '#3a2a22' : '#2a221d'}"/>
    ${o.woman ? `<path d="M-46,-405 Q-48,-462 0,-466 Q48,-462 46,-405 L52,-330 L28,-335 L30,-405 Q0,-440 -30,-405 L-28,-335 L-52,-330 Z" fill="${o.scarf || C.red}"/>`
      : o.turban ? `<ellipse cx="0" cy="-450" rx="50" ry="30" fill="${o.turban === true ? '#F3EEE2' : o.turban}"/><path d="M-46,-455 Q0,-430 46,-455" stroke="#d8cfbb" stroke-width="5" fill="none"/>`
      : (o.cap === false ? '' : `<path d="M-38,-432 L-33,-466 Q0,-474 33,-466 L38,-432 Z" fill="${o.capc || '#1E2A30'}"/><path d="M-30,-444 l8,-8 l8,8 l-8,8z M-4,-446 l8,-8 l8,8 l-8,8z M22,-444 l8,-8 l8,8 l-8,8z" fill="#EDE3CC" opacity=".85"/>`)}
    ${o.beard ? `<path d="M-30,-395 Q-34,-330 6,-318 Q40,-330 36,-395 Q20,-372 0,-372 Q-14,-372 -30,-395Z" fill="${o.beard === true ? '#EDEDE6' : o.beard}"/>` : ''}`;
  return `<g transform="translate(${x},${y + bob}) scale(${f * s},${s})">${legs}${arm(-1, armRot[0])}${body}${head}${arm(1, armRot[1])}</g>`;
}
// ---------- props ----------
function qmark(x, y, s = 1, col = C.cream) { return `<g transform="translate(${x},${y}) scale(${s})"><text x="0" y="0" font-family="Inter Display" font-weight="900" font-size="120" fill="${col}" text-anchor="middle" style="filter:drop-shadow(0 0 12px rgba(255,240,200,.9))">?</text></g>`; }
function waves(x, y, t, col = C.cream, dir = -1, n = 3) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = ((t * 0.9 + i / n) % 1);
    const r = 40 + ph * 160;
    s += `<path d="M${x + dir * r * .2},${y - r} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * .2},${y + r}" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round" opacity="${(1 - ph) * .9}"/>`;
  }
  return s;
}
function dome(x, y, w, col = C.blue) { return `<path d="M${x - w / 2},${y} Q${x - w / 2},${y - w * .9} ${x},${y - w * 1.05} Q${x + w / 2},${y - w * .9} ${x + w / 2},${y} Z" fill="${col}"/><rect x="${x - 3}" y="${y - w * 1.25}" width="6" height="${w * .25}" fill="${C.goldD}"/>`; }
function pishtaq(x, y, w, h, col = C.sand) {
  const aw = w * .5, ah = h * .62;
  return `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${col}"/>
   <path d="M${x - aw / 2},${y} L${x - aw / 2},${y - ah + aw / 2} Q${x},${y - ah - aw * .25} ${x + aw / 2},${y - ah + aw / 2} L${x + aw / 2},${y} Z" fill="${C.tealD}"/>
   <rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h * .08}" fill="${C.blue}"/>
   <path d="M${x - aw / 2 - 12},${y} L${x - aw / 2 - 12},${y - ah + aw / 2} Q${x},${y - ah - aw * .25 - 24} ${x + aw / 2 + 12},${y - ah + aw / 2} L${x + aw / 2 + 12},${y}" stroke="${C.blue}" stroke-width="8" fill="none"/>`;
}
function minaret(x, y, h, w = 26, col = C.sandD) { return `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x - w / 2 - 5}" y="${y - h}" width="${w + 10}" height="14" fill="${C.blue}"/><path d="M${x - w / 2},${y - h} L${x},${y - h - 30} L${x + w / 2},${y - h}Z" fill="${C.blue}"/>`; }
function registan(x, y, s = 1, col = C.sand) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    ${minaret(-330, 0, 330)}${minaret(-130, 0, 300)}${minaret(130, 0, 300)}${minaret(330, 0, 330)}
    ${dome(-230, -230, 110)}${dome(230, -230, 110)}${dome(0, -330, 150)}
    ${pishtaq(-230, 0, 190, 230, col)}${pishtaq(230, 0, 190, 230, col)}${pishtaq(0, 0, 230, 330, col)}
  </g>`;
}
function mosqueSil(x, y, s = 1, col = '#6E6A5C') {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}">
   <rect x="-160" y="-90" width="320" height="90"/><path d="M-110,-90 Q-110,-200 0,-210 Q110,-200 110,-90Z"/>
   <path d="M-160,-90 Q-160,-140 -110,-145 L-110,-90Z"/><path d="M160,-90 Q160,-140 110,-145 L110,-90Z"/>
   <rect x="-215" y="-300" width="18" height="300"/><path d="M-215,-300 L-206,-345 L-197,-300Z"/>
   <rect x="197" y="-300" width="18" height="300"/><path d="M197,-300 L206,-345 L215,-300Z"/></g>`;
}
function heart(x, y, s = 1, col = C.red) { return `<path transform="translate(${x},${y}) scale(${s})" d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30Z" fill="${col}"/>`; }
function rings(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${C.gold}" stroke-width="12"><circle cx="-25" cy="0" r="40"/><circle cx="25" cy="0" r="40"/><path d="M-25,-48 l10,-14 l10,14z" fill="${C.cream}" stroke="none"/></g>`; }
function calendar(x, y, num, label = 'YIL', s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-120" width="220" height="230" rx="18" fill="${C.cream}"/><rect x="-110" y="-120" width="220" height="60" rx="18" fill="${C.red}"/><rect x="-110" y="-80" width="220" height="20" fill="${C.red}"/>
  <circle cx="-55" cy="-125" r="10" fill="${C.ink}"/><circle cx="55" cy="-125" r="10" fill="${C.ink}"/>
  ${txt(num, 0, 40, String(num).length > 5 ? 46 : String(num).length > 3 ? 72 : String(num).length > 2 ? 90 : 110, C.ink)}${txt(label, 0, 92, 36, C.goldD, 800)}</g>`;
}
function plane(x, y, s = 1, rot = 0, col = C.cream) { return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" fill="${col}"><path d="M-80,0 Q-80,-12 -60,-12 L60,-12 Q90,-8 95,0 Q90,8 60,12 L-60,12 Q-80,12 -80,0Z"/><path d="M-10,-10 L-40,-70 L-20,-70 L30,-10Z"/><path d="M-10,10 L-40,70 L-20,70 L30,10Z"/><path d="M-70,-8 L-85,-40 L-70,-40 L-55,-8Z"/></g>`; }
function suitcase(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-55" y="-80" width="110" height="80" rx="12" fill="${C.red}"/><rect x="-20" y="-98" width="40" height="22" rx="8" fill="none" stroke="${C.ink}" stroke-width="8"/><rect x="-55" y="-50" width="110" height="10" fill="${C.redD}"/></g>`; }
function teapot(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-45" rx="60" ry="48" fill="${C.blue}"/><path d="M55,-55 Q95,-75 100,-95 L88,-98 Q80,-75 50,-70Z" fill="${C.blue}"/><path d="M-55,-70 Q-95,-60 -60,-20" stroke="${C.blue}" stroke-width="12" fill="none"/><rect x="-20" y="-102" width="40" height="14" rx="6" fill="${C.tealD}"/><circle cx="0" cy="-108" r="8" fill="${C.gold}"/><path d="M-50,-45 Q0,-25 50,-45" stroke="${C.cream}" stroke-width="5" fill="none"/></g>`; }
function bread(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><circle r="60" fill="#C7843F"/><circle r="34" fill="#E2B070"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${Math.cos(i) * 18}" cy="${Math.sin(i * 2) * 18}" r="3" fill="#8a5a2a"/>`).join('')}</g>`; }
function plovDish(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="10" rx="120" ry="34" fill="${C.cream}"/><ellipse cx="0" cy="10" rx="120" ry="34" fill="none" stroke="${C.blue}" stroke-width="8"/><path d="M-90,5 Q0,-80 90,5Z" fill="#E7B65C"/><path d="M-60,-5 Q0,-55 60,-5" stroke="#C9792F" stroke-width="10" fill="none"/><circle cx="-20" cy="-30" r="8" fill="#5a3a1c"/><circle cx="25" cy="-22" r="8" fill="#5a3a1c"/></g>`; }
function plate(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="130" ry="40" fill="${C.cream}"/><ellipse cx="0" cy="0" rx="85" ry="24" fill="none" stroke="#cbb88f" stroke-width="5"/><rect x="150" y="-60" width="10" height="90" rx="4" fill="#9aa3a6"/><rect x="-170" y="-60" width="10" height="90" rx="4" fill="#9aa3a6"/></g>`; }
function fruit(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="12" rx="80" ry="24" fill="${C.cream}"/><circle cx="-35" cy="-10" r="26" fill="${C.red}"/><circle cx="10" cy="-18" r="28" fill="#D88A2A"/><circle cx="45" cy="-6" r="22" fill="#7FA046"/><circle cx="-5" cy="-48" r="22" fill="#9D3B6A"/></g>`; }
function cup(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-35,-40 L35,-40 L25,0 L-25,0Z" fill="${C.cream}"/><path d="M-35,-34 L35,-34" stroke="${C.blue}" stroke-width="8"/></g>`; }
function garland(y, t, n = 12) { let s = `<path d="M0,${y} Q480,${y + 70} 960,${y}" stroke="${C.ink}" stroke-width="3" fill="none"/>`; const cols = [C.red, C.gold, C.blue, C.cream]; for (let i = 0; i < n; i++) { const x = (i + .5) * 960 / n, yy = y + Math.sin(Math.PI * (i + .5) / n) * 35 * 2 * .5 + 8; s += `<path d="M${x - 22},${yy} L${x + 22},${yy} L${x},${yy + 44 + Math.sin(t * 3 + i) * 3}Z" fill="${cols[i % 4]}"/>`; } return s; }
function check(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><circle r="60" fill="${C.cream}" opacity=".95"/><path d="M-28,2 L-6,24 L32,-22" stroke="${C.teal}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
function label(s, x, y, size = 44, bg = C.cream, fg = C.teal) { const w = s.length * size * .62 + 60; return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-size * .95}" width="${w}" height="${size * 1.45}" rx="10" fill="${bg}"/>${txt(s, 0, size * .2, size, fg)}</g>`; }
function vignette() { return `<defs><radialGradient id="vg" cx=".5" cy=".45" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b1316" stop-opacity=".55"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#vg)"/>`; }

// ---------- more props ----------
function horse(x, y, s = 1, ph = 0, col = '#6B4A33', rider = null, fl = -1) {
  const a = Math.sin(ph) * 25, b = Math.sin(ph + Math.PI) * 25, bob = Math.abs(Math.sin(ph)) * -6;
  const leg = (lx, r) => `<g transform="translate(${lx},-150) rotate(${r})"><rect x="-9" y="0" width="18" height="150" rx="8" fill="${col}"/><rect x="-10" y="140" width="22" height="14" rx="4" fill="#2a1d14"/></g>`;
  return `<g transform="translate(${x},${y + bob}) scale(${s * fl},${s})">${leg(-95, a)}${leg(-70, b)}${leg(85, b)}${leg(110, a)}
   <ellipse cx="5" cy="-185" rx="140" ry="55" fill="${col}"/><path d="M110,-205 L170,-310 Q195,-330 215,-300 L230,-270 Q225,-255 205,-262 L170,-250 L150,-180Z" fill="${col}"/>
   <path d="M120,-225 L165,-315 L150,-315 L108,-240Z" fill="#2a1d14"/><path d="M-130,-200 Q-190,-170 -175,-90 Q-160,-150 -125,-170Z" fill="#2a1d14"/>
   ${rider ? `<g transform="translate(0,-150) scale(-1,1)">${rider}</g>` : ''}</g>`;
}
function book(x, y, s = 1, col = C.red, open = false) {
  return open ? `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-10 Q-60,-40 -120,-25 L-120,55 Q-60,40 0,70Z" fill="${C.cream}"/><path d="M0,-10 Q60,-40 120,-25 L120,55 Q60,40 0,70Z" fill="#E8DCC0"/><path d="M0,-10 L0,70" stroke="${C.goldD}" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<path d="M-100,${-5 + i * 15} Q-55,${-20 + i * 15} -15,${0 + i * 15}" stroke="#b9a983" stroke-width="4" fill="none"/><path d="M15,${0 + i * 15} Q55,${-20 + i * 15} 100,${-5 + i * 15}" stroke="#b9a983" stroke-width="4" fill="none"/>`).join('')}</g>`
    : `<g transform="translate(${x},${y}) scale(${s})"><rect x="-55" y="-75" width="110" height="150" rx="8" fill="${col}"/><rect x="-55" y="-75" width="16" height="150" fill="#000" opacity=".2"/><rect x="-25" y="-40" width="60" height="10" fill="${C.gold}"/><rect x="-25" y="-20" width="45" height="8" fill="${C.gold}" opacity=".7"/></g>`;
}
function crescent(x, y, s = 1, col = C.gold) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M20,-60 A62,62 0 1 0 20,60 A48,48 0 1 1 20,-60Z" fill="${col}"/><path d="M45,-14 l7,14 l15,2 l-11,10 l3,15 l-14,-7 l-14,7 l3,-15 l-11,-10 l15,-2z" fill="${col}"/></g>`; }
function crossSym(x, y, s = 1, col = C.cream) { return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><rect x="-10" y="-60" width="20" height="120"/><rect x="-40" y="-30" width="80" height="20"/></g>`; }
function church(x, y, s = 1, col = '#9C8F78') { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-180" width="240" height="180" fill="${col}"/><path d="M-130,-180 L0,-260 L130,-180Z" fill="#7d725f"/><rect x="-30" y="-380" width="60" height="160" fill="${col}"/><path d="M-40,-380 L0,-430 L40,-380Z" fill="#7d725f"/>${crossSym(0, -470, .7, '#5d5446')}<path d="M-30,0 L-30,-80 Q0,-115 30,-80 L30,0Z" fill="#4c4438"/></g>`; }
function bigX(x, y, s = 1, col = '#C0392B') { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${col}" stroke-width="22" stroke-linecap="round"><path d="M-60,-60 L60,60 M60,-60 L-60,60"/></g>`; }
function stamp(x, y, word, t, a, rot = -12) { const p = prog(t, a, .3); if (p <= 0) return ''; const k = lerp(2.2, 1, ease(p)); const w = word.length * 42 + 60; return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})" opacity="${p}"><rect x="${-w / 2}" y="-55" width="${w}" height="100" rx="12" fill="none" stroke="#C0392B" stroke-width="10"/>${txt(word, 0, 18, 64, '#C0392B')}</g>`; }
function bubble(x, y, s, w = 0, size = 40, bg = C.cream, fg = C.ink, tail = -1) { w = w || s.length * size * .6 + 70; const h = size * 1.9; return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${bg}"/><path d="M${tail * w * .2},${h / 2 - 4} L${tail * w * .2 + tail * 10},${h / 2 + 34} L${tail * w * .2 + tail * 44},${h / 2 - 4}Z" fill="${bg}"/>${txt(s, 0, size * .36, size, fg, 800)}</g>`; }
function sword(x, y, s = 1, rot = 0) { return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-8,-160 L0,-185 L8,-160 L8,20 L-8,20Z" fill="#D9DEE0"/><rect x="-40" y="20" width="80" height="14" rx="5" fill="${C.goldD}"/><rect x="-8" y="34" width="16" height="50" fill="#5b3a22"/></g>`; }
function bus(x, y, s = 1, col = C.blue) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-170" width="400" height="150" rx="24" fill="${col}"/>${[0, 1, 2, 3].map(i => `<rect x="${-170 + i * 85}" y="-150" width="70" height="60" rx="8" fill="#DDEEF0"/>`).join('')}<rect x="-200" y="-70" width="400" height="12" fill="${C.cream}"/><circle cx="-120" cy="-15" r="32" fill="#1c2226"/><circle cx="120" cy="-15" r="32" fill="#1c2226"/><circle cx="-120" cy="-15" r="12" fill="#999"/><circle cx="120" cy="-15" r="12" fill="#999"/></g>`; }
function car(x, y, s = 1, col = C.red, flip = 1) { return `<g transform="translate(${x},${y}) scale(${s * flip},${s})"><path d="M-150,-40 L-150,-80 Q-140,-95 -100,-100 L-60,-150 L60,-150 L110,-100 Q150,-95 150,-70 L150,-40Z" fill="${col}"/><path d="M-50,-140 L-10,-140 L-10,-102 L-82,-102Z M5,-140 L52,-140 L90,-102 L5,-102Z" fill="#DDEEF0"/><circle cx="-90" cy="-35" r="28" fill="#1c2226"/><circle cx="90" cy="-35" r="28" fill="#1c2226"/></g>`; }
function school(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-230" y="-260" width="460" height="260" fill="#E0C28E"/><path d="M-250,-260 L0,-360 L250,-260Z" fill="${C.redD}"/>${[-1, 0, 1].map(i => `<rect x="${i * 150 - 45}" y="-220" width="90" height="70" fill="${C.blue}"/>`).join('')}<rect x="-45" y="-120" width="90" height="120" fill="${C.tealD}"/><circle cx="0" cy="-300" r="26" fill="${C.cream}"/><path d="M0,-300 L0,-316 M0,-300 L12,-300" stroke="${C.ink}" stroke-width="5"/></g>`; }
function yurt(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 L-160,-110 Q0,-230 160,-110 L160,0Z" fill="#E9DCC0"/><path d="M-160,-110 Q0,-230 160,-110" stroke="${C.red}" stroke-width="16" fill="none"/><rect x="-40" y="-100" width="80" height="100" fill="${C.redD}"/><path d="M-160,-60 L160,-60" stroke="${C.red}" stroke-width="10"/></g>`; }
function kazan(x, y, s = 1, t = 0) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-80 L110,-80 Q100,20 0,30 Q-100,20 -110,-80Z" fill="#2c2c2c"/><rect x="-120" y="-92" width="240" height="18" rx="8" fill="#444"/>${[0, 1, 2].map(i => `<path d="M${-40 + i * 40},-110 q-18,-30 0,-60 q18,-30 0,-60" stroke="#fff" stroke-width="8" fill="none" opacity="${.35 + .25 * Math.sin(t * 3 + i)}" transform="translate(0,${-((t * 30 + i * 20) % 30)})"/>`).join('')}<path d="M-70,40 l20,-30 l20,30 l20,-35 l20,35 l20,-30 l20,30Z" fill="#E8812C"/></g>`; }
function flame(x, y, s = 1, t = 0) { const k = 1 + .08 * Math.sin(t * 12); return `<g transform="translate(${x},${y}) scale(${s},${s * k})"><path d="M0,-120 Q60,-60 45,-10 Q35,30 0,30 Q-35,30 -45,-10 Q-60,-60 0,-120Z" fill="#E8812C"/><path d="M0,-60 Q30,-30 22,0 Q15,20 0,20 Q-15,20 -22,0 Q-30,-30 0,-60Z" fill="#F7C64F"/></g>`; }
function mausoleum(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})">${dome(0, -300, 260, C.blue)}<rect x="-170" y="-300" width="340" height="300" fill="${C.sand}"/><rect x="-170" y="-300" width="340" height="24" fill="${C.blue}"/>${pishtaq(0, 0, 200, 260, C.sandD)}</g>`; }
function meter(x, y, val, lab, col = C.teal) { return `<g transform="translate(${x},${y})"><rect x="-60" y="-420" width="120" height="420" rx="20" fill="${C.cream}" opacity=".9"/><rect x="-44" y="${-16 - 388 * val}" width="88" height="${388 * val}" rx="12" fill="${col}"/>${label(lab, 0, 70, 30, C.ink, C.cream)}</g>`; }
function arrowPath(d, t, a, dur = 1.2, col = C.red, w = 14) { const p = ease(prog(t, a, dur)); if (p <= 0) return ''; return `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="${p} 1"/>`; }
function card(x, y, w, lines, size = 48, t = 0, a = 0) { const h = lines.length * size * 1.35 + 90; const p = ease(prog(t, a, .5)); return `<g transform="translate(${x},${y}) scale(${lerp(.85, 1, p)})" opacity="${p}"><rect x="${-w / 2 + 8}" y="${-h / 2 + 12}" width="${w}" height="${h}" fill="#000" opacity=".25"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${C.cream}"/>${lines.map((l, i) => txt(l, 0, -h / 2 + 70 + i * size * 1.35, size, C.ink, 800, 'middle', 'Inter')).join('')}</g>`; }
function blob(x, y, s, col, labelTxt, lsize = 40) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,-40 Q-170,-140 -40,-120 Q60,-170 170,-100 Q230,-20 160,60 Q40,120 -80,90 Q-210,80 -200,-40Z" fill="${col}"/></g>` + (labelTxt ? label(labelTxt, x, y + 10, lsize) : ''); }
function phone(x, y, s = 1, inner = '') { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-280" width="300" height="560" rx="40" fill="#1d2529"/><rect x="-130" y="-245" width="260" height="490" rx="16" fill="${C.cream}"/>${inner}</g>`; }
function playBtn(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><circle r="60" fill="${C.red}"/><path d="M-18,-30 L32,0 L-18,30Z" fill="#fff"/></g>`; }
function crown(x, y, s = 1) { return `<path transform="translate(${x},${y}) scale(${s})" d="M-70,30 L-80,-40 L-40,0 L0,-60 L40,0 L80,-40 L70,30Z" fill="${C.gold}"/>`; }
function throne(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-330" width="180" height="330" rx="20" fill="${C.redD}"/><rect x="-110" y="-160" width="220" height="40" rx="10" fill="${C.goldD}"/><rect x="-110" y="-160" width="24" height="160" fill="${C.goldD}"/><rect x="86" y="-160" width="24" height="160" fill="${C.goldD}"/></g>`; }
function warn(x, y, s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 L90,70 L-90,70Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="10" stroke-linejoin="round"/>${txt('!', 0, 50, 100, C.ink)}</g>`; }
function scales(x, y, s = 1, tilt = 0) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-200" width="16" height="200" fill="${C.goldD}"/><rect x="-60" y="-10" width="120" height="18" rx="6" fill="${C.goldD}"/><g transform="translate(0,-190) rotate(${tilt})"><rect x="-170" y="-6" width="340" height="12" fill="${C.goldD}"/><path d="M-170,0 L-210,90 L-130,90Z M170,0 L130,90 L210,90Z" fill="none" stroke="${C.goldD}" stroke-width="4"/><ellipse cx="-170" cy="92" rx="55" ry="12" fill="${C.gold}"/><ellipse cx="170" cy="92" rx="55" ry="12" fill="${C.gold}"/></g></g>`; }
function sparkles(t, pts, col = C.gold) { return `<g opacity="${.5 + .5 * Math.sin(t * 6)}">${pts.map(([x, y]) => `<path d="M${x},${y - 22} L${x + 7},${y - 7} L${x + 22},${y} L${x + 7},${y + 7} L${x},${y + 22} L${x - 7},${y + 7} L${x - 22},${y} L${x - 7},${y - 7}Z" fill="${col}"/>`).join('')}</g>`; }
function lightBeam(x, op = .5) { return `<path d="M${x - 60},0 L${x + 60},0 L${x + 200},1280 L${x - 200},1280Z" fill="#FFF6D8" opacity="${op}"/>`; }
