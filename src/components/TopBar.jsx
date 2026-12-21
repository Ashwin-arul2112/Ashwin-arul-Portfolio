"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { ROOMS } from "@/lib/journey";
import { setWords, useWords } from "@/lib/words";
import PixelIcon from "@/components/PixelIcon";

function WordsSwitch() {
  const words = useWords();
  return (
    <div role="group" aria-label="Explain things in" className="flex items-center">
      <span className="mr-4 text-dim max-lg:hidden" aria-hidden="true">
        Explain it in
      </span>
      {["simple", "tech"].map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={words === id}
          onClick={() => setWords(id)}
          className={`h-11 border border-accent px-2 font-semibold first-of-type:border-r-0 sm:px-3 md:px-4 ${
            words === id ? "bg-accent text-screen" : "text-accent hover:bg-accent/20"
          }`}
        >
          {id}
          <span className="max-md:sr-only"> words</span>
        </button>
      ))}
    </div>
  );
}

/** Always on screen: the logo, the simple/tech switch and, on phones, the menu. */
export default function TopBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const menu = useRef(null);

  /* phone menu: lock the page behind it, close on Escape or when widened */
  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    const main = document.getElementById("main");
    const dock = document.querySelector('nav[aria-label="Main"]');
    const wide = window.matchMedia("(min-width: 1024px)");
    const onKey = (event) => {
      if (event.key === "Tab") {
        const controls = [...button.closest("header").querySelectorAll("a[href], button")]
          .filter((el) => !el.closest("[inert]") && el.getClientRects().length);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      if (event.key !== "Escape") return;
      setOpen(false);
      button.focus();
    };
    const onResize = () => wide.matches && setOpen(false);

    document.documentElement.classList.add("is-locked");
    main.inert = true;
    if (dock) dock.inert = true;
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onResize);
    return () => {
      document.documentElement.classList.remove("is-locked");
      main.inert = false;
      if (dock) dock.inert = false;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onResize);
    };
  }, [open]);

  useGSAP(
    () => {
      if (!open) return;
      gsap.matchMedia().add(MOTION, () => {
        gsap.from("[data-item]", { opacity: 0, duration: 0.01, stagger: 0.06, delay: 0.2 });
      });
    },
    { scope: menu, dependencies: [open] }
  );

  return (
    <header>
      <div
        ref={menu}
        id="menu"
        role="navigation"
        aria-label="Mobile menu"
        inert={!open}
        className="mobile-menu gutter fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-screen transition-[clip-path] duration-500 [transition-timing-function:steps(16)] lg:hidden"
        style={{ clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }}
      >
        <p className="mb-4 text-dim">Where would you like to go?</p>
        <ul className="border-b border-accent/40">
          {ROOMS.map(({ id, path, name }) => (
            <li key={id} data-item className="border-t border-accent/40">
              <Link
                href={path}
                aria-current={pathname === path ? "page" : undefined}
                onClickCapture={() => setOpen(false)}
                className={`flex items-center gap-5 px-3 py-3 text-[clamp(1.4rem,7vw,2.4rem)] font-bold leading-tight ${
                  pathname === path ? "bg-accent text-screen" : ""
                }`}
              >
                <PixelIcon name={id} className="w-9 shrink-0" />
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="top-bar gutter fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-2 border-b border-accent/50 bg-screen">
        <Link
          href="/"
          aria-label="Ashwin Arul, home"
          className="flex min-h-11 items-center gap-3 font-bold"
        >
          <span className="logo-mono w-9 shrink-0 text-accent sm:w-10" aria-hidden="true" />
          <span className="max-sm:hidden">Ashwin Arul</span>
        </Link>
        <div className="flex shrink-0 items-center gap-2 text-sm sm:text-base">
          <WordsSwitch />
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((value) => !value)}
            className="btn btn-small lg:hidden"
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
