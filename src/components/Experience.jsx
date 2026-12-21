"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LOGO } from "@/lib/ascii";
import { gsap, MOTION } from "@/lib/gsap";
import { ROOMS } from "@/lib/journey";
import { showStep, syncStep } from "@/lib/step";
import { type } from "@/lib/scramble";
import { createVeil } from "@/lib/veil";
import { restoreWords } from "@/lib/words";

/**
 * Owns everything that spans the rooms: the boot terminal, and the character
 * wipe between rooms. `ready` turns true as the boot screen starts to clear;
 * `travel(href)` opens another room, or another step of this one.
 */
const ExperienceContext = createContext({ ready: false, travel: () => {} });
export const useExperience = () => useContext(ExperienceContext);

const INTRO_KEY = "intro-seen";
const LOAD_LIMIT_MS = 7000;
const BAR = 24;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const progressBar = (share) => {
  const full = Math.round(share * BAR);
  return `[${"#".repeat(full)}${"-".repeat(BAR - full)}] ${String(Math.round(share * 100)).padStart(3)}%`;
};

function introSeen() {
  try {
    const seen = sessionStorage.getItem(INTRO_KEY) === "1";
    sessionStorage.setItem(INTRO_KEY, "1");
    return seen;
  } catch {
    return false; // storage blocked: just play the full intro
  }
}

function imageLoaded(img) {
  if (img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    img.addEventListener("load", resolve, { once: true });
    img.addEventListener("error", resolve, { once: true });
  });
}

const roomAt = (path) => ROOMS.find((room) => room.path === path);

