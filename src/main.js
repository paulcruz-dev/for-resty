import { LOVE, PUZZLE } from "./config.js";

/* Scorpius: [name, x 0-100, y 0-125, clickable star number (optional)] */
const STARS = [
  ["beta",80,12],["delta",66,24,0],["pi",86,28],["sigma",59,36],["antares",52,46,1],
  ["tau",44,58],["eps",36,72,2],["mu",30,84],["zeta",22,94],["eta",22,104],
  ["theta",38,112,3],["iota",52,108],["kappa",62,99],["lambda",66,87,4],["ups",73,93]
];
const PATHS = [["beta","delta","pi"],["delta","sigma","antares","tau","eps","mu","zeta","eta","theta","iota","kappa","lambda","ups"]];
const P = {}; STARS.forEach(s => P[s[0]] = s);
const $ = id => document.getElementById(id);
$("to").textContent = "For " + LOVE.to;
$("from").textContent = "From " + LOVE.from + (LOVE.date ? ", " + LOVE.date : "");
LOVE.letter.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("letter").appendChild(p); });
$("closing").textContent = LOVE.closing;
$("finale").textContent = LOVE.finale;
$("sign").textContent = LOVE.sign;

const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
LOVE.timeline.forEach(t => {
  const li = mk("li"); li.append(mk("i", "td"), mk("span", "tdate", t.date), mk("h3", "ttitle", t.title), mk("p", "ttext", t.text));
  if (t.img) { const im = new Image(); im.src = t.img; im.alt = t.alt || ""; im.className = "timg"; li.append(im); }
  $("tl").append(li);
});
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: .2 });
$("tl").querySelectorAll("li").forEach(li => seen.observe(li));
LOVE.envelopes.forEach(v => {
  const b = mk("button", "ev"); b.type = "button"; b.setAttribute("aria-haspopup", "dialog");
  b.append(mk("span", "flap"), mk("span", "seal"), mk("span", "lab", v.label));
  b.onclick = () => {
    const dialog = $("envelope-dialog"), title = $("envelope-dialog-title");
    const note = $("envelope-dialog-note"), mediaArea = $("envelope-dialog-media");
    title.textContent = v.label;
    note.textContent = v.note;
    mediaArea.textContent = "";
    const media = v.media;
    if (media && media.src) {
      let element;
      if (media.type === "image" || media.type === "gif") {
        element = document.createElement("img");
        element.alt = v.label;
      } else if (media.type === "audio") {
        element = document.createElement("audio");
        element.controls = true;
        element.preload = "metadata";
        element.setAttribute("aria-label", v.label + " audio");
      } else if (media.type === "video") {
        element = document.createElement("video");
        element.controls = true;
        element.playsInline = true;
        element.preload = "metadata";
        element.setAttribute("aria-label", v.label + " video");
      } else {
        mediaArea.textContent = "Unsupported envelope media type: " + media.type;
        dialog.showModal();
        return;
      }
      element.src = media.src;
      if (media.type === "audio" && (v.title || v.artist)) {
        const trackInfo = mk("div", "letter-audio-info");
        if (v.title) trackInfo.append(mk("p", "stitle", v.title));
        if (v.artist) trackInfo.append(mk("p", "sart", v.artist));
        mediaArea.append(trackInfo);
      }
      mediaArea.append(element);
    } else {
      const placeholder = mk("div", "letter-media-empty");
      const mediaLabel = media ? media.type : "media";
      placeholder.append(mk("span", "video-star", "✦"), mk("p", "", "Add this " + mediaLabel + " in src/config.js"));
      mediaArea.append(placeholder);
    }
    dialog.showModal();
  };
  $("env").append(b);
});
const envelopeDialog = $("envelope-dialog");
envelopeDialog.addEventListener("close", () => {
  envelopeDialog.querySelectorAll("audio, video").forEach(media => {
    media.pause();
    if (media.readyState > 0) media.currentTime = 0;
  });
});
$("envelope-dialog-close").onclick = () => envelopeDialog.close();
envelopeDialog.addEventListener("click", e => {
  if (e.target === envelopeDialog) envelopeDialog.close();
});
const songPlayers = [];
LOVE.songs.forEach((song, i) => {
  const card = mk("article", "song-entry");
  const sd = mk("div", "song-details");
  sd.append(mk("p", "stitle", song.title), mk("p", "sart", song.artist), mk("p", "swhy", song.why));
  const rec = mk("div", "rec"), disc = mk("button", "disc"), pp = mk("span", "pp", "▶");
  disc.type = "button"; disc.setAttribute("aria-label", "Play " + song.title); pp.setAttribute("aria-hidden", "true");
  const bar = mk("div", "sbar"), fill = mk("i"), hint = mk("p", "shint", "Tap the record to play.");
  bar.append(fill); sd.append(bar, hint); rec.append(disc, pp);
  const au = new Audio(); au.preload = "none"; if (song.audio) au.src = song.audio;
  const setPlaying = on => {
    disc.classList.toggle("playing", on); pp.textContent = on ? "❚❚" : "▶";
    disc.setAttribute("aria-label", (on ? "Pause " : "Play ") + song.title);
    hint.textContent = on ? "Now playing" : "Tap the record to play.";
  };
  songPlayers.push(au);
  disc.onclick = () => {
    if (!song.audio) { if (song.link) window.open(song.link, "_blank", "noopener"); else hint.textContent = "Add an audio file or song link in src/config.js."; return; }
    if (au.paused) au.play().catch(() => { hint.textContent = "Couldn’t play the song on this device."; }); else au.pause();
  };
  au.onplay = () => {
    songPlayers.forEach(player => { if (player !== au) player.pause(); });
    setPlaying(true);
  };
  au.onpause = () => setPlaying(false);
  au.onended = () => { setPlaying(false); fill.style.width = "0"; };
  au.ontimeupdate = () => { if (au.duration) fill.style.width = (au.currentTime / au.duration * 100) + "%"; };
  card.append(rec, sd);
  card.style.setProperty("--song-index", i);
  $("songs").append(card);
});

