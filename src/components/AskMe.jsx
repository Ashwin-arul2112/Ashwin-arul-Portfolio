"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { type } from "@/lib/scramble";
import { THEMES } from "@/lib/themes";

const QUESTIONS = [
  {
    ask: "Who are you?",
    answer:
      "I’m Ashwin, a developer. I build the part of a website you see and touch, and I can build the part behind it too.",
    link: ["/about", "See my story"],
  },
  {
    ask: "What have you made?",
    answer:
      "An app that helps children learn Tamil letters, one that locks pictures with a password, and one that spots dangerous links. You can try a bit of each here.",
    link: ["/projects", "Try them"],
  },
  {
    ask: "What can you do?",
    answer:
      "I can take an idea from a drawing to a working website. Pick up my tools and I’ll tell you what each one is for.",
    link: ["/skills", "Play with my tools"],
  },
  {
    ask: "How do I reach you?",
    answer:
      "Send me an email. I’m happy to talk about a project, working together, or just to say hello.",
    link: ["/contact", "Say hello"],
  },
];

/** The terminal for people who don't use terminals: press a question, get an answer. */
export default function AskMe({ actions }) {
  const [current, setCurrent] = useState(null);
  const answer = useRef(null);

  useGSAP(
    () => {
      if (!current) return;
      gsap.matchMedia().add(MOTION, () => {
        const el = answer.current;
        el.textContent = "";
        type(el, current.answer, { duration: current.answer.length * 0.012 });
        return () => {
          el.textContent = current.answer;
        };
      });
    },
    { dependencies: [current], revertOnUpdate: true }
  );

  const recolour = () => {
    const root = document.documentElement;
    const at = THEMES.indexOf(root.dataset.theme ?? THEMES[0]);
    root.setAttribute("data-theme", THEMES[(at + 1) % THEMES.length]);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-5 p-4 pt-6 sm:p-5 sm:pt-7 md:px-7 md:pb-5">
      <div className="sm:min-h-[15em] lg:min-h-0" aria-live="polite">
        {current ? (
          <div key={current.ask}>
            <p className="font-bold text-accent">You: {current.ask}</p>
            {/* the whole answer for screen readers, the typed one for the eye */}
            <p className="sr-only">{current.answer}</p>
            <p className="mt-2 max-w-[58ch] text-[1.12em]" aria-hidden="true">
              <span ref={answer}>{current.answer}</span>
              <span className="caret" />
            </p>
            <Link href={current.link[0]} className="btn btn-solid mt-4">
              {current.link[1]}
            </Link>
          </div>
        ) : (
          <>
            <p className="text-[1.3em] font-bold leading-snug">
              Hi, I’m Ashwin. I build websites and apps.
            </p>
            <p className="mt-2 max-w-[58ch] text-[1.05em]">
              I make them quick, clear and easy for everyone to use. Press Next to
              look around, or ask me something below.
            </p>
            {actions}
          </>
        )}
      </div>

      <div className="question-grid grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {QUESTIONS.map((question) => (
          <button
            key={question.ask}
            type="button"
            aria-pressed={current === question}
            onClick={() => setCurrent(question)}
            className="ask"
          >
            {question.ask}
          </button>
        ))}
        <button type="button" onClick={recolour} className="ask">
          Change the colours
        </button>
      </div>
    </div>
  );
}
