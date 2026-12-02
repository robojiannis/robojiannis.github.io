import { createAsciiReveal } from "./vendor/ascii-reveal.js";

const ROLE = { tpm: "Technical Product Manager", hop: "Head of Product", ops: "Operations" };
const SHORT = { ...ROLE, tpm: "Technical PM" };
const KIND = { game: "Game", web: "Web", app: "App" };
const kindLabel = (p) => KIND[p.kind] || "Studio"; // Honig is the company, not a product
// Old ?role= values from earlier CVs and links.
const OLD_ROLE = { technical: "tpm", solutions: "tpm", programming: "tpm", product: "hop", lead: "hop", management: "hop", production: "ops" };
const LIMIT = 5;

const data = window.PORTFOLIO;
const byId = new Map(data.projects.map((p) => [p.id, p]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cardsEl = document.getElementById("cards");
const ledeEl = document.getElementById("lede-role");
const rowsEl = document.getElementById("rows");
const countEl = document.getElementById("more-count");
const moreBtn = document.getElementById("more-toggle");
const tableHead = document.getElementById("table-head");

const state = { role: "all", kind: "all", open: null, showAll: false, picks: [] };

function parseQuery() {
  const params = new URLSearchParams(location.search);
  const raw = params.get("role") || params.get("seat") || "all";
  state.role = (ROLE[raw] ? raw : OLD_ROLE[raw]) || "all";
  const kind = params.get("type");
  state.kind = KIND[kind] ? kind : "all";
  // ?show= from CV links picks the selected projects, in order.
  const show = String(params.get("show") || "").split(",").map((s) => s.trim()).filter((id) => byId.has(id));
  state.picks = [...new Set(show)];
}

function writeQuery() {
  const url = new URL(location.href);
  url.searchParams.delete("seat");
  if (state.role === "all") url.searchParams.delete("role");
  else url.searchParams.set("role", state.role);
  if (state.kind === "all") url.searchParams.delete("type");
  else url.searchParams.set("type", state.kind);
  history.replaceState({}, "", url);
}

const esc = (v) =>
  String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const matches = (p) => state.kind === "all" || p.kind === state.kind;
const view = () => data.views[state.role];
const leads = () => (state.picks.length ? state.picks : view().leads);

// Email is assembled here so the address is not sitting in the HTML for scrapers.
const EMAIL = ["robojiannis", "gmail.com"].join("@");
function actions() {
  const cv = view().cv;
  const cvLinks = cv
    ? Object.entries(cv).map(([lang, href], i) =>
        `<a class="btn${i ? " btn-quiet" : ""}" href="${encodeURI(href)}" download aria-label="${ROLE[state.role]} CV, PDF, ${lang}">${i ? lang : `Download CV · ${lang}`}</a>`).join("")
    : `<a class="btn" href="https://www.linkedin.com/in/jiannissotiropoulos/" rel="noreferrer">LinkedIn</a>`;
  return `<a class="btn btn-primary" href="mailto:${EMAIL}">Email me</a>${cvLinks}`;
}

function details(p, withYears) {
  const c = p.card;
  const part = (label, text) => (text ? `<div><h4 class="label">${label}</h4><p>${esc(text)}</p></div>` : "");
  const awards = p.awardTags !== null && p.awards; // Notruf's "awards" line is reach, not an award
  const press = (p.press || []).slice(0, 2)
    .map((q) => `<blockquote><p>“${esc(q.quote)}”</p><cite>${esc(q.source)}</cite></blockquote>`).join("");
  const partners = p.partners && p.partners.length ? p.partners.join(", ") : "";
  return `<div class="details">${part("Impact", c.impact)}${part("What I did", c.did)}${part("The product", c.story)}${
    withYears ? `<div><h4 class="label">Years</h4><p>${esc(p.years)}</p></div>` : ""}${
    partners ? `<div class="span2"><h4 class="label">Partners</h4><p>${esc(partners)}</p></div>` : ""}${
    awards ? `<div class="wide"><h4 class="label">Awards</h4><p>${esc(awards)}</p></div>` : ""}${
    press ? `<div class="wide press"><h4 class="label">Press</h4>${press}</div>` : ""}</div>`;
}

// Open: the video plays. Closed: the poster shows, and the video plays on hover (see below).
function media(p, open) {
  const v = p.visual;
  if (v && v.kind === "video")
    return open && !reduceMotion
      ? `<video class="media" src="${v.src}" poster="${v.poster}" autoplay muted loop playsinline></video>`
      : `<video class="media" src="${v.src}" poster="${v.poster}" preload="none" muted loop playsinline></video>`;
  if (v) return `<img class="media" src="${v.src}" alt=""${v.pos ? ` style="object-position:${v.pos}"` : ""} />`;
  return p.card.tile ? `<div class="media tile"><pre aria-hidden="true">${esc(p.card.tile)}</pre></div>` : "";
}

function card(p) {
  const c = p.card;
  const open = state.open === p.id;
  return `<article class="card${open ? " is-open" : ""}" data-id="${p.id}">
    <div class="thumb">${media(p, open)}</div>
    <div class="card-body scrim">
      <div class="card-title"><h3>${esc(p.name)}</h3></div>
      <p class="card-meta">${kindLabel(p)} · ${esc(p.years)}</p>
      ${c.stat ? `<p class="card-stat"><b>${esc(c.stat)}</b>${esc(c.statLabel)}</p>` : c.title ? `<p class="card-stat">${esc(c.title)}</p>` : ""}
      <p class="card-role">${esc(c.role || p.outcome)}</p>
      <button type="button" class="linkbtn toggle" data-id="${p.id}" aria-expanded="${open}" aria-label="${open ? "Close" : "Details"}: ${esc(p.name)}">${open ? "Close" : "Details"}</button>
    </div>
    ${open ? details(p) : ""}
  </article>`;
}

function row(p) {
  const open = state.open === p.id;
  return `<div class="row${open ? " is-open" : ""}" data-id="${p.id}">
    <button type="button" class="row-line toggle" data-id="${p.id}" aria-expanded="${open}">
      <span class="row-name">${esc(p.name)}</span>
      <span class="row-type">${kindLabel(p)}</span>
      <span class="row-role">${p.roles.map((r) => SHORT[r]).join(" · ")}</span>
      <span class="row-partners">${p.partners && p.partners.length ? esc(p.partners.join(" · ")) : "—"}</span>
      <span>${esc(p.outcome)}</span>
    </button>
    ${open ? `<div class="row-panel">${media(p, true)}${details(p, true)}</div>` : ""}
  </div>`;
}

function render() {
  const lead = leads();
  const rest = data.projects
    .filter((p) => !lead.includes(p.id))
    .sort((a, b) => b.yearSort - a.yearSort || b.yearStart - a.yearStart);
  const matching = rest.filter(matches);

  ledeEl.textContent = view().lede;
  document.querySelectorAll("[data-actions]").forEach((el) => (el.innerHTML = actions()));
  cardsEl.innerHTML = lead.map((id) => card(byId.get(id))).join("");
  rowsEl.innerHTML = matching.length
    ? (state.showAll ? matching : matching.slice(0, LIMIT)).map(row).join("")
    : `<p class="empty">Every ${KIND[state.kind].toLowerCase()} project is already in Selected work above.</p>`;
  countEl.textContent = `${matching.length} more project${matching.length === 1 ? "" : "s"}`;
  tableHead.hidden = !matching.length;
  moreBtn.hidden = matching.length <= LIMIT;
  moreBtn.textContent = state.showAll ? "Show fewer" : `Show all ${matching.length}`;
  document.querySelectorAll("[data-role]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.role === state.role)));
  document.querySelectorAll("[data-type]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.type === state.kind)));
}

// ascii-reveal, stacked: one block at a time, top to bottom. A block waits for its image or video,
// so the media decodes in with real pixels; the blocks below wait their turn.
const frame = document.getElementById("frame");
const reveal = createAsciiReveal(frame, { preset: "decode", lazy: false });
const STEP = 90;
const MEDIA_WAIT = 3000; // a slow or broken file must not hold up the rest of the page
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const once = (el, ...events) => new Promise((r) => events.forEach((ev) => el.addEventListener(ev, r, { once: true })));
function loaded(m) {
  if (m.tagName === "VIDEO") {
    if (m.autoplay) return m.readyState >= 2 ? null : once(m, "loadeddata", "error");
    const poster = new Image(); // a closed video shows only its poster
    poster.src = m.poster;
    return poster.decode().catch(() => {});
  }
  return m.complete && m.naturalWidth ? null : m.decode().catch(() => {});
}
function mediaReady(el) {
  const waits = [...el.querySelectorAll("img, video")].map(loaded).filter(Boolean);
  return waits.length ? Promise.race([Promise.all(waits), sleep(MEDIA_WAIT)]) : null;
}
let queue = Promise.resolve();
function stack(els) {
  for (const el of els) {
    const ready = mediaReady(el); // start loading now; only the reveal waits its turn
    queue = queue
      .then(() => ready)
      .then(() => {
        el.inert = false;
        if (el.isConnected) reveal.reveal({ within: el, origin: "top-left" });
        return sleep(STEP);
      });
  }
}
// For content that just appeared: hide it at once, then stack it.
function decode(els) {
  els = [...els].filter(Boolean);
  els.forEach((el) => {
    el.inert = true; // hidden text must not take focus
    reveal.hide({ within: el, instant: true });
  });
  stack(els);
}
// The first screen (header, claim, hero) is never hidden; the decode is spent on the work below it.
const BLOCKS = ".work > .section-title, .card, .more-head, .table-head, .row, #more-toggle, .closing, .foot > div";
// Below the fold, blocks join the stack as they scroll in, in page order.
const io = new IntersectionObserver((entries) => {
  const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
  shown.forEach((el) => io.unobserve(el));
  stack(shown.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)));
});

document.addEventListener("click", (e) => {
  const toggle = e.target.closest(".toggle");
  if (toggle) {
    const id = toggle.dataset.id;
    state.open = state.open === id ? null : id;
    render();
    const box = document.querySelector(`[data-id="${id}"]:not(button)`);
    document.querySelector(`.toggle[data-id="${id}"]`)?.focus({ preventScroll: true });
    if (state.open) decode(box.classList.contains("card") ? [box.querySelector(".thumb"), box.querySelector(".details")] : [box.querySelector(".row-panel")]);
    return;
  }
  const pick = e.target.closest("[data-role], [data-type]");
  if (!pick) return;
  if (pick.dataset.type) state.kind = pick.dataset.type;
  else {
    state.role = pick.dataset.role;
    state.picks = []; // an explicit switch beats ?show= from an old link
    state.open = null;
  }
  state.showAll = false;
  writeQuery();
  render(); // swapped in place, never hidden again
});

moreBtn.addEventListener("click", () => {
  state.showAll = !state.showAll;
  render();
  if (state.showAll) decode(rowsEl.querySelectorAll(".row:nth-child(n+6)"));
});

// Hover previews (mouse only): a card plays its own thumbnail; a table row shows a small floating clip.
if (matchMedia("(hover: hover)").matches && !reduceMotion) {
  document.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".card:not(.is-open)");
    const thumb = card?.querySelector("video.media");
    if (thumb && thumb.paused) thumb.play().catch(() => {});
    const row = e.target.closest(".row:not(.is-open)");
    const v = row && byId.get(row.dataset.id).visual;
    if (v && !row.querySelector(".peek"))
      row.insertAdjacentHTML(
        "beforeend",
        `<div class="peek" aria-hidden="true">${
          v.kind === "video"
            ? `<video src="${v.src}" poster="${v.poster}" autoplay muted loop playsinline></video>`
            : `<img src="${v.src}" alt="" />`
        }</div>`
      );
  });
  document.addEventListener("mouseout", (e) => {
    const left = (sel) => {
      const el = e.target.closest(sel);
      return el && !el.contains(e.relatedTarget) ? el : null;
    };
    left(".card")?.querySelector("video.media:not([autoplay])")?.pause();
    left(".row")?.querySelector(".peek")?.remove();
  });
}

