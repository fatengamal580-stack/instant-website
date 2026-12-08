/* Page-specific rendering. Each page gets the shared ctx from app.js and a shell in its HTML file. */
import { P, DEPT_TAG, T } from "./content.js";
import { MODS, bySlug } from "./modules.js";
import "./extra.js";
import { GROUPS, GROUP_KEYS, PROGRAMS, progsBlock, esc } from "./blocks.js";

const chip = (attr, key, label, on) => `<button type="button" class="chip${on ? " on" : ""}" data-${attr}="${key}" aria-pressed="${!!on}">${label}</button>`;
const cards = (list, fn) => list.map(fn).join("");
const simple = (s, i) => `<div class="card tilt"><div class="no">${String(i + 1).padStart(2, "0")}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`;
const faqHtml = (list) => list.map((s) => `<details><summary>${s[0]}</summary><p>${s[1]}</p></details>`).join("");
const timeline = (steps) => steps.map((s, i) => `<li class="${i === 0 ? "open" : ""}"><h3>${String(i + 1).padStart(2, "0")} · ${s[0]}</h3><p>${s[1]}</p></li>`).join("");
const trustCards = (c) => c.t("tr").map((s) => `<div class="card tilt"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
const fill = (sel, html) => { const el = document.querySelector(sel); if (el) el.innerHTML = html; };
const progCard = (c, p) => {
  const i = c.lang === "ar" ? 1 : 0;
  const tags = p.d.map((k) => `<span class="tag">${DEPT_TAG[k][i]}</span>`).join("");
  return `<div class="card tilt"><div class="no">${String(p.n).padStart(2, "0")}</div><h3>${p[c.lang][0]}</h3><p>${p[c.lang][1]}</p><div class="tags">${tags}${p.custom ? `<span class="tag">${c.t("custom")}</span>` : ""}</div></div>`;
};
const setSelect = (c, id, key) => {
  const el = c.$(id); if (!el) return; const v = el.value;
  el.innerHTML = c.t(key).map((x, i) => `<option value="${i}">${x}</option>`).join(""); el.value = v || "0";
};

/* ======================= HUB ======================= */
const hub = {
  title: "title_hub",
  anchors: [["#paths", "a_paths"], ["#why", "a_why"], ["#contact", "a_contact"]],
  cta: { href: "#paths", key: "cta_start" },
  render(c) {
    fill("#pathCards", cards(c.t("paths"), (p) => `<a class="card path tilt" href="${p[4]}"><div class="ico">${p[0]}</div><h3>${p[1]}</h3><p>${p[2]}</p><span class="more">${p[3]} <i>→</i></span></a>`));
    fill("#why", cards(c.t("why"), simple));
    fill("#trust", trustCards(c));
    fill("#extras", cards(c.t("ex"), (p) => `<a class="card path tilt" href="${p[4]}"><div class="ico">${p[0]}</div><h3>${p[1]}</h3><p>${p[2]}</p><span class="more">${p[3]} <i>→</i></span></a>`));
  },
};

/* ======================= UNIVERSITIES ======================= */
const uniState = { tab: 1, goal: null, pace: null };
const HOURS = { mid: 60, sum: 60, both: 120 };
function recommend(dept) {
  if (dept === "mfg" || dept === "civ") return { list: P.filter((p) => p.d.includes("all")), custom: true };
  return { list: P.filter((p) => p.d.includes(dept) || p.d.includes("all")).sort((a, b) => a.pri - b.pri || a.n - b.n), custom: dept === "arch" };
}
const universities = {
  title: "title_uni",
  anchors: [["#programs", "a_programs"], ["#services", "a_services"], ["#model", "a_model"], ["#process", "a_process"], ["#trust", "a_trust"], ["#book", "a_book"]],
  cta: { href: "#book", key: "cta_book" },
  init(c) {
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      if (b.dataset.tab) { uniState.tab = +b.dataset.tab; c.rerender(); return; }
      if (b.dataset.goal) uniState.goal = b.dataset.goal;
      if (b.dataset.pace) uniState.pace = b.dataset.pace;
      if (b.dataset.goal || b.dataset.pace) { c.rerender(); const r = c.$("#result"); r && r.scrollIntoView({ behavior: c.reduce ? "auto" : "smooth", block: "nearest" }); }
    });
    c.$("#bookForm").addEventListener("submit", (e) => {
      e.preventDefault(); const f = e.target;
      c.sendForm(f, { name: f.name.value, institution: f.company.value, email: f.email.value, phone: f.phone.value, topic: f.topic.value, preferred_time: f.time.value }, "Consultation request — " + f.company.value);
    });
  },
  render(c) {
    const t = c.t;
    fill("#tabs", [1, 2, 3].map((k) => chip("tab", k, t("tabs")[k], k === uniState.tab)).join(""));
    fill("#programCards", P.filter((p) => p.pri === uniState.tab).map((p) => progCard(c, p)).join(""));
    
    fill("#goalChips", Object.entries(t("goals")).map(([k, v]) => chip("goal", k, v, k === uniState.goal)).join(""));
    fill("#paceChips", Object.entries(t("paces")).map(([k, v]) => chip("pace", k, v, k === uniState.pace)).join(""));
    fill("#cycleCards", cards(t("cy"), (s) => `<div class="card tilt"><div class="big">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`));
    [["methodList", "method"], ["delivList", "deliv"], ["instList", "inst"], ["partList", "part"]].forEach(([id, k]) => fill("#" + id, t(k).map((x) => `<li>${x}</li>`).join("")));
    fill("#timeline", timeline(t("steps")));
    fill("#trustCards", trustCards(c));
    fill("#faqList", faqHtml(t("faq")));
    const box = c.$("#result");
    if (!uniState.goal || !uniState.pace) { box.hidden = true; return; }
    const rec = recommend(uniState.goal), top = rec.list.slice(0, 5), more = rec.list.length - top.length, hrs = HOURS[uniState.pace];
    box.hidden = false;
    box.innerHTML = `<h3>${t("r_title")} · ${t("goals")[uniState.goal]}</h3>
      <div class="meta"><div><span>${t("r_hours")}</span><b>${hrs} h</b></div><div><span>${t("r_deliv")}</span><b>${t("r_deliv_v")}</b></div></div>
      <div class="bar"><i style="width:${(hrs / 120) * 100}%"></i></div>
      <ul class="plist">${top.map((p) => `<li><span>${p[c.lang][0]}</span><em>P${p.pri}</em></li>`).join("")}</ul>
      ${more > 0 ? `<p class="fine">+ ${more} ${t("r_more")}</p>` : ""}${rec.custom ? `<p class="fine">${t("r_custom")}</p>` : ""}
      <p class="fine">${t("r_note")}</p><a class="btn" href="#book" id="useplan">${t("r_cta")}</a>`;
    c.$("#useplan").onclick = () => { c.$("#topic").value = `${t("goals")[uniState.goal]} — ${t("paces")[uniState.pace]}: ${top.map((p) => p[c.lang][0]).join(", ")}`; };
  },
};

/* ======================= COMPANIES ======================= */
const coState = { team: null, size: null, topics: new Set() };
const companies = {
  title: "title_comp",
  anchors: [["#benefits-sec", "a_benefits"], ["#team", "a_team"], ["#proof", "a_partners"], ["#trust", "a_trust"], ["#brief", "a_brief"]],
  cta: { href: "#brief", key: "cta_brief" },
  init(c) {
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      if (b.dataset.team) { coState.team = b.dataset.team; c.rerender(); }
      else if (b.dataset.tsize) { coState.size = b.dataset.tsize; c.rerender(); }
      else if (b.dataset.topic) {
        const n = b.dataset.topic; coState.topics.has(n) ? coState.topics.delete(n) : coState.topics.add(n);
        b.classList.toggle("on"); b.setAttribute("aria-pressed", coState.topics.has(n));
      }
    });
    c.$("#briefForm").addEventListener("submit", (e) => {
      e.preventDefault(); const f = e.target, en = T.en;
      c.sendForm(f, {
        name: f.name.value, role: f.role.value, company: f.company.value, email: f.email.value, phone: f.phone.value,
        team_size: en.bsize[+f.size.value], topics: [...coState.topics].join(", "), delivery: en.bdeliv[+f.delivery.value],
        start: en.bwhen[+f.when.value], notes: f.notes.value,
      }, "Company training brief — " + f.company.value);
    });
    c.$("#briefForm").addEventListener("sent", () => { coState.topics.clear(); c.rerender(); });
  },
  render(c) {
    const t = c.t;
    fill("#benefits", cards(t("cb"), (s) => `<div class="card tilt"><div class="ico">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`));
    fill("#teamChips", Object.entries(t("teams")).map(([k, v]) => chip("team", k, v, k === coState.team)).join(""));
    fill("#sizeChips", Object.entries(t("sizes")).map(([k, v]) => chip("tsize", k, v, k === coState.size)).join(""));
    fill("#csteps", timeline(t("csteps")));
    fill("#trustCards", trustCards(c));
    fill("#faqList", faqHtml(t("cfq")));
    fill("#topics", P.map((p) => chip("topic", p.en[0], p[c.lang][0], coState.topics.has(p.en[0]))).join(""));
    setSelect(c, "#bsize", "bsize"); setSelect(c, "#bdeliv", "bdeliv"); setSelect(c, "#bwhen", "bwhen");
    const box = c.$("#result");
    if (!coState.team || !coState.size) { box.hidden = true; return; }
    const progs = P.filter((p) => p.team.includes(coState.team)).sort((a, b) => a.pri - b.pri || a.n - b.n);
    box.hidden = false;
    box.innerHTML = `<h3>${t("rs_title")} · ${t("teams")[coState.team]}</h3>
      <p class="fine">${t("rs_prog")}</p>
      <ul class="plist">${progs.map((p) => `<li><span>${p[c.lang][0]}</span><em>P${p.pri}</em></li>`).join("")}</ul>
      <p class="fine">${t("rs_fmt")}</p><p>${t("rs_format")[coState.size]}</p>
      <p class="fine">${t("rs_note")}</p><a class="btn" href="#brief" id="useteam">${t("rs_cta")}</a>`;
    c.$("#useteam").onclick = () => {
      coState.topics = new Set(progs.slice(0, 4).map((p) => p.en[0]));
      c.rerender(); c.$("#bsize").value = { s: 0, m: 1, l: 2 }[coState.size];
    };
  },
};

/* ======================= STUDENTS ======================= */
const students = {
  title: "title_stu",
  cta: { href: "https://instant-event-registration.vercel.app/", key: "cta_reg" },
  anchors: [["#diplomas", "a_diplomas"], ["#plus", "a_plus"], ["#partners", "a_partners"], ["#branches", "a_branches"]],
  init(c) {
    c.$("#actMail").addEventListener("click", () => { location.href = `mailto:${c.CONFIG.email}?subject=Student%20activity%20collaboration`; });
  },
  render(c) {
    c.$$(".reg-link").forEach((a) => { a.href = c.CONFIG.regUrl; a.target = "_blank"; a.rel = "noopener"; });
    c.$("#actMail").textContent = c.t("stu_lead_activity");
  },
};

/* ======================= B2B / PARTNERSHIPS ======================= */
const b2b = {
  title: "title_b2b",
  cta: { href: "#contact", key: "cta_partner" },
  anchors: [["#ways", "a_ways"], ["#partners", "a_partners"], ["#hackathon", "a_hack"], ["#contact", "a_contact"]],
  init(c) {
    document.addEventListener("submit", (e) => {
      const f = e.target; if (f.id !== "b2bForm") return; e.preventDefault();
      c.sendForm(f, { name: f.name.value, organization: f.company.value, email: f.email.value, phone: f.phone.value, partnership: T.en.b2b_types[+f.kind.value], message: f.msg.value }, "Partnership enquiry — " + f.company.value);
    });
  },
  render(c) {
    const s = c.$("#bkind"), v = s.value; s.innerHTML = c.t("b2b_types").map((x, i) => `<option value="${i}">${x}</option>`).join(""); s.value = v || "0";
  },
};

/* ======================= PRIVATE DEAL LINK (/d) ======================= */
const dq = new URLSearchParams(location.search);
const dealClient = (dq.get("c") || "").slice(0, 80);
const dealMsg = (dq.get("m") || "").slice(0, 240);
const dealGroups = (dq.get("s") || "").split(",").filter((k) => GROUPS[k]);
const dealProgs = (dq.get("p") || "").split(",").map(Number).filter((n) => n > 0);
const deal = {
  title: "title_deal",
  cta: { href: "#contact", key: "cta_contact" },
  anchors: () => [...(dealProgs.length ? [["#b-progs", "bl_prog"]] : []), ...dealGroups.map((k) => ["#b-" + GROUPS[k][0], "bl_" + k]), ["#contact", "a_contact"]],
  init(c) {
    document.addEventListener("submit", (e) => {
      const f = e.target; if (f.id !== "dealForm") return; e.preventDefault();
      c.sendForm(f, { name: f.name.value, organization: f.company.value, email: f.email.value, phone: f.phone.value, message: f.msg.value, deal_client: dealClient, deal_sections: dealGroups.join(","), deal_programs: dealProgs.join(",") }, "Deal link enquiry — " + (dealClient || f.company.value));
    });
  },
  render(c) {
    const t = c.t, secs = [];
    secs.push(`<section class="hero" id="top">${dealClient ? `<span class="deal-for reveal">${t("dl_for")} ${esc(dealClient)}</span>` : ""}<h1 class="reveal">${t("dl_title")}</h1><p class="lead reveal">${dealMsg ? esc(dealMsg) : t("dl_lead")}</p><div class="hero-cta reveal"><a class="btn" href="#contact">${t("cta_contact")}</a></div></section>`);
    if (dealProgs.length) secs.push(`<section class="section" id="b-progs">${progsBlock(c, dealProgs)}</section>`);
    dealGroups.forEach((k) => GROUPS[k].forEach((b) => secs.push(`<section class="section" id="b-${b}" data-blk="${b}"></section>`)));
    secs.push(`<section class="section" id="contact"><h2 class="reveal">${t("dl_contact_title")}</h2><p class="sub">${t("dl_contact_sub")}</p>
      <form id="dealForm" class="form" novalidate>
        <label><span>${t("f_name")}</span><input name="name" required autocomplete="name"></label>
        <label><span>${t("dl_org")}</span><input name="company" required autocomplete="organization" value="${esc(dealClient)}"></label>
        <label><span>${t("f_email")}</span><input name="email" type="email" required autocomplete="email"></label>
        <label><span>${t("f_phone")}</span><input name="phone" type="tel" autocomplete="tel"></label>
        <label class="full"><span>${t("dl_msg")}</span><textarea name="msg" rows="3"></textarea></label>
        <label class="check full"><input type="checkbox" name="consent" required><span>${t("consent")}</span></label>
        <input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
        <button class="btn full" type="submit">${t("f_submit")}</button>
        <p class="note full" role="status" aria-live="polite"></p></form></section>`);
    c.$("#main").innerHTML = secs.join("");
  },
};

/* ======================= BUILDER (/build, private) ======================= */
const bd = { client: "", msg: "", lang: "en", groups: new Set(["co", "trust"]), progs: new Set() };
const build = {
  title: "title_build",
  cta: { href: "#bdOut", key: "bd_link" },
  init(c) {
    const out = () => {
      const q = new URLSearchParams();
      if (bd.client) q.set("c", bd.client);
      if (bd.msg) q.set("m", bd.msg);
      const s = GROUP_KEYS.filter((k) => bd.groups.has(k)); if (s.length) q.set("s", s.join(","));
      const p = [...bd.progs].sort((a, b) => a - b); if (p.length) q.set("p", p.join(","));
      if (bd.lang === "ar") q.set("lang", "ar");
      const box = c.$("#bdOut"), act = c.$("#bdActions");
      if (!s.length && !p.length) { box.textContent = c.t("bd_empty"); act.hidden = true; return; }
      const url = location.origin + "/d?" + q.toString();
      box.textContent = url; act.hidden = false; c.$("#bdOpen").href = url; c.$("#bdCopy").dataset.url = url;
    };
    c.updateOut = out;
    document.addEventListener("input", (e) => {
      const el = e.target;
      if (el.id === "bdClient") bd.client = el.value.trim();
      else if (el.id === "bdMsg") bd.msg = el.value.trim();
      else if (el.id === "bdLang") bd.lang = el.value;
      else if (el.dataset.grp) el.checked ? bd.groups.add(el.dataset.grp) : bd.groups.delete(el.dataset.grp);
      else if (el.dataset.prog) el.checked ? bd.progs.add(+el.dataset.prog) : bd.progs.delete(+el.dataset.prog);
      else return;
      out();
    });
    document.addEventListener("click", async (e) => {
      const b = e.target.closest("#bdCopy"); if (!b) return;
      try { await navigator.clipboard.writeText(b.dataset.url); const o = b.textContent; b.textContent = c.t("bd_copied"); setTimeout(() => { b.textContent = o; }, 1600); } catch (err) { prompt("", b.dataset.url); }
    });
  },
  render(c) {
    const t = c.t, i = c.lang === "ar" ? 1 : 0;
    c.$("#bdClient").value = bd.client; c.$("#bdMsg").value = bd.msg; c.$("#bdLang").value = bd.lang;
    fill("#bdGroups", GROUP_KEYS.map((k) => `<label class="opt"><input type="checkbox" data-grp="${k}"${bd.groups.has(k) ? " checked" : ""}><span>${t("bl_" + k)}</span></label>`).join(""));
    fill("#bdProgs", PROGRAMS.map((p) => `<label class="opt"><input type="checkbox" data-prog="${p.n}"${bd.progs.has(p.n) ? " checked" : ""}><span>${i ? p.ar : p.en}</span></label>`).join(""));
    c.updateOut();
  },
};

/* ======================= PROFILE (interactive deck) ======================= */
const profile = {
  title: "title_prof",
  cta: { href: "/#paths", key: "cta_start" },
  navExtra: [["shareBtn", "pf_share"], ["pdfBtn", "pf_pdf"]],
  init(c) {
    document.addEventListener("click", async (e) => {
      if (e.target.closest("#pdfBtn")) { window.print(); return; }
      if (e.target.closest("#shareBtn")) {
        const url = location.origin + location.pathname + (c.lang === "ar" ? "?lang=ar" : "");
        try { if (navigator.share) { await navigator.share({ title: c.t("title_prof"), url }); return; } } catch (err) { if (err && err.name === "AbortError") return; }
        try { await navigator.clipboard.writeText(url); const b = c.$("#shareBtn"), o = b.textContent; b.textContent = c.t("pf_copied"); setTimeout(() => { b.textContent = o; }, 1800); } catch (err) { prompt("", url); }
      }
      const d = e.target.closest("[data-go]"); if (d) goTo(+d.dataset.go);
    });
    addEventListener("keydown", (e) => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key) || (e.key === "ArrowRight")) { e.preventDefault(); goTo(cur + 1); }
      else if (["ArrowUp", "PageUp"].includes(e.key) || e.key === "ArrowLeft") { e.preventDefault(); goTo(cur - 1); }
      else if (e.key === "Home") goTo(0); else if (e.key === "End") goTo(99);
    });
    function goTo(i) { const s = [...document.querySelectorAll(".slide")]; cur = Math.max(0, Math.min(s.length - 1, i)); s[cur].scrollIntoView({ behavior: c.reduce ? "auto" : "smooth" }); }
  },
  render(c) {
    const t = c.t, i = c.lang === "ar" ? 1 : 0;
    const names = (pri) => P.filter((p) => p.pri === pri).map((p) => `<li>${p[c.lang][0]}</li>`).join("");
    const slides = [
      `<div class="cover"><span class="logo-img xl"></span><h1>${t("hub_title")}</h1><p class="lead">${t("hub_lead")}</p><p class="eyebrow">${t("pf_cover_sub")} · ${new Date().getFullYear()}</p></div>`,
      `<h2>${t("pf_about")}</h2><p class="sub">${t("ab_lead")}</p><div class="grid cards">${cards(t("why"), simple)}</div>`,
      `<h2>${t("pf_numbers")}</h2><div class="stats big-stats"><div><b>35K+</b><span>${t("stat1")}</span></div><div><b>180+</b><span>${t("stat2")}</span></div><div><b>20+</b><span>${t("stat3")}</span></div><div><b>4</b><span>${t("stat4")}</span></div></div>`,
      `<h2>${t("pf_programs")}</h2><div class="cols3">${[1, 2, 3].map((k) => `<div class="card"><h3>${t("tabs")[k]}</h3><ul class="plain">${names(k)}</ul></div>`).join("")}</div>`,
      `<h2>${t("pf_serve")}</h2><div class="grid cards">${cards(t("au"), (s) => `<div class="card"><h3>${s[0]}</h3><p>${s[1]}</p></div>`)}</div>`,
      `<h2>${t("pf_deliver")}</h2><div class="grid cards">${cards(t("cy"), (s) => `<div class="card"><div class="big">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`)}</div><p class="sub">${t("md_note")}</p>`,
      `<h2>${t("pf_trust")}</h2><div class="grid cards">${trustCards(c)}</div>`,
      `<h2>${t("pf_start")}</h2><ol class="timeline open-all">${t("steps").map((s, n) => `<li class="open"><h3>${String(n + 1).padStart(2, "0")} · ${s[0]}</h3><p>${s[1]}</p></li>`).join("")}</ol>`,
      `<h2>${t("pf_contact")}</h2><div class="hero-cta"><a class="btn" href="/universities">${t("n_uni")}</a><a class="btn" href="/companies">${t("n_comp")}</a><a class="btn" href="/students">${t("n_stu")}</a></div><p class="contact"><a href="mailto:${c.CONFIG.email}">${c.CONFIG.email}</a> · <a href="${c.CONFIG.website}" rel="noopener">instanteg.com</a></p>`,
    ];
    fill("#deck", slides.map((s, n) => `<section class="slide${n === 0 ? " first" : ""}" id="s${n}"><div class="slide-in reveal">${s}</div></section>`).join(""));
    fill("#dots", slides.map((_, n) => `<button type="button" data-go="${n}" aria-label="${n + 1}"></button>`).join(""));
    const deck = c.$("#deck"), secs = c.$$(".slide");
    const seen = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return; cur = secs.indexOf(en.target);
      en.target.querySelector(".reveal").classList.add("in");
      c.$$("#dots button").forEach((b, n) => b.classList.toggle("on", n === cur));
    }), { root: deck, threshold: 0.55 });
    secs.forEach((s) => seen.observe(s));
  },
};
let cur = 0;

/* ======================= PRESS ======================= */
const pressState = { len: "short" };
const press = {
  title: "title_press",
  cta: { href: "#contact", key: "foot_contact" },
  init(c) {
    document.addEventListener("click", async (e) => {
      const b = e.target.closest(".chip[data-len]");
      if (b) { pressState.len = b.dataset.len; c.rerender(); return; }
      const cp = e.target.closest("[data-copy]"); if (!cp) return;
      const text = cp.dataset.copy === "boiler" ? c.t("pz_" + pressState.len) : cp.dataset.copy;
      try { await navigator.clipboard.writeText(text); const o = cp.textContent; cp.textContent = c.t("pz_copied"); setTimeout(() => { cp.textContent = o; }, 1600); } catch (err) { prompt("", text); }
    });
  },
  render(c) {
    const t = c.t;
    fill("#lenChips", chip("len", "short", t("pz_short_label"), pressState.len === "short") + chip("len", "long", t("pz_long_label"), pressState.len === "long"));
    fill("#boiler", `<p class="quote">${t("pz_" + pressState.len)}</p><button type="button" class="btn small" data-copy="boiler">${t("pz_copy")}</button>`);
    fill("#facts", t("pz_facts").map((f) => `<div class="fact"><span>${f[0]}</span><b>${f[1]}</b></div>`).join(""));
    fill("#angles", t("pz_angles").map((a) => `<li>${a}</li>`).join(""));
    fill("#assets", `<div class="asset"><span class="logo-img lg"></span><a class="btn small" href="/logo.jpg" download="instant-logo.jpg">${t("pz_dl")}</a></div>
      <div class="asset"><span class="swatch"></span><div><b>${t("pz_color")}</b><p>#1751B9</p></div><button type="button" class="btn small outline" data-copy="#1751B9">${t("pz_copy")}</button></div>`);
    fill("#mediaMail", `<a class="btn" href="mailto:${c.CONFIG.pressEmail}?subject=Media%20enquiry">${c.CONFIG.pressEmail}</a>`);
  },
};

