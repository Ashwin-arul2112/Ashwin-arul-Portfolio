"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, House, Route, PanelsTopLeft, BriefcaseBusiness, Layers, UserRound, Send } from "lucide-react";
import NavLens from "./NavLens";
import { TerminalButton } from "./Terminal";

const links = [
  ["Home", House], ["Story", Route], ["Projects", PanelsTopLeft],
  ["Work", BriefcaseBusiness], ["Skills", Layers], ["About", UserRound],
  ["Contact", Send],
];

function CodeCable({ home }) {
  const input = "M0 24 C94 24 131 61 202 30 C242 12 199 -8 199 20 S254 45 295 30 Q323 20 350 25 Q477 55 600 52";
  const output = "M0 52 C146 52 185 24 300 24";
  return (
    <div className={home ? "code-cable" : "terminal-slot"}>
      {home && <svg className="wire" aria-hidden="true" viewBox="0 0 600 70" preserveAspectRatio="none">
        <path d={input} />
        <path className="signal" d={input} pathLength="100" />
      </svg>}
      <TerminalButton className="cable-laptop">
      <svg aria-hidden="true" viewBox="0 0 90 68">
        <path d="M12 51V14Q12 9 18 9L71 8Q77 8 77 14V51Z" fill="#a4b2bc" />
        <path d="M17 15 72 14V46L17 47Z" fill="#203243" />
        <path d="M12 51 2 58Q3 63 10 63L79 62Q86 62 88 57L77 51Z" fill="#e2e8e9" />
        <path d="M4 58 86 57M37 54h15" strokeWidth="1.6" />
        <path d="M17 51h9m36 0h10" stroke="var(--red)" strokeWidth="4" />
        <path stroke="#ffb084" d="m24 23 5 4-5 4" />
        <path stroke="#f8e7bd" d="M35 27h18M24 38h13" />
        <path className="cable-caret" stroke="#93e0cb" d="M44 38h6" />
      </svg>
      {!home && <span>Terminal</span>}
      </TerminalButton>
      {home && <>
      <svg className="cable-plug" viewBox="0 0 62 28">
        <path fill="#fff4dc" d="M3 11h9V5h14v18H12v-6H3ZM59 11H46v6h13Z" />
        <path fill="#ec6848" d="M26 3h20v22H26z" />
        <path d="M17 10v8m5-8v8m16-8v8" />
      </svg>
      <svg className="code-tag" viewBox="0 0 64 42">
        <rect x="2" y="3" width="60" height="36" rx="12" fill="var(--paper)" />
        <path d="M21 14 13 21 21 28 M43 14 51 21 43 28" />
        <path stroke="var(--red)" d="M36 11 28 31" />
      </svg>
      <span className="grip-bar" />
      <svg className="wire tail" viewBox="0 0 300 70" preserveAspectRatio="none">
        <path d={output} />
        <path className="signal" d={output} pathLength="100" />
      </svg>
      <svg className="cable-server" aria-hidden="true" viewBox="0 0 66 60">
        {[6, 31].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <rect x="4" y="0" width="58" height="22" rx="6" fill="#f9efdb" />
            <path d="M14 8v6m6-6v6m6-6v6" />
            <circle className="cable-led" cx="50" cy="11" r="4.5" fill="#74b9a9" />
          </g>
        ))}
      </svg>
      </>}
    </div>
  );
}

export default function Header() {
  const { scrollYProgress } = useScroll();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const menu = useRef(null);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!open) return;
    const panel = menu.current;
    const trigger = toggle.current;
    function dismiss(event) {
      if (!panel.contains(event.target) && !trigger.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.focus({ preventScroll: true });
    }
    // Only measure section positions while the index is on screen.
    const sections = [...document.querySelectorAll("main section[id]")];
    function track() {
      const current = sections.findLast(section => section.getBoundingClientRect().top < innerHeight * .38);
      setActive(current?.id || path.slice(1) || "home");
    }
    track();
    panel.scrollTop = 0;
    if (trigger.matches(":focus-visible")) panel.querySelector("a").focus({ preventScroll: true });
    window.addEventListener("scroll", track);
    window.addEventListener("resize", track);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open, path]);

  const Anchor = path === "/" ? "a" : Link;
  const href = id => (path === "/" ? "#" : "/#") + id;
  return (
    <header>
      <NavLens />
      <Anchor href={href("home")} className="brand" aria-label="Ashwin Arul home" onClick={() => setOpen(false)}>
        <span className="monogram">
          <Image className="logo" src="/logo/Asset-1.svg" width={46} height={48} alt="" preload />
          <svg viewBox="0 0 54 54" aria-hidden="true">
            <motion.circle cx="27" cy="27" r="26" fill="none" stroke="currentColor" strokeWidth="2" style={{pathLength: scrollYProgress}} />
          </svg>
        </span>
        Ashwin Arul
      </Anchor>
      <CodeCable home={path === "/"} />
      <button ref={toggle} id="menu-trigger" type="button"
        aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span className="menu-label">
          <span aria-hidden={open}>Menu</span>
          <span aria-hidden={!open}>Close</span>
        </span>
        <span className="menu-icon" aria-hidden="true" />
      </button>
      <nav ref={menu} id="menu" aria-label="Main" data-lenis-prevent=""
        className={open ? "open" : ""} inert={!open}>
        {links.map(([label, Icon], i) => {
          const id = label.toLowerCase();
          return (
            <Anchor key={id} href={href(id)} onClick={() => setOpen(false)}
              style={{ "--order": i }} aria-current={active === id ? "location" : undefined}>
              <Icon size={21} aria-hidden="true" />
              {id === "contact" ? "Let’s talk" : label}
              <ArrowUpRight aria-hidden="true" />
            </Anchor>
          );
        })}
      </nav>
    </header>
  );
}
