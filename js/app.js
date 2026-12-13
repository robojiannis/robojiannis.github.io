import { createAsciiReveal } from "./vendor/ascii-reveal.js";
import { asciiSelect } from "./ascii-select.js?v=6";
import { renderContributions } from "./contributions.js?v=5";

const ROLE = { tpm: "Tech PM", hop: "Product", ops: "Operations", games: "Games" };
const SHORT = { ...ROLE };
const KIND = { game: "Game", web: "Web", app: "App" };
// Old ?role= values from earlier CVs and links.
const OLD_ROLE = { technical: "tpm", solutions: "tpm", programming: "tpm", product: "hop", lead: "hop", management: "hop", production: "ops" };

const data = window.PORTFOLIO;
const byId = new Map(data.projects.map((p) => [p.id, p]));
// ?type=banner[&lang=de]: a 1584x396 profile banner (name, the role's claim, koi swimming; space freezes it); see css .banner
const LANG_DE = new URLSearchParams(location.search).get("lang") === "de";
if (LANG_DE) document.documentElement.lang = "de";
const BANNER = document.documentElement.classList.contains("banner");
const BANNER_W = 1584, BANNER_H = 396;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ledeEl = document.getElementById("lede-role");
const factsEl = document.getElementById("facts");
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
// ?role=games is a URL-only pick: these projects, with no entry in the role dropdown.
const GAMES_PICK = new Set(["whether", "lost-glitches", "el-hijo", "richard-the-stork", "movie-creator", "obstgarten", "milli"]);
const matches = (p) =>
  (!state.roles.length || state.roles.some((r) => (r === "games" ? GAMES_PICK.has(p.id) : p.roles.includes(r)))) && (!state.kinds.length || state.kinds.includes(p.kind));
// The hero speaks to one role only when exactly one is picked; otherwise it is the neutral default.
const viewKey = () => (state.roles.length === 1 ? state.roles[0] : "all");
const view = () => data.views[viewKey()];

// Email is assembled here so the address is not sitting in the HTML for scrapers.
const EMAIL = ["robojiannis", "gmail.com"].join("@");
// Email me and LinkedIn in every view: no CV downloads (the cv entries in data.js are unused).
function actions() {
  return `<a class="btn btn-primary" href="mailto:${EMAIL}">Email me</a><a class="btn" href="https://www.linkedin.com/in/jiannissotiropoulos/" rel="noreferrer">LinkedIn</a>`;
}

// The detail view, as on the earlier site: story, responsibilities, scale & impact and press
// on the left, the visual on the right.
function paras(text, kicker) {
  const parts = String(text || "").split(/\n\n+/).map((t) => t.trim()).filter(Boolean);
  return parts
    .map((t, i) => (i === 0 && kicker ? `<p><span class="kicker">${kicker}</span><br>${esc(t)}</p>` : `<p>${esc(t)}</p>`))
    .join("");
}
function visual(p) {
  const v = p.visual;
  if (!v) return "";
  return v.kind === "video"
    ? `<div class="visual"><video muted loop playsinline preload="metadata" poster="${v.poster}" src="${v.src}"></video></div>`
    : `<div class="visual"><img src="${v.src}" alt=""${v.pos ? ` style="object-position:${v.pos}"` : ""}></div>`;
}

// A text field is either one string or { all, tpm, ops, hop }: pick the active view's text,
// falling back to "all".
function pick(val) {
  if (val && typeof val === "object") return val[viewKey()] ?? val.all ?? "";
  return val;
}

function row(p) {
  const v = p.visual;
  const roles = p.roleTag || p.roles.map((r) => SHORT[r]).join(" · ");
  const partners = p.partners && p.partners.length ? p.partners.join(" · ") : "";
  const impact = p.impact !== undefined ? pick(p.impact) : [pick(p.scopeNote), pick(p.result), pick(p.awards)].filter(Boolean).join("\n\n");
  const press = (p.press || []).map((q) => `<blockquote><p>${esc(q.quote)}</p><cite>${esc(q.source)}</cite></blockquote>`).join("");
  return `<article class="row" data-id="${p.id}" data-video="${v && v.kind === "video" ? v.src : ""}" data-image="${v && v.kind !== "video" ? v.src : ""}" data-poster="${v ? v.poster || v.src : ""}">
    <button type="button" class="row-line" aria-expanded="false">
      <span class="name-cell scrim scrim-tight">
        <span class="proj-name">${esc(p.name)}</span>
        <span class="row-years">${esc(p.years)}</span>
        <span class="row-meta">${esc([KIND[p.kind], roles].join(" · "))}</span>
      </span>
      <span class="muted scrim scrim-tight">${KIND[p.kind]}</span>
      <span class="muted scrim scrim-tight">${roles}</span>
      <span class="muted scrim scrim-tight">${partners ? esc(partners) : "—"}</span>
      <span class="muted scrim scrim-tight">${esc(p.outcome)}</span>
    </button>
    <div class="panel">
      <div class="panel-inner">
        <div class="panel-body">
          <div class="panel-copy">
            <div class="story">${paras(p.story, "Story")}</div>
            ${paras(pick(p.responsibilities), "Responsibilities")}
            ${impact ? paras(impact, "Scale &amp; impact") : ""}
            ${press ? `<div class="clippings">${press}</div>` : ""}
          </div>
          ${visual(p)}
        </div>
      </div>
    </div>
    <span class="row-rule" aria-hidden="true"></span>
  </article>`;
}

