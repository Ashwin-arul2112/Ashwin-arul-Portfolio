"use client";

import { useEffect, useRef } from "react";
import { PORTRAIT } from "@/lib/portrait";
import { MOTION } from "@/lib/gsap";
import { cssColor } from "@/lib/colors";
import { glyph } from "@/lib/scramble";
import { useExperience } from "@/components/Experience";

const RAMP = " .`:-~=+*oahk#W@";
const ROWS = PORTRAIT.length;
const COLS = PORTRAIT[0].length;
const CELLS = PORTRAIT.flatMap((row, r) =>
  [...row].flatMap((digit, c) => {
    const level = parseInt(digit, 16);
    return level ? [{ r, c, level }] : [];
  })
);
const REACH = 9; // how many columns around the pointer get disturbed
const SCALE = 0.92; // share of the window the portrait fills, standing on its bottom edge
const RAIN_SECONDS = 2.2;
const BIG = 3; // characters of the rain behind are this many cells wide
// Move into light tones sooner so facial detail survives the small character grid.
const STOPS = [[0, "screen"], [0.38, "accent"], [1, "text"]];

const channels = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim().split(/\s+/).map(Number);

function makeRamp() {
  const stops = STOPS.map(([at, name]) => [at, channels(name)]);
  return (u) => {
    const k = stops.findIndex(([at]) => at >= u);
    if (k <= 0) return `rgb(${stops[0][1].join(" ")})`;
    const [a, from] = stops[k - 1];
    const [b, to] = stops[k];
    const t = (u - a) / (b - a);
    return `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * t)).join(" ")})`;
  };
}

/**
 * The profile photo as live text, standing in front of falling characters.
 * It rains into place, then shimmers, and scrambles under the pointer.
 */
export default function AsciiPortrait() {
  const { ready } = useExperience();
  const canvas = useRef(null);

  useEffect(() => {
    if (!ready) return;
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const animate = window.matchMedia(MOTION).matches;
    // Every column falls at its own pace.
    const delays = Array.from({ length: COLS }, () => Math.random() * 0.9);
    const pointer = { c: -99, r: -99 };
    let cell = 0;
    let left = 0; // where the portrait starts
    let top = 0;
    let family = "";
    let streams = [];
    let settled = null; // the finished portrait, drawn once
    let backs = [];
    let rainTones = [];
    let tones = [];
    let frame = 0;
    let visible = false;
    let started = 0;
    let last = 0;

    const portraitFont = () => `500 ${cell * 1.55}px ${family}`;

    const setup = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      cell = SCALE * Math.min(el.width / COLS, el.height / (ROWS * 2));
      left = (el.width - cell * COLS) / 2;
      top = el.height - cell * ROWS * 2;
      family = getComputedStyle(el).fontFamily;
      const columns = Math.ceil(el.width / (cell * BIG));
      streams = Array.from({ length: columns }, (_, i) => ({
        x: i * cell * BIG,
        speed: 4 + Math.random() * 9, // rows per second
        offset: Math.random() * 60,
        chars: Array.from({ length: 60 }, glyph),
      }));
      ctx.textBaseline = "top";
      const ramp = makeRamp();
      // Lift shadows without turning the shirt into a solid white block.
      // Background shading stays softer than the glyphs to preserve their texture.
      backs = Array.from({ length: 16 }, (_, i) => ramp(0.58 * (i / 15) ** 0.7));
      tones = Array.from({ length: 16 }, (_, i) => ramp(0.12 + 0.88 * (i / 15) ** 0.7));
      rainTones = Array.from({ length: 12 }, (_, i) => cssColor("accent", 0.2 * (1 - i / 12)));
      settled = document.createElement("canvas");
      settled.width = el.width;
      settled.height = el.height;
      const still = settled.getContext("2d");
      still.font = portraitFont();
      still.textBaseline = "top";
      for (const one of CELLS) put(still, one, RAMP[one.level]);
    };

    // One character on a shaded cell; the shade is what makes the face readable.
    const put = (g, { r, c, level }, char, tone = tones[level]) => {
      const x = left + c * cell;
      const y = top + r * cell * 2;
      g.fillStyle = backs[level];
      g.fillRect(x, y, cell + 0.5, cell * 2 + 0.5);
      g.fillStyle = tone;
      g.fillText(char, x, y);
    };

    const isEmpty = (x, y) => {
      const c = Math.floor((x - left) / cell);
      const r = Math.floor((y - top) / (cell * 2));
      return (PORTRAIT[r]?.[c] ?? "0") === "0";
    };

    const drawRain = (seconds) => {
      const size = cell * BIG;
      const step = size * 2;
      const rows = Math.ceil(el.height / step);
      const trail = Math.round(rows * 0.7);
      ctx.font = `500 ${size * 1.5}px ${family}`;
      for (const { x, speed, offset, chars } of streams) {
        const head = Math.floor(seconds * speed + offset) % (rows + trail);
        for (let r = Math.max(0, head - trail); r <= Math.min(head, rows); r++) {
          const y = r * step;
          if (!isEmpty(x, y) || !isEmpty(x + size, y) || !isEmpty(x, y + step) || !isEmpty(x + size, y + step)) continue;
          ctx.fillStyle = rainTones[Math.min(11, Math.floor(((head - r) / trail) * 12))];
          ctx.fillText(chars[r % chars.length], x, y);
        }
      }
    };

    const draw = (seconds) => {
      ctx.clearRect(0, 0, el.width, el.height);
      drawRain(seconds);
      const time = animate ? seconds : 1e3;
      if (time > RAIN_SECONDS) {
        ctx.drawImage(settled, 0, 0);
        if (!animate) return;
        ctx.font = portraitFont();
        for (let i = 0; i < 30; i++) {
          put(ctx, CELLS[Math.floor(Math.random() * CELLS.length)], glyph());
        }
        if (pointer.c < -REACH) return;
        for (const one of CELLS) {
          const distance = Math.hypot(one.c - pointer.c, (one.r - pointer.r) * 2);
          if (distance < REACH && Math.random() > distance / REACH) put(ctx, one, glyph(), tones[15]);
        }
        return;
      }
      ctx.font = portraitFont();
      for (const one of CELLS) {
        const depth = (time - delays[one.c]) * 70 - one.r; // how long ago the edge passed
        if (depth < 0) continue;
        if (depth < 9) put(ctx, one, glyph(), depth < 1.5 ? tones[15] : tones[10]);
        else put(ctx, one, RAMP[one.level]);
      }
    };

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 55) return; // a terminal's pace, and easy on the battery
      if (!settled) return;
      last = now;
      started ||= now;
      draw((now - started) / 1000);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && animate) frame = requestAnimationFrame(loop);
    };
    const refresh = () => {
      if (!el.clientWidth || !el.clientHeight) return;
      setup();
      draw(started ? 1e3 : 0);
    };

    const onMove = (event) => {
      const r = el.getBoundingClientRect();
      const scale = el.width / r.width;
      pointer.c = ((event.clientX - r.left) * scale - left) / cell;
      pointer.r = ((event.clientY - r.top) * scale - top) / (cell * 2);
    };
    const onLeave = () => {
      pointer.c = -99;
    };

    const resize = new ResizeObserver(refresh);
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const theme = new MutationObserver(refresh);
    const zone = el.parentElement;
    document.fonts.ready.then(refresh);
    resize.observe(el);
    onScreen.observe(el);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    zone.addEventListener("pointermove", onMove, { passive: true });
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      theme.disconnect();
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, [ready]);

  return (
    <canvas
      ref={canvas}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
