"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CodePatch } from "./Ink";

const photos = [
  ["/Ashwin-arul.jpg", "Ashwin Arul",
    "I’m a developer and designer. I wanted you to meet the person behind the work, so I turned my photos into a story you can flip through."],
  ["/journey/coast.webp", "Illustration of Ashwin at the beach",
    "Away from my desk, give me the keys to my red Royal Enfield and a road that ends at the beach."],
  ["/journey/horizon.webp", "Ashwin watching the sunset over the sea",
    "Some things I’ll always keep. My college laptop is one of them. Every project here started on that keyboard."],
];

export default function Portraits({ solo, heading, children }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const still = useReducedMotion();
  function turn(step) {
    setIndex(i => (i + step + photos.length) % photos.length);
  }

  return (
    <>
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
        <CodePatch />
      </div>
      <div className="print-controls">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous portrait"><ArrowLeft /></button>
        <span aria-live="polite" aria-atomic="true">{index + 1} / {photos.length}</span>
        <button type="button" onClick={() => turn(1)} aria-label="Next portrait"><ArrowRight /></button>
      </div>
    </div>
    <div className="about-intro">
      {heading}
      <div className="about-stage" data-photo={index}>
        <div className="about-bubble" aria-live="polite">
          <svg className="bubble-tail" viewBox="0 0 32 32" aria-hidden="true">
            <rect x="-4" y="12" width="5" height="18" fill="var(--bubble)" />
            <path d="M0 12 30 1 0 30" fill="var(--bubble)" stroke="currentColor"
              strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"
              vectorEffect="non-scaling-stroke" />
          </svg>
          <p key={index}>{photos[index][2]}</p>
        </div>
        <button type="button" onClick={() => turn(1)} aria-label="Next story and portrait">
          <svg viewBox="0 0 160 180" aria-hidden="true">
            <circle cx="87" cy="91" r="69" />
            <path d="M8 42q12-4 17 6 3-11 15-13m-23-14q7-3 12 3 1-8 10-10"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <Image src="/journey/presenter.webp" width={420} height={746} unoptimized
            alt="Ashwin on stage with a headset microphone" />
        </button>
      </div>
      {children}
    </div>
    </>
  );
}