LOVE.reel.forEach((r, i) => {
  const f = mk("figure", "fr"), ph = mk("div", r.img ? "ph" : "ph empty");
  if (r.img) { const im = new Image(); im.src = r.img; im.alt = r.alt || ""; im.loading = "lazy"; ph.append(im); } else ph.textContent = "Your photo here";
  f.append(ph, mk("span", "no", "▸ " + (i + 1) + "  " + (i + 1) + "A"));
  if (r.date) f.append(mk("span", "stamp", r.date));
  $("film").append(f);
});
const step = dir => { const f = $("film").querySelector(".fr"); $("film").scrollBy({ left: dir * (f ? f.offsetWidth + 14 : 240), behavior: reduce ? "auto" : "smooth" }); };
$("rprev").onclick = () => step(-1); $("rnext").onclick = () => step(1);

/* days together, counting up from the date in PUZZLE.lock.date */
(function () {
  const d = PUZZLE.lock.date, days = Math.max(0, Math.floor((Date.now() - new Date(d.y, d.m - 1, d.d)) / 864e5)), el = $("cnum");
  $("ctext").textContent = LOVE.counter;
  el.textContent = reduce ? days.toLocaleString() : "0";
  if (reduce) return;
  const o = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    const t0 = performance.now();
    (function tick(now) { const p = Math.min(1, (now - t0) / 1600); el.textContent = Math.round(days * (1 - Math.pow(1 - p, 3))).toLocaleString(); if (p < 1) requestAnimationFrame(tick); })(t0);
  });
  o.observe(el);
})();

/* brief meteor showers */
(function () {
  if (reduce) return;
  const box = mk("div"); box.id = "shoot"; document.body.append(box);
  function shower() {
    if (!document.hidden) {
      const count = 4 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        setTimeout(() => {
          if (document.hidden) return;
          const s = mk("i", "shoot");
          s.style.left = (30 + Math.random() * 70) + "vw";
          s.style.top = (Math.random() * 80) + "vh";
          s.style.setProperty("--meteor-length", (150 + Math.random() * 110) + "px");
          s.style.setProperty("--meteor-duration", (1.8 + Math.random() * .9) + "s");
          s.addEventListener("animationend", () => s.remove());
          box.append(s);
        }, i * (160 + Math.random() * 180));
      }
    }
    setTimeout(shower, 3500 + Math.random() * 2500);
  }
  setTimeout(shower, 900);
})();

/* background stars, spread over the whole page, not clickable */
const layer = $("stars");
for (let i = 0; i < 190; i++) {
  const s = document.createElement("i"), z = Math.random() < .12 ? 3 : Math.random() < .4 ? 2 : 1.2;
  s.style.cssText = "left:" + (Math.random() * 100).toFixed(2) + "%;top:" + (Math.random() * 100).toFixed(2) + "%;width:" + z + "px;height:" + z + "px;--o:" + (.35 + Math.random() * .6).toFixed(2) + ";--d:" + (2.5 + Math.random() * 4).toFixed(1) + "s;--l:-" + (Math.random() * 6).toFixed(1) + "s";
  layer.appendChild(s);
}

