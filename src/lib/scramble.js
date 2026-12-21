import { gsap } from "@/lib/gsap";

const GLYPHS = "!<>-_\\/[]{}=+*^?#%&$01";
export const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

/**
 * Tween that decodes `text` inside `el`: characters flicker, then lock from
 * left to right. Spaces and line breaks stay, so nothing reflows.
 */
export function decode(el, text, vars = {}) {
  const columns = Math.max(...text.split("\n").map((line) => line.length));
  const state = { at: 0 };
  let last = -1;
  const draw = () => {
    const step = Math.floor(state.at * 40);
    if (step === last) return;
    last = step;
    const edge = state.at * (columns + 12);
    let column = 0;
    let out = "";
    for (const char of text) {
      if (char === "\n") {
        column = 0;
        out += char;
        continue;
      }
      out += char === " " || column < edge - 12 ? char : column < edge ? glyph() : " ";
      column += 1;
    }
    el.textContent = state.at === 1 ? text : out;
  };
  return gsap.to(state, { at: 1, duration: 1, ease: "none", onStart: draw, onUpdate: draw, ...vars });
}

/** Tween that types `text` into `el`, one character at a time. */
export function type(el, text, vars = {}) {
  const state = { at: 0 };
  return gsap.to(state, {
    at: text.length,
    duration: text.length * 0.035,
    ease: "none",
    onUpdate: () => {
      el.textContent = text.slice(0, Math.round(state.at));
    },
    ...vars,
  });
}
