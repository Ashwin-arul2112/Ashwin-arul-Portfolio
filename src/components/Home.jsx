"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { BANNERS } from "@/lib/ascii";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { decode } from "@/lib/scramble";
import AskMe from "@/components/AskMe";
import AsciiPortrait from "@/components/AsciiPortrait";
import { useExperience } from "@/components/Experience";
import Terminal from "@/components/Terminal";
import Window from "@/components/Window";

const widest = (lines) => Math.max(...lines.map((line) => line.length));

/* One wide banner on big screens, two stacked ones on phones. */
const NAMES = [
  { text: BANNERS["ASHWIN ARUL"], className: "hidden md:block" },
  { text: [...BANNERS.ASHWIN, ...BANNERS.ARUL], className: "block md:hidden" },
];

export default function Home() {
  const { ready } = useExperience();
  const root = useRef(null);
  const dialog = useRef(null);

  /* the name decodes as the boot screen clears */
  useGSAP(
    () => {
      if (!ready) return;
      gsap.matchMedia().add(MOTION, () => {
        const names = gsap.utils.toArray("[data-name]");
        const texts = names.map((el) => el.textContent);
        names.forEach((el, i) => decode(el, texts[i], { duration: 1.5, delay: 0.15 }));
        gsap.from("[data-rise]", {
          autoAlpha: 0,
          duration: 0.01,
          stagger: 0.16, // windows switch on one after another
          delay: 0.5,
        });
        return () => {
          names.forEach((el, i) => {
            el.textContent = texts[i];
          });
        };
      });
    },
    { scope: root, dependencies: [ready] }
  );

  const openPhoto = () => dialog.current.showModal();
  const actions = (
    <div className="home-actions mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
      <Link href="/about" className="btn btn-solid">
        Start the tour
      </Link>
      <a href="/Ashwinarul_Resume.pdf" download className="btn">
        Resume
      </a>
    </div>
  );

  return (
    <section
      ref={root}
      aria-label="Introduction"
      className="home-room room gutter flex flex-col gap-6 md:gap-8"
    >
      <h1 aria-label="Ashwin Arul, frontend and full-stack developer">
        {NAMES.map(({ text, className }) => (
          <span key={className} className={`art-box ${className}`} aria-hidden="true">
            <span
              data-name
              className="art glow block"
              style={{ "--cols": widest(text) }}
            >
              {text.join("\n")}
            </span>
          </span>
        ))}
      </h1>

      <div className="grid flex-1 gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <div data-rise className="relative min-w-0 lg:min-h-[320px]">
          <Window title="ask me anything" className="only-simple h-full">
            <AskMe actions={actions} />
          </Window>
          <Window title="guest@ashwin: ~" className="only-tech h-[560px] lg:!absolute lg:inset-0 lg:h-auto">
            <Terminal onPhoto={openPhoto}>
              <p className="text-[1.35em] font-bold leading-snug text-accent">
                Frontend &amp; Full-Stack Developer
              </p>
              <p className="mt-2 max-w-[62ch]">
                I design and build modern, high-performance web interfaces with a
                strong focus on clean UI, accessibility, and smooth user experience.
              </p>
              {actions}
            </Terminal>
          </Window>
        </div>

        <Window data-rise title="me, in letters" className="h-[min(100vw,560px)] lg:h-auto">
          <button type="button" onClick={openPhoto} className="group absolute inset-0 flex w-full flex-col overflow-hidden focus-visible:outline-offset-4">
            <span className="relative block min-h-0 w-full flex-1" aria-hidden="true">
              <AsciiPortrait />
            </span>
            <span className="flex min-h-[52px] w-full shrink-0 items-center justify-center border-t border-accent/40 bg-screen px-3 py-2 text-sm font-semibold text-text group-hover:bg-accent group-hover:text-screen group-focus-visible:bg-accent group-focus-visible:text-screen">
              Show the real photo
            </span>
          </button>
        </Window>
      </div>

      <dialog
        ref={dialog}
        className="photo-dialog window"
        aria-label="Profile photo"
        onClick={() => dialog.current.close()}
      >
        <Image
          src="/Ashwin-arul.jpg"
          alt="Portrait of Ashwin Arul"
          width={512}
          height={487}
          className="h-auto w-[min(80vw,70svh,600px)]"
        />
        <button type="button" className="btn btn-solid mt-5">
          Close
        </button>
      </dialog>
    </section>
  );
}
