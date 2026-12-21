"use client";

import Link from "next/link";
import { useRef } from "react";
import { BANNERS } from "@/lib/ascii";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { roomById, stepHref } from "@/lib/journey";
import { decode, type } from "@/lib/scramble";
import { useExperience } from "@/components/Experience";

/**
 * The frame every room shares: a question (or command), the room's name in
 * blocks, the text of the current step on the left and something to look at or
 * play with on the right. Wrap each step's parts in <Step>.
 */
export default function Room({ id, step = 0, steps, stage, children }) {
  const { ready } = useExperience();
  const root = useRef(null);
  const art = useRef(null);
  const room = roomById(id);
  const banner = BANNERS[id.toUpperCase()];
  const text = banner.join("\n");

  /* the name of the room decodes once, as you walk in */
  useGSAP(
    () => {
      if (!ready) return;
      gsap.matchMedia().add(MOTION, () => {
        const el = art.current;
        decode(el, text, { duration: 1, delay: 0.25 });
        const asked = gsap.utils.toArray("[data-type]");
        const lines = asked.map((line) => line.textContent);
        asked.forEach((line, i) => {
          line.textContent = "";
          type(line, lines[i], { delay: 0.2 });
        });
        return () => {
          el.textContent = text;
          asked.forEach((line, i) => {
            line.textContent = lines[i];
          });
        };
      });
    },
    { scope: root, dependencies: [ready] }
  );

  /* each step prints line by line */
  useGSAP(
    () => {
      if (!ready || !steps) return;
      gsap.matchMedia().add(MOTION, () => {
        gsap.from("[data-step]:not([hidden]) [data-line]", {
          autoAlpha: 0,
          duration: 0.01,
          stagger: 0.07,
          delay: 0.15,
        });
      });
    },
    { scope: root, dependencies: [step, steps, ready], revertOnUpdate: true }
  );

  return (
    <section
      ref={root}
      aria-labelledby="room-title"
      className="room gutter grid content-start gap-x-[4vw] gap-y-8 lg:grid-cols-[1fr_1.2fr] lg:content-normal lg:items-center"
    >
      <div className="min-w-0">
        <p className="mb-3 min-h-[1.65em]" aria-hidden="true">
          <span className="only-simple font-bold" data-type>
            {room.ask}
          </span>
          <span className="only-tech text-dim">
            <span className="text-accent">guest@ashwin:~$</span>{" "}
            <span data-type>{room.command}</span>
          </span>
        </p>
        <h1 id="room-title" className="sr-only">
          {room.title}
        </h1>
        <div className="art-box" aria-hidden="true">
          <pre
            ref={art}
            className="art glow [--max:11px] lg:[--max:clamp(10px,1.9svh,20px)]"
            style={{ "--cols": Math.max(...banner.map((line) => line.length)) }}
          >
            {text}
          </pre>
        </div>

        {steps && (
          <ol className="mt-5 flex flex-wrap gap-2" aria-label="Steps">
            {steps.map((name, i) => (
              <li key={name}>
                <Link
                  href={stepHref(room.path, i)}
                  aria-label={`${i + 1}. ${name}`}
                  aria-current={i === step ? "step" : undefined}
                  className={`grid h-11 w-11 place-items-center border border-accent font-bold ${
                    i === step
                      ? "bg-accent text-screen"
                      : i < step
                        ? "bg-accent/25 text-text"
                        : "text-accent hover:bg-accent/20"
                  }`}
                >
                  {i + 1}
                </Link>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-5" aria-live={steps ? "polite" : undefined}>
          {children}
        </div>
      </div>

      <div className="min-w-0">{stage}</div>
    </section>
  );
}

/** Shown only while its step is the current one. */
export function Step({ when, className = "", children }) {
  return (
    <div data-step hidden={!when} className={className}>
      {children}
    </div>
  );
}