// One table of every project that matches both filters, newest first; none is highlighted.
function render() {
  const matching = data.projects
    .filter(matches)
    // In the TPM view the Lead Developer projects go last; otherwise newest first.
    .sort((a, b) => (viewKey() === "tpm" ? !!a.roleTag - !!b.roleTag : 0) || b.yearSort - a.yearSort || b.yearStart - a.yearStart);

  const [sub, subEm] = view().sub;
  subEl.innerHTML = `${esc(sub)} <em>${esc(subEm)}</em>`;
  const [bSub, bSubEm] = (BANNER && LANG_DE && view().subDe) || view().sub;
  document.getElementById("banner-sub").innerHTML = `${esc(bSub)} <em>${esc(bSubEm)}</em>`;
  // "Honig Studios" links to the studio's site, as whether.games does in the same paragraph
  factsEl.innerHTML = view().facts
    .map(([n, pre, suf, text]) => `<li class="scrim scrim-tight"><b data-count="${n}" data-prefix="${pre}" data-suffix="${suf}">${pre}${n}${suf}</b><span>${esc(text)}</span></li>`)
    .join("");
  ledeEl.innerHTML = esc(view().lede).replace("Honig Studios", `<a href="https://honigstudios.github.io/" target="_blank" rel="noopener noreferrer">Honig Studios</a>`);
  document.querySelectorAll("[data-actions]").forEach((el) => (el.innerHTML = actions()));
  hideHover(true); // the card lives inside a row; take it out before the rows are replaced
  rowsEl.innerHTML = matching.length
    ? matching.map(row).join("")
    : `<p class="empty">No projects match these filters.</p>`;
  countEl.textContent = `${matching.length} featured project${matching.length === 1 ? "" : "s"}`;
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
// The first screen (header, claim, hero) is never hidden; the decode is spent on the work below it.
const BLOCKS = ".more-head, .table-head, .row, .closing, .foot > div";
// Below the fold, blocks join the stack as they scroll in, in page order.
const io = new IntersectionObserver((entries) => {
  const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target);
  shown.forEach((el) => io.unobserve(el));
  stack(shown.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)));
});