// The figures count up from 0 once, when the page opens.
const nums = [...document.querySelectorAll("#facts [data-count]")];
const showNum = (b, n) => (b.textContent = `${b.dataset.prefix || ""}${n}${b.dataset.suffix || ""}`);
if (!reduceMotion) nums.forEach((b) => showNum(b, 0));
function countUp() {
  if (reduceMotion) return;
  const start = performance.now();
  const tick = (now) => {
    const k = Math.min(1, (now - start) / 1400);
    nums.forEach((b) => showNum(b, Math.round(+b.dataset.count * (1 - Math.pow(1 - k, 4)))));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ascii-koi: the pond behind the page, in the page’s own colours.
const canvas = document.getElementById("pond");
// The pond is simulated larger than the screen and drawn scaled down: smaller koi, more of them.
const POND_SCALE = 1.5;
const claimEl = document.getElementById("claim");
const pond = window.AsciiKoi.createPond({
  canvas,
  most: 14,
  dpr: () => Math.min(devicePixelRatio || 1, 2) / POND_SCALE,
  reduce: reduceMotion,
  // koiLight is the plain fish's body: a muted grey-green, so the school stays in the background
  palette: () => ({ water: "#0b1f25", ink: "#eee8dc", accent: "#e8784f", koiLight: "#6e7e7c", koiDark: "#3a3632", dark: true }),
  // the koi fade under the claim's letters, which take on their colour instead (in pond pixels)
  dim: () => {
    const r = claimEl.getBoundingClientRect();
    if (!r.width || r.bottom < 0) return null;
    return { left: r.left * POND_SCALE, right: r.right * POND_SCALE, top: r.top * POND_SCALE, bottom: r.bottom * POND_SCALE };
  },
});
const fit = () => pond.size(innerWidth * POND_SCALE, innerHeight * POND_SCALE);
fit();
pond.start(); // with reduce set, it draws one still frame
// Same pond, different fish: every koi plain and muted, and one (the first, always in the pond) solid orange.
// shortcut: reaches into the vendored pond's fish objects; if the library changes its markings model, move this into createPond.
pond.fish.forEach((f, i) => {
  f.colour = "course";
  f.marks = i === 0 ? { red: [{ s: 0.38, v: 0, rs: 0.6, rv: 1 }], black: [] } : { red: [], black: [] };
});

// The claim: three words-groups drawn in character cells; they wrap as the column narrows.
const LINES = ["Three ponds.", "One", "fish."];
const look = {
  tint: (x, y) => pond.tint(x * POND_SCALE, y * POND_SCALE),
  light: (x, y) => pond.light(x * POND_SCALE, y * POND_SCALE),
};
const claimSize = () => {
  const w = claimEl.parentElement.clientWidth;
  // "Three ponds." is the widest line, about 5.3em in Instrument Serif
  const px = Math.min(innerWidth < 720 ? 112 : 184, w / 5.6);
  const cw = Math.max(3, Math.round(px / 27));
  return { px: Math.round(px), cw, ch: Math.round(cw * 1.3), maxW: w };
};
const marks = LINES.map((text, i) => {
  const c = document.createElement("canvas");
  c.className = "claim-line";
  c.setAttribute("aria-hidden", "true");
  claimEl.append(c);
  if (!i) claimEl.insertAdjacentHTML("beforeend", `<i class="claim-br" aria-hidden="true"></i>`);
  return window.AsciiKoi.AsciiMark(c, () => {
    const z = claimSize();
    return { text, font: `400 ${z.px}px "Instrument Serif", Georgia, serif`, cw: z.cw, ch: z.ch, maxW: z.maxW, edge: true, glow: 1 };
  }, look);
});
claimEl.querySelectorAll("canvas[id]").forEach((c) => c.remove()); // the static placeholders
const clock = () => performance.now() / 1000;
const buildClaim = () => Promise.all(marks.map((m, i) => m.build(reduceMotion ? clock() - 10 : clock() + i * 0.25)));
let claimSeen = true, lastDraw = 0;
new IntersectionObserver(([e]) => (claimSeen = e.isIntersecting)).observe(claimEl);
function drawClaim(now) {
  if (!reduceMotion) requestAnimationFrame(drawClaim);
  // the letters redraw at about 15 fps, like a sign; the koi under them move at full rate
  if (!claimSeen || now - lastDraw < 66) return;
  lastDraw = now;
  marks.forEach((m) => m.draw(now / 1000));
}
buildClaim().then(() => requestAnimationFrame(drawClaim));

let resizeTimer = 0;
addEventListener("resize", () => {
  fit();
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => buildClaim().then(() => reduceMotion && drawClaim(performance.now() + 1e5)), 120);
});

addEventListener("popstate", () => {
  parseQuery();
  render();
});
parseQuery();
render();
countUp();
frame.querySelectorAll(BLOCKS).forEach((el) => {
  el.inert = true;
  Promise.resolve(reveal.hide({ within: el, instant: true })).then(() => io.observe(el));
});
