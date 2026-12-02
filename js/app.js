import { createAsciiReveal } from "./vendor/ascii-reveal.js";
import { asciiSelect } from "./ascii-select.js?v=5";

const ROLE = { tpm: "Technical Product Manager", hop: "Head of Product", ops: "Operations" };
const SHORT = { ...ROLE, tpm: "Technical PM" };
const KIND = { game: "Game", web: "Web", app: "App" };
// Old ?role= values from earlier CVs and links.
const OLD_ROLE = { technical: "tpm", solutions: "tpm", programming: "tpm", product: "hop", lead: "hop", management: "hop", production: "ops" };

const data = window.PORTFOLIO;
const byId = new Map(data.projects.map((p) => [p.id, p]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ledeEl = document.getElementById("lede-role");
const subEl = document.getElementById("sub-role");
const rowsEl = document.getElementById("rows");
const countEl = document.getElementById("more-count");
const tableHead = document.getElementById("table-head");
// Both filters take several values; empty means all. ?role=hop,tpm&type=game
const state = { roles: [], kinds: [], open: null };
const list = (v) => String(v || "").split(",").map((s) => s.trim()).filter(Boolean);

function parseQuery() {
  const params = new URLSearchParams(location.search);
  state.roles = [...new Set(list(params.get("role") || params.get("seat")).map((r) => (ROLE[r] ? r : OLD_ROLE[r])).filter(Boolean))];
  state.kinds = [...new Set(list(params.get("type")).filter((k) => KIND[k]))];
}

function writeQuery() {
  const url = new URL(location.href);
  url.searchParams.delete("seat");
  for (const [key, vals] of [["role", state.roles], ["type", state.kinds]]) {
    if (vals.length) url.searchParams.set(key, vals.join(","));
    else url.searchParams.delete(key);
  }
  history.replaceState({}, "", url.toString().replaceAll("%2C", ","));
}

const esc = (v) =>
  String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const matches = (p) =>
  (!state.roles.length || p.roles.some((r) => state.roles.includes(r))) && (!state.kinds.length || state.kinds.includes(p.kind));
// The hero speaks to one role only when exactly one is picked; otherwise it is the neutral default.
const viewKey = () => (state.roles.length === 1 ? state.roles[0] : "all");
const view = () => data.views[viewKey()];

// Email is assembled here so the address is not sitting in the HTML for scrapers.
const EMAIL = ["robojiannis", "gmail.com"].join("@");
function actions() {
  const cv = view().cv;
  const cvLinks = cv
    ? Object.entries(cv).map(([lang, href], i) =>
        `<a class="btn${i ? " btn-quiet" : ""}" href="${encodeURI(href)}" download aria-label="${ROLE[viewKey()]} CV, PDF, ${lang}">${i ? lang : `Download CV · ${lang}`}</a>`).join("")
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

// An open row plays its video.
function media(p, open) {
  const v = p.visual;
  if (v && v.kind === "video")
    return open && !reduceMotion
      ? `<video class="media" src="${v.src}" poster="${v.poster}" autoplay muted loop playsinline></video>`
      : `<video class="media" src="${v.src}" poster="${v.poster}" preload="none" muted loop playsinline></video>`;
  if (v) return `<img class="media" src="${v.src}" alt=""${v.pos ? ` style="object-position:${v.pos}"` : ""} />`;
  return p.card.tile ? `<div class="media tile"><pre aria-hidden="true">${esc(p.card.tile)}</pre></div>` : "";
}

function row(p) {
  const open = state.open === p.id;
  return `<div class="row${open ? " is-open" : ""}" data-id="${p.id}">
    <button type="button" class="row-line toggle" data-id="${p.id}" aria-expanded="${open}">
      <span class="row-name">${esc(p.name)}</span>
      <span class="row-type">${KIND[p.kind]}</span>
      <span class="row-role">${p.roles.map((r) => SHORT[r]).join(" · ")}</span>
      <span class="row-partners">${p.partners && p.partners.length ? esc(p.partners.join(" · ")) : "—"}</span>
      <span>${esc(p.outcome)}</span>
    </button>
    ${open ? `<div class="row-panel">${media(p, true)}${details(p, true)}</div>` : ""}
  </div>`;
}

// One table of every project that matches both filters, newest first; none is highlighted.
function render() {
  const matching = data.projects
    .filter(matches)
    .sort((a, b) => b.yearSort - a.yearSort || b.yearStart - a.yearStart);

  const [sub, subEm] = view().sub;
  subEl.innerHTML = `${esc(sub)} <em>${esc(subEm)}</em>`;
  ledeEl.textContent = view().lede;
  document.querySelectorAll("[data-actions]").forEach((el) => (el.innerHTML = actions()));
  rowsEl.innerHTML = matching.length
    ? matching.map(row).join("")
    : `<p class="empty">No projects match these filters.</p>`;
  countEl.textContent = `${matching.length} project${matching.length === 1 ? "" : "s"}`;
  tableHead.hidden = !matching.length;
  roleDD.set(state.roles);
  typeDD.set(state.kinds);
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
const BLOCKS = ".more-head, .table-head, .row, .closing, .foot > div";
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
    if (state.open) decode([box.querySelector(".row-panel")]);
    return;
  }
});

// Role also sets the intro, the line under the claim and the CV; both narrow the table.
function filtered() {
  state.open = null;
  writeQuery();
  render(); // swapped in place, never hidden again
}
const roleDD = asciiSelect(document.getElementById("dd-role"), {
  label: "Role", allLabel: "All roles", reduce: reduceMotion,
  options: ["hop", "tpm", "ops"].map((v) => ({ value: v, text: SHORT[v] })),
  onChange: (v) => { state.roles = v; filtered(); },
});
const typeDD = asciiSelect(document.getElementById("dd-type"), {
  label: "Type", allLabel: "All types", reduce: reduceMotion,
  options: Object.entries(KIND).map(([value, text]) => ({ value, text })),
  onChange: (v) => { state.kinds = v; filtered(); },
});

// Hover previews (mouse only): a table row shows a small floating clip.
if (matchMedia("(hover: hover)").matches && !reduceMotion) {
  document.addEventListener("mouseover", (e) => {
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
  // no dim box: the library fades koi under a whole rectangle, which reads as a dark block behind the claim;
  // the letters' own glow is enough to keep them readable
});
const fit = () => pond.size(innerWidth * POND_SCALE, innerHeight * POND_SCALE);
fit();
pond.start(); // with reduce set, it draws one still frame
// One fish: every koi plain and muted, except the first (always in the pond), which keeps its kohaku
// markings (white with red saddles) in the library's bright scheme.
// shortcut: reaches into the vendored pond's fish objects; if the library changes its markings model, move this into createPond.
pond.fish.forEach((f, i) => {
  if (i === 0) f.colour = "vermilion";
  else {
    f.colour = "course";
    f.marks = { red: [], black: [] };
  }
});
// Keep the kohaku koi on screen: the pond wraps a koi that swims off an edge, so when this one nears
// an edge it is given a point near the middle to swim to (the library's own seek steering).
const star = pond.fish[0];
if (!reduceMotion)
  setInterval(() => {
    if (star.seekUntil > pond.time) return;
    if (star.nx > 0.14 && star.nx < 0.86 && star.ny > 0.14 && star.ny < 0.86) return;
    const w = innerWidth * POND_SCALE, h = innerHeight * POND_SCALE;
    star.seekX = w * (0.3 + Math.random() * 0.4);
    star.seekY = h * (0.3 + Math.random() * 0.4);
    star.seekFrom = pond.time;
    star.seekUntil = pond.time + 6;
  }, 250);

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
const lineCanvases = [];
const marks = LINES.map((text, i) => {
  const c = document.createElement("canvas");
  c.className = "claim-line";
  c.setAttribute("aria-hidden", "true");
  claimEl.append(c);
  lineCanvases.push(c);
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
// Koi blur only under the letters: each line gets a backdrop blur whose mask is a softened copy of its own letters.
const VEIL_PAD = 18; // css px of soft edge around the letters
const veils = lineCanvases.map(() => {
  const v = document.createElement("div");
  v.className = "claim-veil";
  v.setAttribute("aria-hidden", "true");
  claimEl.prepend(v);
  return v;
});
function shapeVeils() {
  lineCanvases.forEach((c, i) => {
    const w = parseFloat(c.style.width), h = parseFloat(c.style.height);
    if (!w || !c.width) return;
    const s = 0.25, o = document.createElement("canvas"), P = VEIL_PAD;
    o.width = Math.ceil((w + P * 2) * s);
    o.height = Math.ceil((h + P * 2) * s);
    const x = o.getContext("2d");
    x.filter = "blur(3px)";
    for (let k = 0; k < 3; k++) x.drawImage(c, P * s, P * s, w * s, h * s); // drawn three times to thicken the strokes
    const url = `url(${o.toDataURL()})`;
    Object.assign(veils[i].style, {
      left: `${c.offsetLeft - P}px`, top: `${c.offsetTop - P}px`, width: `${w + P * 2}px`, height: `${h + P * 2}px`,
      maskImage: url, webkitMaskImage: url, visibility: "visible",
    });
  });
}
// the letters settle in about 1.5 s after a build; the mask is taken once they have
const veilAfterBuild = () => setTimeout(shapeVeils, reduceMotion ? 50 : 1800);
buildClaim().then(() => {
  requestAnimationFrame(drawClaim);
  veilAfterBuild();
});

let resizeTimer = 0;
addEventListener("resize", () => {
  fit();
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => buildClaim().then(() => {
    if (reduceMotion) drawClaim(performance.now() + 1e5);
    veilAfterBuild();
  }), 120);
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
