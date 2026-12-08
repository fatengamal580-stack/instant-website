/* Reusable content sections. A page declares <section data-blk="name"> and app.js fills it.
   The same sections are assembled on the fly for private deal links (/d). */
import { P } from "./content.js";
import "./extra.js";
import { MODS } from "./modules.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const head = (c, tk, sk) => `<h2 class="reveal">${c.t(tk)}</h2>${sk ? `<p class="sub">${c.t(sk)}</p>` : ""}`;
const pad = (n) => String(n).padStart(2, "0");
const simple = (s, i) => `<div class="card tilt"><div class="no">${pad(i + 1)}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`;
const grid = (arr, fn) => `<div class="grid cards">${arr.map(fn).join("")}</div>`;
const timeline = (steps) => `<ol class="timeline">${steps.map((s, i) => `<li class="${i === 0 ? "open" : ""}"><h3>${pad(i + 1)} · ${s[0]}</h3><p>${s[1]}</p></li>`).join("")}</ol>`;
const roadmap = (m, lang) => `<ol class="road">${m.areas[lang].map((a) => `<li>${a}</li>`).join("")}</ol>`;

const FAMS = [
  ["AI & Data Science", "Advanced AI", "Data Analysis", "Data Engineering", "AI Automation"],
  ["Cyber Security (SOC)", "Cyber Security (Pen Testing)"],
  ["Network Engineering", "DevOps"],
  ["Full-Stack Development", "Front-End Development", "Back-End .NET", "Back-End Node.js", "Back-End PHP Laravel", "Flutter", "Software Testing"],
  ["UI/UX Design", "INSTANT Start"],
];
const diplomaCard = (c, m, i) => `<div class="card tilt"><div class="no">${pad(i)}</div><h3>${m[c.lang][0]}</h3><p>${m[c.lang][1]}</p><details><summary>${c.t("stu_road")}</summary>${roadmap(m, c.lang)}<p class="fine">${c.t("stu_road_note")}</p></details></div>`;

export const BLOCKS = {
  /* universities */
  cycles: (c) => head(c, "md_title", "md_sub") + grid(c.t("cy"), (s) => `<div class="card tilt"><div class="big">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`),
  services: (c) => head(c, "un_services_title", "un_services_sub") + grid(c.t("un_services"), simple),
  perks: (c) => head(c, "un_perks_title", "un_perks_sub") + grid(c.t("un_perks"), simple),
  usteps: (c) => head(c, "pr_title") + timeline(c.t("steps")),
  /* companies */
  benefits: (c) => head(c, "cb_title", "cb_sub") + grid(c.t("cb"), (s) => `<div class="card tilt"><div class="ico">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`),
  csteps: (c) => head(c, "cp_title") + timeline(c.t("csteps")),
  proof: (c) => head(c, "co_proof_title", "co_proof_sub") + grid(c.t("co_proof"), (s) => `<div class="card tilt partner"><h3>${s[0]}</h3><p>${s[1]}</p></div>`),
  /* B2B */
  ways: (c) => head(c, "b2b_ways_title", "b2b_ways_sub") + grid(c.t("b2b_ways"), simple),
  net: (c) => head(c, "b2b_net_title", "b2b_net_sub") + grid(c.t("b2b_net"), (s) => `<div class="card tilt partner"><span class="tag">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></div>`),
  hack: (c) => `<p class="eyebrow reveal">${c.t("hk_tag")}</p>${head(c, "hk_title")}<p class="sub">${c.t("hk_text")}</p><div class="stats reveal">${c.t("hk_stats").map((s) => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>`,
  bsteps: (c) => head(c, "b2b_steps_title") + timeline(c.t("b2b_steps")),
  /* students */
  journey: (c) => head(c, "stu_journey_title") + grid(c.t("stu_journey"), simple),
  diplomas: (c, seq = 0) => head(c, "stu_dip_title", "stu_dip_sub") + FAMS.map((names, i) => `<h3 class="sec-h" style="margin-top:34px">${c.t("stu_fams")[i]}</h3><div class="grid cards">${names.map((n) => diplomaCard(c, MODS.find((m) => m.en[0] === n), ++seq)).join("")}</div>`).join(""),
  way: (c) => head(c, "stu_way_title") + grid(c.t("stu_way"), simple),
  plus: (c) => `<p class="eyebrow reveal">${c.t("stu_free")}</p>${head(c, "stu_plus_title")}<p class="sub">${c.t("stu_plus_lead")}</p><div class="stats reveal">${c.t("stu_plus_stats").map((s) => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div><div class="chips" style="margin-top:28px">${c.t("stu_plus_why").map((x) => `<span class="tag big-tag">${x}</span>`).join("")}</div>`,
  accred: (c) => head(c, "stu_acc_title", "stu_acc_sub") + grid(c.t("b2b_net").slice(2, 9), (s) => `<div class="card tilt partner"><span class="tag">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p></div>`),
  branches: (c) => head(c, "stu_br_title", "stu_br_sub") + grid(c.t("stu_br"), simple),
  /* shared */
  trust: (c) => head(c, "tr_title", "tr_sub") + grid(c.t("tr"), (s) => `<div class="card tilt"><h3>${s[0]}</h3><p>${s[1]}</p></div>`),
};

/* featured programs (deal links): numbers refer to P[n] */
export const progsBlock = (c, ns) => {
  const list = ns.map((n) => MODS.find((m) => m.n === n)).filter(Boolean);
  return head(c, "dl_prog_title", "dl_prog_sub") + `<div class="grid cards">${list.map((m) => `<div class="card tilt"><div class="no">${pad(m.n)}</div><h3>${m[c.lang][0]}</h3><p>${m[c.lang][1]}</p>${roadmap(m, c.lang)}</div>`).join("")}</div>`;
};

/* deal-link groups: each key becomes one or more full-width sections */
export const GROUPS = {
  uni: ["cycles", "services", "perks", "usteps"],
  co: ["benefits", "csteps", "proof"],
  b2b: ["ways", "net", "hack", "bsteps"],
  stu: ["journey", "diplomas", "plus", "accred"],
  trust: ["trust"],
};
export const GROUP_KEYS = ["uni", "co", "b2b", "stu", "trust"];
export const PROGRAMS = P.map((p) => ({ n: p.n, en: p.en[0], ar: p.ar[0] }));

export function fillBlocks(c) {
  c.$$("[data-blk]").forEach((s) => { const f = BLOCKS[s.dataset.blk]; if (f) s.innerHTML = f(c); });
}
export { esc };