export default function Experience({ children }) {
  const [ready, setReady] = useState(false);
  const overlay = useRef(null);
  const canvas = useRef(null);
  const boot = useRef(null);
  const command = useRef(null);
  const log = useRef(null);
  const bar = useRef(null);
  const logo = useRef(null);
  const jump = useRef(null);
  const move = useRef(null); // set once the effect below runs
  const arrived = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  /* ---------- boot terminal + wipe ---------- */
  useEffect(() => {
    const root = document.documentElement;
    const animate = window.matchMedia(MOTION).matches;
    const ctx = gsap.context(() => {});
    const veil = createVeil(canvas.current);
    const lines = log.current;
    let alive = true;
    let busy = true;

    const wipe = (from, to, duration) => {
      const state = { amount: from };
      return gsap.fromTo(
        state,
        { amount: from },
        {
          amount: to,
          duration,
          ease: "none",
          immediateRender: false, // several of these share one timeline
          onUpdate: () => veil.paint(state.amount),
        }
      );
    };

    const finish = () => {
      root.classList.remove("is-loading");
      busy = false;
      setReady(true);
    };

    const print = (text) => {
      const line = document.createElement("p");
      const state = document.createElement("span");
      state.className = "text-accent";
      state.textContent = "[ .. ] ";
      line.append(state, text);
      lines.append(line);
      return () => {
        state.textContent = "[ ok ] ";
      };
    };

    const start = async () => {
      overlay.current.style.animation = "none"; // cancels the CSS failsafe
      root.classList.add("is-loading");
      restoreWords();
      // Links to the old one-page site (/#projects) open the matching room.
      const old = ROOMS.find(({ id }) => window.location.hash === `#${id}`);
      if (old) router.replace(old.path);

      const quick = !animate || introSeen();
      let skip;
      const skipped = new Promise((resolve) => {
        skip = resolve;
      });
      window.addEventListener("keydown", skip, { once: true });
      overlay.current.addEventListener("pointerdown", skip, { once: true });
      const pause = (ms) => (quick ? Promise.resolve() : Promise.race([wait(ms), skipped]));

      // What the page is really waiting for, one line each.
      const images = [...document.images].filter((i) => i.loading !== "lazy");
      const jobs = [
        ["load fonts", document.fonts.ready],
        images.length && [`load images (${images.length})`, Promise.all(images.map(imageLoaded))],
        [`prepare ${ROOMS.length} rooms`, ROOMS.forEach(({ path }) => router.prefetch(path))],
        ["draw the logo", null],
        ["turn the lights on", null],
      ].filter(Boolean);

      const script = async () => {
        if (quick) {
          command.current.textContent = "./portfolio --start";
        } else {
          ctx.add(() => type(command.current, "./portfolio --start", { duration: 0.7 }));
          await pause(850);
        }
        let done = 0;
        for (const [text, job] of jobs) {
          if (!alive) return;
          const finished = print(text);
          await Promise.all([job, pause(330)]);
          if (!alive) return;
          finished();
          done += 1;
          bar.current.textContent = progressBar(done / jobs.length);
          const shown = Math.ceil((done / jobs.length) * LOGO.length);
          logo.current.textContent = LOGO.slice(0, shown).join("\n");
        }
        await pause(300);
        const welcome = document.createElement("p");
        welcome.className = "mt-3 font-bold text-accent";
        welcome.textContent = "access granted. welcome.";
        lines.append(welcome);
        await (quick && animate ? wait(350) : pause(650));
      };

      await Promise.race([script(), wait(LOAD_LIMIT_MS)]);
      window.removeEventListener("keydown", skip);
      if (!alive) return;

      if (!animate) {
        gsap.set(overlay.current, { autoAlpha: 0 });
        finish();
        return;
      }

      veil.setup();
      veil.paint(1);
      ctx.add(() => {
        gsap
          .timeline()
          .set(boot.current, { autoAlpha: 0 })
          .set(overlay.current, { backgroundColor: "transparent" })
          .add(finish)
          .add(wipe(1, 0, 0.85))
          .set(overlay.current, { autoAlpha: 0 });
      });
    };

    /* ---------- moving between rooms ---------- */
    const open = async (url) => {
      const here = new Promise((resolve) => {
        arrived.current = resolve;
      });
      router.push(url.pathname + url.search + url.hash);
      await Promise.race([here, wait(LOAD_LIMIT_MS)]);
      arrived.current = null;
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main").focus({ preventScroll: true });
    };

    const travel = async (href) => {
      if (busy) return;
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) {
        showStep(url);
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      busy = true;
      if (!window.matchMedia(MOTION).matches) {
        await open(url);
        busy = false;
        return;
      }

      const room = roomAt(url.pathname);
      const tech = root.dataset.words === "tech";
      const [mark, typed] = jump.current.children;
      mark.textContent = tech ? "$\u00a0" : "";
      typed.textContent = "";
      veil.setup();
      veil.paint(0);
      ctx.add(() => {
        gsap
          .timeline()
          .set(overlay.current, { autoAlpha: 1, backgroundColor: "transparent" })
          .add(wipe(0, 1, 0.38))
          .set(jump.current, { autoAlpha: 1 })
          .add(type(typed, tech ? `cd ~/${room?.id ?? ""}` : `Opening ${room?.name ?? "page"}`, { duration: 0.28 }))
          .add(async () => {
            await Promise.all([open(url), wait(180)]);
            if (!alive) return;
            ctx.add(() => {
              gsap
                .timeline({
                  onComplete: () => {
                    busy = false;
                  },
                })
                .set(jump.current, { autoAlpha: 0 })
                .add(wipe(1, 0, 0.5))
                .set(overlay.current, { autoAlpha: 0 });
            });
          });
      });
    };
    move.current = travel;

    /* Runs before next/link sees the click, which then leaves it to us. */
    const onClick = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || !roomAt(url.pathname)) return;
      event.preventDefault();
      travel(url.href);
    };

    window.addEventListener("click", onClick, true);
    start();

    return () => {
      alive = false;
      window.removeEventListener("click", onClick, true);
      root.classList.remove("is-loading");
      lines.replaceChildren();
      ctx.revert();
    };
  }, [router]);

  /* The new room is on the page: read its step, and let `open` go on. */
  useEffect(() => {
    syncStep();
    arrived.current?.();
  }, [pathname]);

  const travel = useCallback((href) => move.current?.(href), []);
  const value = useMemo(() => ({ ready, travel }), [ready, travel]);

  return (
    <ExperienceContext.Provider value={value}>
      <div ref={overlay} className="overlay">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden="true" />

        <div ref={boot} className="gutter absolute inset-0 grid place-items-center">
          <p className="sr-only" role="status">
            Loading
          </p>
          <div className="window w-full max-w-[1080px] p-6 pt-8 md:p-10" aria-hidden="true">
            <span className="window-title">guest@ashwin: ~</span>
            <p className="mb-6 text-[1.35em] font-bold leading-snug">
              Welcome. Opening Ashwin Arul’s portfolio
            </p>
            <div className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-12">
              <div className="order-last min-h-[17.5em] md:order-none">
                <p>
                  <span className="text-accent">guest@ashwin:~$</span> <span ref={command} />
                </p>
                <div ref={log} className="mt-3 text-dim" />
                <p className="mt-3 whitespace-pre text-accent">
                  <span ref={bar}>{progressBar(0)}</span>
                </p>
                <span className="caret !ml-0 mt-2" />
              </div>
              <div className="art-box mx-auto w-[min(56vw,24svh)] md:w-full">
                <pre
                  ref={logo}
                  className="art glow"
                  style={{ "--cols": 56, "--max": "15px", height: `${LOGO.length * 1.19}em` }}
                />
              </div>
            </div>
          </div>
          <p className="absolute bottom-6 text-dim" aria-hidden="true">
            press any key, or tap, to skip
          </p>
        </div>

        <p
          ref={jump}
          className="gutter invisible absolute inset-0 flex items-center text-[clamp(1.2rem,3vw,2.6rem)] font-bold"
          aria-hidden="true"
        >
          <span className="text-accent" />
          <span className="whitespace-pre" />
          <span className="caret" />
        </p>
      </div>
      <noscript>
        <style>{".overlay{display:none}[data-step][hidden]{display:block!important}"}</style>
      </noscript>

      {children}
    </ExperienceContext.Provider>
  );
}
