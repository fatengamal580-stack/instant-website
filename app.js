/* Core: language, shared chrome (nav/footer), motion, forms. Page logic lives in pages.js, copy in content.js */
import { T, CONFIG } from "./content.js";
import { pages } from "./pages.js";
import { fillBlocks } from "./blocks.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
};
const pageKey = document.body.dataset.page;
const cfg = pages[pageKey] || {};
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function pickLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "ar" || q === "en") return q;
  const bl = document.body.dataset.lang; if (bl === "ar" || bl === "en") return bl; /* deal pages carry their own language */
  const s = store.get("lang");
  if (s === "ar" || s === "en") return s;
  return (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";
}
let lang = pickLang();
const t = (k) => T[lang][k];

/* ---------------- forms ---------------- */
function validate(form) {
  let ok = true;
  $$("input,select,textarea", form).forEach((el) => {
    if (el.name === "_honey") return;
    const bad = !el.checkValidity() || (el.required && el.type !== "checkbox" && !el.value.trim());
    el.classList.toggle("bad", bad);
    if (bad) ok = false;
  });
  return ok;
}
async function sendForm(form, payload, subject) {
  const note = $(".note", form), btn = $("button[type=submit]", form);
  const hp = form.elements._honey;
  if (hp && hp.value) return; // bot
  if (!validate(form)) {
    const c = form.elements.consent;
    note.textContent = c && !c.checked ? t("f_consent_err") : t("f_err");
    return;
  }
  btn.disabled = true; note.textContent = t("f_sending");
  const data = { ...payload, source: pageKey, language: lang };
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, _subject: subject, _template: "table", _captcha: "false" }),
    });
    const j = await r.json();
    if (!r.ok || String(j.success) !== "true") throw new Error(j.message || r.status);
    note.textContent = t("f_done"); form.reset();
    form.dispatchEvent(new CustomEvent("sent"));
  } catch (err) {
    // fallback: open a mail draft so the request is never lost
    note.textContent = t("f_ok");
    const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  } finally { btn.disabled = false; }
}

/* ---------------- chrome ---------------- */
function buildChrome() {
  const cta = cfg.cta || { href: "/#paths", key: "cta_start" };
  const ext = /^https?:/.test(cta.href) ? ' target="_blank" rel="noopener"' : "";
  const extra = (cfg.navExtra || []).map(([id, k]) => `<button type="button" class="ghost" id="${id}">${t(k)}</button>`).join("");
  const anchors = typeof cfg.anchors === "function" ? cfg.anchors(ctx) : cfg.anchors || [];
  $("#nav").innerHTML = `
    <a class="logo" href="${cfg.home || "/"}" aria-label="INSTANT"><span class="logo-img"></span></a>
    <nav id="menu" aria-label="Main">${anchors.map(([h, tk]) => `<a href="${h}">${t(tk)}</a>`).join("")}</nav>
    <div class="nav-actions">${extra}<button type="button" id="lang" class="ghost" aria-label="Language">${lang === "ar" ? "English" : "العربية"}</button>
      <a class="btn small" href="${cta.href}"${ext}>${t(cta.key)}</a>
      <button type="button" id="burger" class="ghost burger" aria-expanded="false" aria-controls="menu" aria-label="${t("menu")}">☰</button></div>`;
  const foot = $("#foot");
  if (foot) foot.innerHTML = `
    <div class="foot-grid">
      <div><span class="logo-img"></span><p>${t("foot_tag")}</p></div>
      <div><h4>${t("foot_contact")}</h4><a href="mailto:${CONFIG.email}">${CONFIG.email}</a><a href="tel:${CONFIG.phone}">${CONFIG.phone}</a><a href="${CONFIG.website}" rel="noopener">instanteg.com</a></div>
      <div><h4>${t("foot_branches")}</h4><a>${t("foot_b1")}</a><a>${t("foot_b2")}</a><a>${t("foot_b3")}</a></div>
    </div><p class="copy">© ${new Date().getFullYear()} INSTANT Software Solutions</p>`;
}
function applyI18n() {
  $$("[data-i18n]").forEach((el) => { const v = t(el.dataset.i18n); if (typeof v === "string") el.innerHTML = v; });
  document.title = t(cfg.title || "title_hub");
}

/* ---------------- motion ---------------- */
let io;
function observeReveal() {
  io && io.disconnect();
  io = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    $$("[data-count]", en.target).forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.12 });
  $$(".reveal:not(.in)").forEach((el) => io.observe(el));
}
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const to = +el.dataset.count, suf = el.dataset.suffix || "";
  if (reduce) { el.textContent = to + suf; return; }
  const t0 = performance.now();
  (function tick(n) { const k = Math.min((n - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); })(t0);
}
if (!reduce) {
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const c = e.target.closest && e.target.closest(".tilt"); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-3px)`;
  });
  document.addEventListener("pointerout", (e) => {
    const c = e.target.closest && e.target.closest(".tilt");
    if (c && !c.contains(e.relatedTarget)) c.style.transform = "";
  });
}

function addShapes() {
  $$(".hero").forEach((h) => {
    if ($(".shapes", h)) return;
    const s = document.createElement("div"); s.className = "shapes"; s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<i class="br"></i><i class="br r"></i><i class="ln"></i><i class="d1"></i><i class="d3"></i><i class="d2"></i><i class="d4"></i>';
    h.prepend(s);
    if (!reduce) h.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return; const r = h.getBoundingClientRect();
      s.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); s.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  });
}

/* ---------------- lifecycle ---------------- */
const ctx = {
  $, $$, t, store, reduce, CONFIG, T, sendForm, validate,
  get lang() { return lang; },
  rerender: () => render(),
};
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  buildChrome(); applyI18n(); addShapes();
  cfg.render && cfg.render(ctx);
  fillBlocks(ctx);
  observeReveal();
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#lang")) { lang = lang === "en" ? "ar" : "en"; store.set("lang", lang); render(); return; }
  const b = e.target.closest("#burger");
  if (b) { const o = $("#nav").classList.toggle("open"); b.setAttribute("aria-expanded", o); return; }
  if (e.target.closest("#menu a")) $("#nav").classList.remove("open");
  const li = e.target.closest(".timeline li");
  if (li) $$(".timeline li", li.parentNode).forEach((x) => x.classList.toggle("open", x === li));
});
cfg.init && cfg.init(ctx);
render();
