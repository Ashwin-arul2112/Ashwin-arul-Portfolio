import { cssColor } from "@/lib/colors";
import { glyph } from "@/lib/scramble";

/**
 * A screen of character cells that can cover or uncover the page.
 * paint(1) covers everything, paint(0) is clear; in between, cells switch in a
 * ragged diagonal, with live characters along the edge.
 */
export function createVeil(canvas) {
  const ctx = canvas.getContext("2d");
  let cells = [];
  let cell = { w: 0, h: 0 };

  const setup = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    const cols = Math.ceil(window.innerWidth / 17);
    cell.w = canvas.width / cols;
    cell.h = cell.w * 1.75;
    const rows = Math.ceil(canvas.height / cell.h);
    ctx.font = `600 ${cell.w * 1.6}px ${getComputedStyle(canvas).fontFamily}`;
    ctx.textBaseline = "top";
    cells = Array.from({ length: cols * rows }, (_, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const along = (c / cols + r / rows) / 2;
      return { x: c * cell.w, y: r * cell.h, at: 0.1 + along * 0.6 + Math.random() * 0.2 };
    });
  };

  const paint = (amount) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = cssColor("screen");
    if (amount >= 1) {
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }
    const edge = [];
    for (const one of cells) {
      const depth = amount - one.at;
      if (depth <= 0) continue;
      ctx.fillRect(one.x - 0.5, one.y - 0.5, cell.w + 1, cell.h + 1);
      if (depth < 0.14) edge.push(one);
    }
    ctx.fillStyle = cssColor("accent");
    for (const one of edge) ctx.fillText(glyph(), one.x, one.y);
  };

  return { setup, paint };
}