/* ======================= TRACKS (standalone modules) ======================= */
const tkState = { lvl: "all", q: "" };
const tkQuery = new URLSearchParams(location.search);
const tkSlug = tkQuery.get("t");
const getPick = (c) => {
  const url = (tkQuery.get("pick") || "").split(",").filter(Boolean);
  const saved = (c.store.get("pick") || "").split(",").filter(Boolean);
  return new Set((url.length ? url : saved).filter((s) => bySlug(s)));
};
const tracks = {
  title: "title_tracks",
  cta: { href: "#request", key: "cta_book" },
  init(c) {
    let pick = getPick(c);
    const save = () => c.store.set("pick", [...pick].join(","));
    const flash = (el, key) => { const o = el.textContent; el.textContent = c.t(key); setTimeout(() => { el.textContent = o; }, 1600); };
    const copy = async (el, text) => { try { await navigator.clipboard.writeText(text); flash(el, "tk_copied"); } catch (e) { prompt("", text); } };
    const nameOf = (s) => bySlug(s)[c.lang][0];
    const link = (qs) => location.origin + "/tracks" + qs + (c.lang === "ar" ? (qs ? "&" : "?") + "lang=ar" : "");
    const one = (m) => `${m[c.lang][0]}\n${m[c.lang][1]}\n\n${c.t("tk_areas")}:\n${(m.full ? m.areas[c.lang].map((a) => a[0]) : m.areas[c.lang]).map((a) => "- " + a).join("\n")}\n\n${link("?t=" + m.slug)}`;
    c.pick = () => pick;
    document.addEventListener("click", (e) => {
      const el = e.target.closest("button,.chip"); if (!el) return;
      if (el.dataset.lvl) { tkState.lvl = el.dataset.lvl; c.rerender(); return; }
      if (el.dataset.add) { const s = el.dataset.add; pick.has(s) ? pick.delete(s) : pick.add(s); save(); c.rerender(); return; }
      if (el.id === "pkClear") { pick.clear(); save(); c.rerender(); return; }
      if (el.id === "pkSum") { copy(el, [...pick].map((s) => "• " + nameOf(s)).join("\n") + "\n\n" + link("?pick=" + [...pick].join(","))); return; }
      if (el.id === "pkLink") { copy(el, link("?pick=" + [...pick].join(","))); return; }
      if (el.id === "tkPrint") { window.print(); return; }
      if (el.id === "tkShare") { copy(el, link("?t=" + tkSlug)); return; }
      if (el.id === "tkOne") { copy(el, one(bySlug(tkSlug))); }
    });
    document.addEventListener("input", (e) => { if (e.target.id === "tkQ") { tkState.q = e.target.value.toLowerCase(); c.renderGrid(); } });
    c.$("#tkForm").addEventListener("submit", (e) => {
      e.preventDefault(); const f = e.target;
      const mods = [...pick].map((s) => bySlug(s).en[0]).join(", ");
      c.sendForm(f, { name: f.name.value, organization: f.company.value, email: f.email.value, phone: f.phone.value, contacting_as: T.en.tk_whos[+f.who.value], modules: mods || "(none selected)", notes: f.notes.value }, "Module request — " + (mods || f.company.value));
    });
  },
  render(c) {
    const t = c.t, pick = c.pick(), i = c.lang === "ar" ? 1 : 0;
    const m = tkSlug && bySlug(tkSlug);
    c.$("#catalog").hidden = !!tkSlug; c.$("#tkHero").hidden = !!tkSlug; c.$("#detail").hidden = !tkSlug;
    c.renderGrid = () => {
      const list = MODS.filter((x) => (tkState.lvl === "all" || (tkState.lvl === "adv") === x.adv) && (!tkState.q || (x.en.join(" ") + x.ar.join(" ")).toLowerCase().includes(tkState.q)));
      fill("#tkGrid", list.map((x) => `<div class="card tilt${pick.has(x.slug) ? " sel" : ""}"><div class="tags"><span class="tag">${x.adv ? t("tk_lvl_adv") : t("tk_lvl_std")}</span></div><h3>${x[c.lang][0]}</h3><p>${x[c.lang][1]}</p><div class="row"><a class="btn small outline" href="/tracks?t=${x.slug}">${t("tk_open")}</a><button type="button" class="btn small" data-add="${x.slug}" aria-pressed="${pick.has(x.slug)}">${pick.has(x.slug) ? t("tk_added") : t("tk_add")}</button></div></div>`).join(""));
    };
    fill("#tkLevel", [["all", t("tk_all")], ["std", t("tk_lvl_std")], ["adv", t("tk_lvl_adv")]].map(([k, v]) => chip("lvl", k, v, k === tkState.lvl)).join(""));
    c.$("#tkQ").placeholder = t("tk_search"); c.$("#tkQ").setAttribute("aria-label", t("tk_search"));
    c.renderGrid();
    if (tkSlug) {
      document.title = (m ? m[c.lang][0] : t("title_tracks")) + " — INSTANT";
      if (!m) fill("#detail", `<p>${t("tk_notfound")}</p><a class="btn" href="/tracks">${t("tk_back")}</a>`);
      else {
        const tags = m.d.map((k) => `<span class="tag">${DEPT_TAG[k][i]}</span>`).join("") + m.team.map((k) => `<span class="tag">${t("teams")[k]}</span>`).join("");
        const areas = m.full ? `<div class="grid cards">${m.areas[c.lang].map((a, n) => simple(a, n)).join("")}</div>` : `<ul class="plain">${m.areas[c.lang].map((a) => `<li>${a}</li>`).join("")}</ul>`;
        fill("#detail", `<a class="back" href="/tracks">${t("tk_back")}</a>
          <h2>${m[c.lang][0]}</h2><p class="lead">${m[c.lang][1]}</p>
          <div class="tags">${tags}${m.custom ? `<span class="tag">${t("custom")}</span>` : ""}<span class="tag">${t("tk_level")}: ${m.adv ? t("tk_lvl_adv") : t("tk_lvl_std")}</span></div>
          <h3>${m.full ? t("tk_modules") : t("tk_areas")}</h3>${areas}
          <h3>${t("tk_how_title")}</h3><ul class="plain">${t("tk_how").map((x) => `<li>${x}</li>`).join("")}</ul>
          <p class="fine">${t("tk_note")}</p><p class="fine">${t("tk_standalone")}</p>
          <div class="row"><button type="button" class="btn" data-add="${m.slug}">${pick.has(m.slug) ? t("tk_added") : t("tk_add")}</button><a class="btn outline" href="#request">${t("tk_request")}</a><button type="button" class="btn outline" id="tkOne">${t("tk_copy_one")}</button><button type="button" class="btn outline" id="tkShare">${t("tk_share")}</button><button type="button" class="btn outline" id="tkPrint">${t("tk_print")}</button></div>`);
      }
    }
    const bar = c.$("#pickbar");
    bar.hidden = !pick.size;
    bar.innerHTML = `<b>${pick.size} ${t("tk_count")}</b><span class="names">${[...pick].map((s) => bySlug(s)[c.lang][0]).join(" · ")}</span><button type="button" class="btn small outline" id="pkSum">${t("tk_copy_sum")}</button><button type="button" class="btn small outline" id="pkLink">${t("tk_copy_link")}</button><a class="btn small" href="#request">${t("tk_request")}</a><button type="button" class="btn small ghost" id="pkClear">${t("tk_clear")}</button>`;
    c.$("#tkSel").textContent = pick.size ? [...pick].map((s) => bySlug(s)[c.lang][0]).join(", ") : t("tk_none");
    const w = c.$("#tkWho"), v = w.value; w.innerHTML = t("tk_whos").map((x, n) => `<option value="${n}">${x}</option>`).join(""); w.value = v || "0";
  },
};

export const pages = { hub, universities, companies, students, b2b, deal, build, profile, press, tracks };
