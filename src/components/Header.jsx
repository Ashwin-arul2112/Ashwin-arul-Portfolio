"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, House, Route, PanelsTopLeft, BriefcaseBusiness, Layers, UserRound, Send } from "lucide-react";
import NavLens from "./NavLens";

const links = [
  ["Home", House], ["Story", Route], ["Projects", PanelsTopLeft],
  ["Work", BriefcaseBusiness], ["Skills", Layers], ["About", UserRound],
  ["Contact", Send],
];

function CodeCable() {
  return (
    <div className="code-cable" aria-hidden="true">
      <svg className="wire" viewBox="0 0 600 70" preserveAspectRatio="none">
        <path d="M0 24 C94 24 131 61 202 30 C242 12 199 -8 199 20 S254 45 295 30 Q323 20 350 25" />
        <path className="signal" d="M0 24 C94 24 131 61 202 30 C242 12 199 -8 199 20 S254 45 295 30 Q323 20 350 25" pathLength="100" />
        <path d="M350 25 Q477 55 600 52" />
      </svg>
      <svg className="code-tag" viewBox="0 0 64 42">
        <rect x="2" y="3" width="60" height="36" rx="12" fill="var(--paper)" />
        <path d="M21 14 13 21 21 28 M43 14 51 21 43 28" />
        <path stroke="var(--red)" d="M36 11 28 31" />
      </svg>
      <span className="grip-bar" />
      <svg className="wire tail" viewBox="0 0 300 70" preserveAspectRatio="none">
        <path d="M0 52 C146 52 185 24 300 24" />
      </svg>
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
          <Image className="logo" src="/logo/Asset-1.svg" width={46} height={48} alt="" priority />
          <svg viewBox="0 0 54 54" aria-hidden="true">
            <motion.circle cx="27" cy="27" r="26" fill="none" stroke="currentColor" strokeWidth="2" style={{pathLength: scrollYProgress}} />
          </svg>
        </span>
        Ashwin Arul
      </Anchor>
      {path === "/" && <CodeCable />}
      <button ref={toggle} id="menu-trigger" type="button"
        aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"} <span aria-hidden="true" />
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
