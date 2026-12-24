"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const photos = [
  ["/Ashwin-arul.jpg", "Ashwin Arul"],
  ["/journey/coast.webp", "Illustration of Ashwin at the beach"],
  ["/journey/horizon.webp", "Ashwin watching the sunset over the sea"],
];

export default function Portraits({ solo }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const still = useReducedMotion();
  function turn(step) {
    setIndex(i => (i + step + photos.length) % photos.length);
  }

  return (
    <div className="portrait" role="group" aria-label="Portraits of Ashwin">
      <div className="prints"
        onTouchStart={e => { start.current = e.touches[0]; }}
        onTouchEnd={e => {
          if (!start.current) return;
          const dx = e.changedTouches[0].clientX - start.current.clientX;
          const dy = e.changedTouches[0].clientY - start.current.clientY;
          if (Math.abs(dx) > Math.max(42, Math.abs(dy))) turn(dx < 0 ? 1 : -1);
          start.current = null;
        }}>
        {photos.map(([src, alt], i) => {
          const depth = (i - index + photos.length) % photos.length;
          return (
            <motion.div key={src} className="print" aria-hidden={depth !== 0}
              initial={false}
              animate={{ rotate: [0, 7, -6][depth], x: ["0%", "5%", "-4%"][depth],
                scale: depth ? .96 : 1, zIndex: 3 - depth }}
              transition={still ? { duration: 0 } : {
                type: "spring", stiffness: 150, damping: 20,
                zIndex: { duration: 0 },
              }}>
              <Image src={src} alt={alt} width={480} height={520} unoptimized={i !== 0} draggable={false} />
              {!solo && i === 0 && (
                <Image className="portrait-art" alt="" width={480} height={520}
                  src="/journey/portrait.webp" unoptimized draggable={false} />
              )}
            </motion.div>
          );
        })}
      </div>
      <div className="print-controls">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous portrait"><ArrowLeft /></button>
        <span aria-live="polite" aria-atomic="true">{index + 1} / {photos.length}</span>
        <button type="button" onClick={() => turn(1)} aria-label="Next portrait"><ArrowRight /></button>
      </div>
    </div>
  );
}
