"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, CornerDownLeft, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

const commands = {
  whoami: ["Ashwin Arul", "I design interfaces and build web and mobile apps, from the first sketch to deployment.", "portrait", "About me", "/about"],
  projects: ["College projects", projects.map(p => p.short || p.title).join(" · "), "college", "Try the demos", "/projects"],
  work: ["InkDabba", "I started with the UI for movr.fit, then built property search for SR Naidu Realty and interactive displays for Tactyle.", "developer", "Explore my work", "/work"],
  skills: ["My stack", "React, React Native, Node.js and PostgreSQL. Explore how the pieces fit together.", "python", "Explore skills", "/skills"],
  resume: ["My résumé", "Download a copy of my experience, education and technical skills.", "loq", "Download PDF", "/Ashwinarul_Resume.pdf"],
};

export function TerminalButton({ className, children }) {
  return (
    <button type="button" className={className} aria-label="Open terminal"
      aria-haspopup="dialog" title="Open terminal"
      onClick={() => document.getElementById("ashwin-terminal").showModal()}>
      {children}
    </button>
  );
}

export default function Terminal() {
  const dialog = useRef(null);
  const [command, setCommand] = useState("whoami");
  const [error, setError] = useState(false);
  const [title, text, art, label, href] = commands[command];
  const close = () => dialog.current.close();
  function run(value) {
    const valid = Object.hasOwn(commands, value);
    setError(!valid);
    if (valid) setCommand(value);
    dialog.current.querySelector("form").reset();
  }
  return (
    <dialog id="ashwin-terminal" ref={dialog} aria-label="Ashwin’s portfolio terminal"
      data-lenis-prevent="" onClick={e => { if (e.target === dialog.current) close(); }}>
      <div className="shell">
        <div className="shell-bar">
          <span>ashwin@loq ~</span>
          <button type="button" aria-label="Close terminal" onClick={close}><X /></button>
        </div>
        <div className="shell-output" aria-live="polite">
          <div key={command}>
            <Image src={`/journey/${art}.webp`} fill unoptimized alt="" />
            <strong>{title}</strong>
            <p>{text}</p>
            {command === "resume" ? (
              <a download href={href}>{label} ↓</a>
            ) : (
              <Link onClick={close} href={href}>{label} <ArrowUpRight size={19} /></Link>
            )}
          </div>
        </div>
        <div className="shell-commands">
          {Object.keys(commands).map(name => (
            <button type="button" key={name} aria-pressed={command === name}
              onClick={() => run(name)}>{name}</button>
          ))}
        </div>
        <form onSubmit={e => {
          e.preventDefault();
          run(e.currentTarget.elements.command.value.trim().toLowerCase());
        }}>
          <span aria-hidden="true">$</span>
          <input name="command" aria-label="Portfolio command" autoComplete="off"
            spellCheck="false" placeholder="Tap or type a command" />
          <button aria-label="Run command"><CornerDownLeft size={21} /></button>
        </form>
        {error && <p role="status">Unknown command. Try one of the buttons above.</p>}
      </div>
    </dialog>
  );
}