// Open and close in place (no re-render), so the panel can slide.
function closeAll() {
  state.open = null;
  rowsEl.querySelectorAll(".row.is-open").forEach((r) => {
    r.classList.remove("is-open");
    r.querySelector(".row-line").setAttribute("aria-expanded", "false");
    const video = r.querySelector(".visual video");
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  });
}
rowsEl.addEventListener("click", (e) => {
  const button = e.target.closest(".row-line");
  if (!button) return;
  const r = button.closest(".row");
  const already = state.open === r.dataset.id;
  hideHover(true);
  closeAll();
  if (already) {
    r.classList.add("just-closed"); // keep the years hidden until the pointer leaves
    r.classList.remove("is-peek");
    return;
  }
  state.open = r.dataset.id;
  r.classList.add("is-open");
  r.classList.remove("is-peek", "just-closed");
  button.setAttribute("aria-expanded", "true");
  if (!reduceMotion) r.querySelector(".visual video")?.play().catch(() => {});
  r.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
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

// Hover (desktop): the row shows its years, and its visual rises from under the row's bottom line.
// One card is shared; it is moved into the hovered row, under that row's rule.
const hoverSlot = document.getElementById("hover-slot");
const hoverCard = document.getElementById("hover-card");
const hoverVideo = hoverCard.querySelector("video");
const hoverImage = hoverCard.querySelector("img");
let hoverRow = null;
let hideTimer = 0;
function clearHoverMedia() {
  hoverVideo.pause();
  hoverVideo.removeAttribute("src");
  hoverVideo.removeAttribute("poster");
  hoverVideo.load();
  hoverImage.removeAttribute("src");
  hoverCard.classList.remove("is-video", "is-image");
}
function showHover(r) {
  if (matchMedia("(max-width: 860px)").matches || r.classList.contains("is-open")) return;
  const { video, image, poster } = r.dataset;
  if (!video && !image) return;
  clearTimeout(hideTimer);
  if (hoverRow && hoverRow !== r) hoverRow.classList.remove("has-hover");
  hoverRow = r;
  r.classList.add("has-hover");
  r.appendChild(hoverSlot);
  r.appendChild(r.querySelector(".row-rule")); // the rule stays drawn over the card
  clearHoverMedia();
  if (video) {
    hoverCard.classList.add("is-video");
    hoverVideo.poster = poster;
    hoverVideo.src = video;
  } else {
    hoverCard.classList.add("is-image");
    hoverImage.src = image;
  }
  hoverSlot.hidden = false;
  hoverCard.classList.remove("is-on");
  void hoverCard.offsetWidth;
  if (video && !reduceMotion) hoverVideo.play().catch(() => {});
  requestAnimationFrame(() => hoverCard.classList.add("is-on"));
}
function hideHover(immediate) {
  hoverCard.classList.remove("is-on");
  hoverVideo.pause();
  const from = hoverRow;
  hoverRow = null;
  const hide = () => {
    if (hoverCard.classList.contains("is-on")) {
      if (from && from !== hoverRow) from.classList.remove("has-hover");
      return;
    }
    from?.classList.remove("has-hover");
    hoverSlot.hidden = true;
    clearHoverMedia();
    document.body.appendChild(hoverSlot);
  };
  clearTimeout(hideTimer);
  if (immediate) hide();
  else hideTimer = setTimeout(hide, 1100); // the card sinks back under the line first
}
rowsEl.addEventListener("mouseover", (e) => {
  const r = e.target.closest(".row");
  if (!r || r.contains(e.relatedTarget)) return;
  if (!r.classList.contains("is-open") && !r.classList.contains("just-closed")) r.classList.add("is-peek");
  showHover(r);
});
rowsEl.addEventListener("mouseout", (e) => {
  const r = e.target.closest(".row");
  if (!r || r.contains(e.relatedTarget)) return;
  r.classList.remove("is-peek", "just-closed");
  hideHover();
});

// The figures count up from 0 once, when the page opens.
const showNum = (b, n) => (b.textContent = `${b.dataset.prefix || ""}${n}${b.dataset.suffix || ""}`);
function countUp() {
  const nums = [...document.querySelectorAll("#facts [data-count]")];
  if (!reduceMotion) nums.forEach((b) => showNum(b, 0));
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
// Banner koi heads as fractions of the stage; the first (the kohaku) is bottom right, the rest are spread clear of each other.
const BANNER_SPOTS = [[0.92, 0.8], [0.08, 0.9], [0.32, 0.92], [0.55, 0.66], [0.84, 0.22]];
const pond = window.AsciiKoi.createPond({
  canvas,
  most: BANNER ? BANNER_SPOTS.length : 14,
  water: 2, // the pond is drawn at 2/3 scale, so its water texture needs more strength to read
  dpr: () => Math.min(devicePixelRatio || 1, 2) / POND_SCALE,
  reduce: reduceMotion,
  // koiLight is the plain fish's body: a muted grey-green, so the school stays in the background
  // dot is the water's texture (caustics, sparkles, wakes): the reference's cream, independent of the muted fish
  palette: () => (BANNER
    ? { water: "#ffffff", ink: "#10181b", accent: "#e8784f", koiLight: "#b4bfbd", koiDark: "#3a3632", dot: "#10181b", dark: false }
    : { water: "#0b1f25", ink: "#eee8dc", accent: "#e8784f", koiLight: "#6e7e7c", koiDark: "#3a3632", dot: "#ece6da", dark: true }),
  dimPad: 8,
  dimFloor: 0.12,
  dim: () => {
    const out = [];
    for (const el of document.querySelectorAll(".scrim, .filters, .contrib-grid")) {
      const rg = document.createRange();
      rg.selectNodeContents(el);
      for (const r of rg.getClientRects()) {
        if (r.width < 2 || r.bottom < 0 || r.top > innerHeight) continue;
        out.push({ left: r.left * POND_SCALE, right: r.right * POND_SCALE, top: r.top * POND_SCALE, bottom: r.bottom * POND_SCALE });
      }
    }
    return out;
  },
  // koi fade under each text line of every .scrim group, the filters and the contribution grid (soft edges, no box); the claim keeps its own glow
});
// The 1584x396 stage is scaled to the window's width, so any window shows the whole banner.
const bannerScale = () => document.documentElement.style.setProperty("--bs", innerWidth / BANNER_W);
if (BANNER) bannerScale();
const fit = () => (BANNER ? pond.size(BANNER_W * POND_SCALE, BANNER_H * POND_SCALE) : pond.size(innerWidth * POND_SCALE, innerHeight * POND_SCALE));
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
// shortcut: moves the heads straight in the vendored pond's fish objects (nx, ny are fractions of its size); fine for a still frame.
if (BANNER) pond.fish.forEach((f, i) => BANNER_SPOTS[i] && ([f.nx, f.ny] = BANNER_SPOTS[i]));
// Keep the kohaku koi on screen: the pond wraps a koi that swims off an edge, so when this one nears
// an edge it is given a point near the middle to swim to (the library's own seek steering).
const star = pond.fish[0];
// In the banner it stays in the right part: x 0.72 to 0.96 of the stage.
const KEEP = BANNER ? { x0: 0.72, x1: 0.96, y0: 0.18, y1: 0.85, tx: 0.78, tw: 0.12, ty: 0.3, th: 0.4 } : { x0: 0.14, x1: 0.86, y0: 0.14, y1: 0.86, tx: 0.3, tw: 0.4, ty: 0.3, th: 0.4 };
if (!reduceMotion)
  setInterval(() => {
    if (star.seekUntil > pond.time) return;
    if (star.nx > KEEP.x0 && star.nx < KEEP.x1 && star.ny > KEEP.y0 && star.ny < KEEP.y1) return;
    const w = (BANNER ? BANNER_W : innerWidth) * POND_SCALE, h = (BANNER ? BANNER_H : innerHeight) * POND_SCALE;
    star.seekX = w * (KEEP.tx + Math.random() * KEEP.tw);
    star.seekY = h * (KEEP.ty + Math.random() * KEEP.th);
    star.seekFrom = pond.time;
    star.seekUntil = pond.time + 6;
  }, 250);

// The claim: three words-groups drawn in character cells; they wrap as the column narrows.
const LINES = BANNER ? ["Jiannis Sotiropoulos"] : ["Three ponds.", "One", "fish."];
const look = {
  tint: (x, y) => pond.tint(x * POND_SCALE, y * POND_SCALE),
  light: (x, y) => pond.light(x * POND_SCALE, y * POND_SCALE),
};
const claimSize = () => {
  const w = claimEl.parentElement.clientWidth;
  // "Three ponds." is the widest line, about 5.3em in Instrument Serif
  const px = BANNER ? 150 : Math.min(innerWidth < 720 ? 112 : 184, w / 5.6);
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
let claimSeen = true, lastDraw = 0, frozen = false;
// Download: the pond, the name and the claim drawn into one 2x PNG (3168 px wide, enough for an A4 header at 300 dpi).
// The claim is HTML text, so it is drawn again with fillText; the soft blur under the name is left out.
function saveBanner() {
  const S = 2, bs = innerWidth / BANNER_W, out = document.createElement("canvas");
  out.width = BANNER_W * S;
  out.height = BANNER_H * S;
  const x = out.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, out.width, out.height);
  x.imageSmoothingQuality = "high";
  x.drawImage(canvas, 0, 0, out.width, out.height);
  for (const c of lineCanvases) {
    const r = c.getBoundingClientRect();
    x.drawImage(c, (r.left / bs) * S, (r.top / bs) * S, (r.width / bs) * S, (r.height / bs) * S);
  }
  const sub = document.getElementById("banner-sub");
  const line = (el, text, r, italic) => {
    const cs = getComputedStyle(el);
    x.font = `${italic ? "italic " : ""}400 ${parseFloat(cs.fontSize) * S}px "Instrument Serif", Georgia, serif`;
    x.fillStyle = cs.color;
    const m = x.measureText(text);
    x.fillText(text, (r.left / bs) * S, ((r.top + r.height / 2) / bs) * S + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
  };
  const em = sub.querySelector("em"), first = document.createRange();
  first.selectNodeContents(sub.firstChild);
  line(sub, sub.firstChild.textContent.trim(), first.getBoundingClientRect(), false);
  line(em, em.textContent, em.getBoundingClientRect(), true);
  out.toBlob((b) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = `jiannis-banner-${viewKey()}-${LANG_DE ? "de" : "en"}.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}
if (BANNER) document.getElementById("banner-save").addEventListener("click", saveBanner);
// Space freezes the banner (koi and letters), and starts it again.
if (BANNER) addEventListener("keydown", (e) => e.code === "Space" && (e.preventDefault(), (frozen = pond.pause())));
new IntersectionObserver(([e]) => (claimSeen = e.isIntersecting)).observe(claimEl);
function drawClaim(now) {
  if (!reduceMotion) requestAnimationFrame(drawClaim);
  // the letters redraw at about 15 fps, like a sign; the koi under them move at full rate
  if (frozen || !claimSeen || now - lastDraw < 66) return;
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
  if (BANNER) bannerScale();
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
renderContributions(document.getElementById("contrib"), { reduce: reduceMotion });
frame.querySelectorAll(BLOCKS).forEach((el) => {
  el.inert = true;
  Promise.resolve(reveal.hide({ within: el, instant: true })).then(() => io.observe(el));
});
