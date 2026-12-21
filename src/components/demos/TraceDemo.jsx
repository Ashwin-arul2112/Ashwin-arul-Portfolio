"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cssColor } from "@/lib/colors";

const LETTERS = ["அ", "ஆ", "இ", "க", "ம"];
const GRID = 120; // the score is measured on a small copy of the drawing

/** Trace a Tamil letter; the score is how much of its shape you covered. */
export default function TraceDemo() {
  const canvas = useRef(null);
  const drawing = useRef({ strokes: 0, last: null, mask: null, trail: null });
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(null);
  const letter = LETTERS[index];

  const reset = useCallback(async () => {
    const el = canvas.current;
    if (!el?.clientWidth) return; // not on screen yet
    const family = getComputedStyle(el).fontFamily;
    await document.fonts.load(`500 100px ${family}`, letter).catch(() => {});

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    el.width = el.clientWidth * ratio;
    el.height = el.clientHeight * ratio;

    const write = (ctx, width, height, fill) => {
      let size = height * 0.72;
      ctx.font = `500 ${size}px ${family}`;
      size *= Math.min(1, (width * 0.8) / ctx.measureText(letter).width);
      ctx.font = `500 ${size}px ${family}`;
      const box = ctx.measureText(letter);
      ctx.fillStyle = fill;
      ctx.fillText(
        letter,
        (width - box.width) / 2,
        (height + box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2
      );
    };

    const ctx = el.getContext("2d");
    write(ctx, el.width, el.height, cssColor("accent", 0.28));

    const small = () => {
      const copy = document.createElement("canvas");
      copy.width = GRID;
      copy.height = Math.round((GRID * el.height) / el.width);
      return copy.getContext("2d", { willReadFrequently: true });
    };
    const mask = small();
    write(mask, mask.canvas.width, mask.canvas.height, "#000");
    drawing.current = { strokes: 0, last: null, mask, trail: small() };
    setScore(null);
  }, [letter]);

  useEffect(() => {
    let width = 0;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry.contentRect.width) return; // hidden: keep the drawing
      if (Math.abs(entry.contentRect.width - width) < 2) return;
      width = entry.contentRect.width;
      reset();
    });
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, [reset]);

  const at = (event) => {
    const r = canvas.current.getBoundingClientRect();
    return [(event.clientX - r.left) / r.width, (event.clientY - r.top) / r.height];
  };

  const line = (ctx, from, to, color, thickness) => {
    const { width, height } = ctx.canvas;
    ctx.strokeStyle = color;
    ctx.lineWidth = width * thickness;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(from[0] * width, from[1] * height);
    ctx.lineTo(to[0] * width, to[1] * height);
    ctx.stroke();
  };

  const draw = (event) => {
    const d = drawing.current;
    if (!d.last) return;
    const point = at(event);
    line(canvas.current.getContext("2d"), d.last, point, cssColor(d.strokes % 2 ? "text" : "accent"), 0.035);
    line(d.trail, d.last, point, "#000", 0.06);
    d.last = point;
  };

  const down = (event) => {
    if (!drawing.current.trail || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current.last = at(event);
    draw(event);
  };

  const up = () => {
    const d = drawing.current;
    if (!d.last) return;
    d.last = null;
    d.strokes += 1;
    const { width, height } = d.mask.canvas;
    const want = d.mask.getImageData(0, 0, width, height).data;
    const have = d.trail.getImageData(0, 0, width, height).data;
    let total = 0;
    let covered = 0;
    for (let i = 3; i < want.length; i += 4) {
      if (want[i] < 128) continue;
      total += 1;
      if (have[i] > 100) covered += 1;
    }
    setScore(total ? Math.round((covered / total) * 100) : 0);
  };

  const message =
    score === null
      ? "Draw over the letter"
      : score < 60
        ? `${score}% traced, keep going`
        : score < 90
          ? `${score}% traced, nearly there`
          : `${score}% traced, well done`;

  return (
    <div className="flex h-full flex-col">
      <canvas
        ref={canvas}
        onPointerDown={down}
        onPointerMove={draw}
        onPointerUp={up}
        onPointerCancel={up}
        data-gestures
        role="img"
        aria-label={`Drawing pad showing the Tamil letter ${letter}`}
        className="min-h-0 w-full flex-1 cursor-crosshair touch-none font-tamil"
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-accent/50 px-4 py-3">
        <p className="font-medium" role="status">
          {message}
        </p>
        <div className="demo-actions grid w-full grid-cols-[auto_1fr] gap-2 sm:flex sm:w-auto">
          <button type="button" onClick={reset} className="btn btn-small">
            Clear
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % LETTERS.length)}
            className="btn btn-small btn-solid"
          >
            Next letter
          </button>
        </div>
      </div>
    </div>
  );
}
