// A multiselect in the pond's own character cells, drawn like the koi rather than a terminal:
// each checkbox is a tile with a glyph pressed into it in the water's colour. Empty water reads
// ":", a plain grey tile is the row under the pointer, a kohaku-orange tile with "#" is ticked.
// Tiles flicker through noise glyphs and settle, as the claim's letters do; the labels rise
// out of a blur.
// "All" clears the selection. Keyboard: arrows, Home/End, Space/Enter to toggle, Esc or Tab
// to close. Reduced motion: no flicker, no rise.

const NOISE = "/\\|=+*%#@";
let uid = 0;

export function asciiSelect(root, { label, allLabel, options, onChange, reduce }) {
  const id = `dd${++uid}`;
  const items = [{ value: "", text: allLabel }, ...options];
  let selected = [];
  let active = 0;
  let open = false;
  const timers = new Map();

  root.classList.add("dd");
  root.innerHTML = `<span class="label" id="${id}-l">${label}</span>
    <button type="button" class="dd-trigger" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}-l ${id}-v">
      <span class="dd-value" id="${id}-v"></span><span class="k-tile dd-caret" aria-hidden="true">+</span>
    </button>
    <div class="dd-panel" role="listbox" aria-multiselectable="true" aria-labelledby="${id}-l" tabindex="-1" hidden>
      ${items
        .map(
          (o, i) => `<div class="dd-opt" role="option" id="${id}-${i}" data-i="${i}" aria-selected="false"><span class="k-tile dd-box" aria-hidden="true">:</span><span class="dd-text">${o.text}</span></div>`
        )
        .join("")}
    </div>`;

  const trigger = root.querySelector(".dd-trigger");
  const valueEl = root.querySelector(".dd-value");
  const caret = root.querySelector(".dd-caret");
  const panel = root.querySelector(".dd-panel");
  const opts = [...root.querySelectorAll(".dd-opt")];
  const noise = () => NOISE[(Math.random() * NOISE.length) | 0];

  // a cell flickers through noise glyphs, then settles on its own
  function flicker(el, glyph, frames = 4, delay = 0) {
    clearTimeout(timers.get(el));
    if (reduce) {
      el.textContent = glyph;
      return;
    }
    let f = 0;
    const step = () => {
      el.textContent = f < frames ? noise() : glyph;
      el.classList.toggle("is-settling", f < frames);
      if (f++ < frames) timers.set(el, setTimeout(step, 45));
    };
    timers.set(el, setTimeout(step, delay));
  }

  const isOn = (i) => (i === 0 ? selected.length === 0 : selected.includes(items[i].value));
  const summary = () =>
    !selected.length ? allLabel : items.find((o) => o.value === selected[0]).text + (selected.length > 1 ? ` +${selected.length - 1}` : "");

  function paintOption(i, animated) {
    const o = opts[i], on = isOn(i);
    o.setAttribute("aria-selected", String(on));
    o.classList.toggle("is-on", on);
    const box = o.querySelector(".dd-box");
    if (animated) flicker(box, on ? "#" : ":");
    else box.textContent = on ? "#" : ":";
  }
  function setActive(i) {
    active = (i + items.length) % items.length;
    opts.forEach((o, j) => o.classList.toggle("is-active", j === active));
    panel.setAttribute("aria-activedescendant", opts[active].id);
    opts[active].scrollIntoView({ block: "nearest" });
  }

  function toggle(i) {
    const prev = items.map((_, j) => isOn(j));
    if (i === 0) selected = [];
    else {
      const v = items[i].value;
      selected = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
      // keep the order of the list, not the order of clicks
      selected = items.map((o) => o.value).filter((x) => selected.includes(x));
    }
    items.forEach((_, j) => paintOption(j, prev[j] !== isOn(j)));
    valueEl.textContent = summary();
    onChange([...selected]);
  }

  function show(fromKeyboard) {
    if (open) return;
    open = true;
    panel.hidden = false;
    // the box hangs under the trigger; anchored to the right edge instead when it would leave the screen
    root.classList.remove("dd-right");
    panel.style.left = `${trigger.offsetLeft}px`;
    if (panel.getBoundingClientRect().right > innerWidth - 8) {
      panel.style.left = "";
      root.classList.add("dd-right");
    }
    trigger.setAttribute("aria-expanded", "true");
    flicker(caret, "-", 3);
    opts.forEach((o, i) => {
      paintOption(i);
      flicker(o.querySelector(".dd-box"), isOn(i) ? "#" : ":", 4, reduce ? 0 : 60 + i * 50);
      o.style.setProperty("--d", `${i * 50}ms`);
    });
    panel.classList.remove("is-rising");
    void panel.offsetWidth; // restart the rise
    panel.classList.add("is-rising");
    setActive(Math.max(0, items.findIndex((_, i) => isOn(i))));
    // the focus ring is for keyboard users; a click shows the open box itself
    panel.focus({ preventScroll: true, focusVisible: !!fromKeyboard });
  }
  function hide(refocus) {
    if (!open) return;
    open = false;
    panel.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    flicker(caret, "+", 3);
    if (refocus) trigger.focus();
  }

  // detail is 0 when the button is pressed from the keyboard
  trigger.addEventListener("click", (e) => (open ? hide(true) : show(e.detail === 0)));
  trigger.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      show(true);
    }
  });
  panel.addEventListener("keydown", (e) => {
    const keys = {
      ArrowDown: () => setActive(active + 1),
      ArrowUp: () => setActive(active - 1),
      Home: () => setActive(0),
      End: () => setActive(items.length - 1),
      " ": () => toggle(active),
      Enter: () => toggle(active),
      Escape: () => hide(true),
    };
    if (e.key === "Tab") return hide(false);
    if (!keys[e.key]) return;
    e.preventDefault();
    keys[e.key]();
  });
  panel.addEventListener("pointermove", (e) => {
    const o = e.target.closest(".dd-opt");
    if (o && +o.dataset.i !== active) setActive(+o.dataset.i);
  });
  panel.addEventListener("click", (e) => {
    const o = e.target.closest(".dd-opt");
    if (o) toggle(+o.dataset.i);
  });
  document.addEventListener("pointerdown", (e) => open && !root.contains(e.target) && hide(false));

  return {
    // set from outside (URL, back button); no onChange
    set(values) {
      selected = items.map((o) => o.value).filter((v) => v && values.includes(v));
      items.forEach((_, j) => paintOption(j));
      valueEl.textContent = summary();
    },
  };
}
