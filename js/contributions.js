// GitHub contributions as pond cells: one small tile per day, one column per week, Sunday at the
// top, sized like the koi's own cells and with no glyphs. Quiet days are faint water cells that
// shimmer; busy days are koi-grey; the busiest are kohaku orange. Step through the last five
// calendar years with the arrows; each year fades in from the left.
// Data: data/contributions.json (date -> count, private included), written by scripts/fetch-contributions.py.

const WEEKS = 53;
const DAY = 864e5;
const YEARS = 5;
const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// one calendar year as 53 week columns of 7 days; days outside the year, or after today, are null
function daysOf(year, counts, today) {
  const jan1 = new Date(year, 0, 1);
  const start = new Date(jan1.getTime() - jan1.getDay() * DAY);
  return Array.from({ length: WEEKS * 7 }, (_, i) => {
    const date = new Date(start.getTime() + i * DAY);
    if (date.getFullYear() !== year || date > today) return null;
    return { date, n: counts[key(date)] || 0 };
  });
}

// levels by quartile of the busy days, as GitHub does, so a year of heavy private work still has shape
let cuts = [1, 2, 3];
const level = (n) => (n === 0 ? 0 : n <= cuts[0] ? 1 : n <= cuts[1] ? 2 : n <= cuts[2] ? 3 : 4);
function setCuts(years) {
  const all = Object.values(years).flatMap((y) => Object.values(y)).sort((a, b) => a - b);
  if (all.length) cuts = [0.25, 0.5, 0.75].map((q) => all[Math.floor(q * (all.length - 1))]);
}

export async function renderContributions(root, { reduce }) {
  let data;
  try {
    data = (await (await fetch("data/contributions.json")).json()).years;
  } catch {
    root.hidden = true; // no data, no strip
    return;
  }
  setCuts(data);

  const today = new Date();
  const last = today.getFullYear();
  let year = last;
  let days = [];
  const grid = root.querySelector(".contrib-grid");
  const cap = root.querySelector(".contrib-cap");
  const label = root.querySelector(".contrib-year");
  const prev = root.querySelector('[data-step="-1"]');
  const next = root.querySelector('[data-step="1"]');
  let base = "";

  function draw() {
    days = daysOf(year, data[year] || {}, today);
    const total = days.reduce((s, d) => s + (d ? d.n : 0), 0);
    base = `${total.toLocaleString("en-GB")} contributions in ${year}`;
    cap.textContent = base;
    label.textContent = year;
    grid.setAttribute("aria-label", `${base}. A calendar of daily GitHub activity.`);
    prev.setAttribute("aria-disabled", String(year <= last - YEARS + 1));
    next.setAttribute("aria-disabled", String(year >= last));
    grid.innerHTML = days
      .map((d, i) =>
        d
          ? `<i class="k-tile c${level(d.n)}" data-i="${i}" style="--d:${(-Math.random() * 6).toFixed(1)}s;transition-delay:${Math.floor(i / 7) * 16}ms"></i>`
          : `<i class="k-tile c-none"></i>`
      )
      .join("");
    // the columns fade in from the left
    if (reduce) return grid.classList.add("is-in");
    grid.classList.remove("is-in");
    void grid.offsetWidth;
    requestAnimationFrame(() => grid.classList.add("is-in"));
  }

  function step(by) {
    const to = year + by;
    if (to > last || to < last - YEARS + 1) return;
    year = to;
    draw();
  }
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));

  grid.addEventListener("pointerover", (e) => {
    const t = e.target.closest("[data-i]");
    if (!t) return;
    const d = days[+t.dataset.i];
    cap.textContent = `${d.n} contribution${d.n === 1 ? "" : "s"} · ${fmt.format(d.date)}`;
  });
  grid.addEventListener("pointerleave", () => (cap.textContent = base));

  // first draw: wait until the strip scrolls into view, so the fade-in is seen
  if (reduce) return draw();
  label.textContent = year;
  prev.setAttribute("aria-disabled", "false");
  next.setAttribute("aria-disabled", "true");
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    draw();
  }, { threshold: 0.2 }).observe(root);
}
