"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { glyph } from "@/lib/scramble";
import { useExperience } from "@/components/Experience";

/**
 * Character art with several frames. When `index` changes, the characters that
 * differ scramble into the new frame from the ground up.
 */
export default function MorphArt({ frames, index, label }) {
  const { ready } = useExperience();
  const art = useRef(null);
  const shown = useRef(null);

  const { pages, cols, rows } = useMemo(() => {
    const width = Math.max(...frames.flat().map((line) => line.length));
    const height = Math.max(...frames.map((frame) => frame.length));
    return {
      cols: width,
      rows: height,
      pages: frames.map((frame) =>
        Array.from({ length: height }, (_, r) => (frame[r] ?? "").padEnd(width)).join("\n")
      ),
    };
  }, [frames]);

  useGSAP(
    () => {
      if (!ready) return;
      const to = pages[index];
      const from = shown.current ?? to.replace(/[^\n]/g, " ");
      shown.current = to;
      gsap.matchMedia().add(MOTION, () => {
        const el = art.current;
        const when = Array.from({ length: to.length }, (_, i) => {
          const row = Math.floor(i / (cols + 1));
          return 0.12 + (1 - row / rows) * 0.55 + Math.random() * 0.3;
        });
        const state = { at: 0 };
        const draw = () => {
          let out = "";
          for (let i = 0; i < to.length; i++) {
            if (from[i] === to[i] || state.at >= when[i]) out += to[i];
            else out += state.at > when[i] - 0.12 ? glyph() : from[i];
          }
          el.textContent = out;
        };
        draw();
        gsap.to(state, { at: 1, duration: 1.3, delay: 0.1, ease: "none", onUpdate: draw });
        return () => {
          el.textContent = to;
        };
      });
    },
    { dependencies: [index, ready, pages], revertOnUpdate: true }
  );

  return (
    <div className="fit-box" role="img" aria-label={label}>
      <pre ref={art} className="fit-art glow" style={{ "--cols": cols, "--rows": rows }}>
        {pages[index]}
      </pre>
    </div>
  );
}