const sky = $("sky"), lines = $("lines");
const panel = document.createElement("div");
panel.setAttribute("role", "region"); panel.setAttribute("aria-live", "polite");
let current = null, activeBtn = null;
const n = Math.min(LOVE.reasons.length, 5);
PATHS.forEach(path => {
  for (let i = 0; i < path.length - 1; i++) {
    const a = P[path[i]], c = P[path[i+1]];
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", a[1]); l.setAttribute("y1", a[2]);
    l.setAttribute("x2", c[1]); l.setAttribute("y2", c[2]);
    l.dataset.s = path[i] + ">" + path[i + 1]; lines.appendChild(l);
  }
});
function hide() {
  if (panel.parentNode) panel.remove();
  if (activeBtn) activeBtn.classList.remove("active");
  current = null; activeBtn = null;
}
const CLICK = ["delta", "antares", "eps", "theta", "lambda"], CHAIN = PATHS[1], litStars = new Set();
let finaleShown = false, finaleSeen = false;
function refresh() {
  const segs = new Set(), keys = new Set();
  const span = (a, b) => { const x = CHAIN.indexOf(a), y = CHAIN.indexOf(b); for (let k = x; k < y; k++) { segs.add(CHAIN[k] + ">" + CHAIN[k + 1]); keys.add(CHAIN[k]); keys.add(CHAIN[k + 1]); } };
  for (let k = 0; k < CLICK.length - 1; k++) if (litStars.has(k) && litStars.has(k + 1)) span(CLICK[k], CLICK[k + 1]);
  if (litStars.has(0)) { segs.add("beta>delta"); segs.add("delta>pi"); keys.add("beta"); keys.add("pi"); }
  if (litStars.has(4)) { segs.add("lambda>ups"); keys.add("ups"); }
  lines.querySelectorAll("line").forEach(l => l.classList.toggle("lit", segs.has(l.dataset.s)));
  sky.querySelectorAll(".dot").forEach(d => d.classList.toggle("lit", keys.has(d.dataset.k)));
  const all = litStars.size >= n;
  sky.classList.toggle("all", all);
  if (all && !finaleShown) { finaleShown = true; $("end").classList.add("show"); }
}
function closeCard() {
  if (current === null) return;
  hide();
  if (finaleShown && !finaleSeen) {
    finaleSeen = true;
    setTimeout(() => $("finale").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "center" }), 450);
  }
}
function place(btn) {
  const sw = sky.clientWidth, sh = sky.clientHeight, w = Math.min(sw - 8, 320);
  panel.style.setProperty("--w", w + "px");
  const cx = btn.offsetLeft + btn.offsetWidth / 2, cy = btn.offsetTop + btn.offsetHeight / 2;
  const left = Math.max(4, Math.min(sw - w - 4, cx - w / 2));
  const below = cy < sh / 2;
  panel.style.left = left + "px";
  if (below) { panel.style.top = (cy + 24) + "px"; panel.style.bottom = "auto"; }
  else { panel.style.bottom = (sh - cy + 24) + "px"; panel.style.top = "auto"; }
  const a = panel.querySelector(".arrow");
  a.className = "arrow " + (below ? "up" : "down");
  a.style.left = Math.max(14, Math.min(w - 28, cx - left - 7)) + "px";
}
function show(i, btn) {
  if (current === i) { closeCard(); return; }
  hide();
  const r = LOVE.reasons[i];
  const settle = () => { place(btn); panel.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
  panel.className = "panel pop";
  panel.textContent = "";
  const t = document.createElement("p"); t.className = "txt"; t.textContent = r.text;
  const x = document.createElement("button"); x.className = "x"; x.type = "button"; x.setAttribute("aria-label", "Close"); x.textContent = "✕"; x.onclick = closeCard;
  const ar = document.createElement("i"); ar.className = "arrow"; ar.setAttribute("aria-hidden", "true");
  panel.append(x, t, ar);
  sky.appendChild(panel);
  current = i; activeBtn = btn; btn.classList.add("active");
  settle();
  void panel.offsetWidth; panel.classList.add("in");
}
document.addEventListener("click", e => { if (current !== null && !panel.contains(e.target) && !e.target.closest(".star")) closeCard(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCard(); });
window.addEventListener("resize", () => { if (activeBtn) place(activeBtn); });
STARS.forEach(s => {
  const pos = "left:" + s[1] + "%;top:" + (s[2] / 125 * 100) + "%";
  if (s[3] === undefined || s[3] >= n) {
    const d = document.createElement("i");
    d.className = "dot"; d.dataset.k = s[0]; d.setAttribute("aria-hidden", "true"); d.style.cssText = pos;
    sky.appendChild(d);
    return;
  }
  const i = s[3], b = document.createElement("button");
  b.className = "star" + (s[0] === "antares" ? " red" : ""); b.type = "button";
  b.setAttribute("aria-label", "Star " + (i + 1) + " of " + n);
  b.style.cssText = pos;
  b.addEventListener("click", () => { b.classList.add("lit"); litStars.add(i); show(i, b); refresh(); });
  sky.appendChild(b);
});

/* The puzzle that opens before the page */
(function () {
  const gate = $("gate"), box = $("gbox"), root = document.documentElement, Q = PUZZLE.questions;
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  function swap(build) { box.classList.remove("in"); box.textContent = ""; build(); void box.offsetWidth; box.classList.add("in"); }
  function intro() {
    swap(() => {
      const b = el("button", "gate-btn", PUZZLE.intro.button); b.type = "button"; b.onclick = () => ask(0);
      box.append(el("p", "q", PUZZLE.intro.title), el("p", "sub", PUZZLE.intro.text), b);
    });
  }
  function ask(k) {
    let tries = 0;
    swap(() => {
      const prog = el("div", "prog"); prog.setAttribute("aria-hidden", "true");
      Q.forEach((_, j) => prog.append(el("i", j < k ? "on" : "")));
      const inp = el("input", "gate-in"); inp.type = "text"; inp.autocomplete = "off"; inp.placeholder = "Type your answer"; inp.setAttribute("aria-label", "Your answer");
      const btn = el("button", "gate-btn", "Answer"); btn.type = "button";
      const msg = el("p", "msg"); msg.setAttribute("aria-live", "polite");
      box.append(prog, el("p", "q", Q[k].q), inp, btn, msg);
      const check = () => {
        const v = norm(inp.value); if (!v) return;
        if (Q[k].answers.some(a => norm(a) === v)) {
          prog.children[k].classList.add("on"); msg.textContent = "Yes."; inp.disabled = btn.disabled = true;
          setTimeout(() => k + 1 < Q.length ? ask(k + 1) : lock(), 900);
        } else {
          tries++;
          msg.textContent = tries >= 2 && Q[k].hint ? "Not quite. Hint: " + Q[k].hint : "Not quite. Try again.";
          inp.classList.remove("shake"); void inp.offsetWidth; inp.classList.add("shake"); inp.select();
        }
      };
      btn.onclick = check; inp.onkeydown = e => { if (e.key === "Enter") check(); };
      inp.focus();
    });
  }
  function lock() {
    const L = PUZZLE.lock, MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const val = { m: 1, d: 1, y: L.yearTo };
    let tries = 0;
    swap(() => {
      const prog = el("div", "prog"); prog.setAttribute("aria-hidden", "true"); Q.forEach(() => prog.append(el("i", "on")));
      const dials = el("div", "dials");
      const lockbox = el("div", "lockbox"), shackle = el("div", "shackle"), lbody = el("div", "lockbody"), key = el("div", "keyhole");
      shackle.setAttribute("aria-hidden", "true"); key.setAttribute("aria-hidden", "true");
      [["m", "month", 1, 12, v => MON[v - 1]], ["d", "day", 1, 31, v => String(v)], ["y", "year", L.yearFrom, L.yearTo, v => String(v)]].forEach(([key, name, lo, hi, fmt]) => {
        const col = el("div", "dial"); col.setAttribute("role", "group"); col.setAttribute("aria-label", name);
        const up = el("button", "step", "▲"), dn = el("button", "step", "▼"), dv = el("div", "dv", fmt(val[key]));
        up.type = dn.type = "button"; up.setAttribute("aria-label", "Increase " + name); dn.setAttribute("aria-label", "Decrease " + name); dv.setAttribute("aria-live", "polite");
        const move = s => { const nv = val[key] + s; val[key] = nv > hi ? lo : nv < lo ? hi : nv; dv.textContent = fmt(val[key]); };
        up.onclick = () => move(1); dn.onclick = () => move(-1);
        col.append(up, dv, dn); dials.append(col);
      });
      const btn = el("button", "gate-btn", "Unlock"); btn.type = "button";
      const row = el("div", "btnrow"); row.append(btn);
      const msg = el("p", "msg"); msg.setAttribute("aria-live", "polite");
      const open = () => { lockbox.classList.add("open"); msg.textContent = "Click."; btn.disabled = true; setTimeout(finish, 1100); };
      btn.onclick = () => {
        if (val.y === L.date.y && val.m === L.date.m && val.d === L.date.d) return open();
        tries++;
        msg.textContent = tries >= 2 && L.hint ? "Still locked. Hint: " + L.hint : "Still locked. Try another date.";
        lockbox.classList.remove("shake"); void lockbox.offsetWidth; lockbox.classList.add("shake");
      };
      lbody.append(dials, key); lockbox.append(shackle, lbody);
      box.append(prog, el("p", "q", L.text), lockbox, row, msg);
    });
  }
  function finish() {
    swap(() => {
      const p = el("div", "prog"); Q.forEach(() => p.append(el("i", "on")));
      box.append(p, el("p", "q", PUZZLE.done));
    });
    setTimeout(() => {
      gate.classList.add("out"); root.classList.remove("locked"); window.scrollTo(0, 0);
      setTimeout(() => gate.remove(), 1000);
    }, 2200);
  }
  intro();
})();
