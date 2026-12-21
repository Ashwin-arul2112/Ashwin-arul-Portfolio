"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import Room from "@/components/Room";
import Say from "@/components/Say";

const LINKS = [
  { href: `mailto:${site.email}`, label: "Email", plain: "Write me a message", sub: site.email },
  { href: site.github, label: "GitHub", plain: "See the code I’ve written", sub: "@Ashwin-arul2112" },
  { href: site.linkedin, label: "LinkedIn", plain: "My work profile", sub: "Professional profile" },
];

export default function Contact({ year }) {
  const [note, setNote] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setNote("Copied. Paste it into your email app.");
    } catch {
      setNote("Copying is blocked here. Please select the address instead.");
    }
  };

  return (
    <Room
      id="contact"
      stage={
        <ul data-links className="isolate border-b border-accent/50">
          {LINKS.map(({ href, label, plain, sub }) => (
            <li key={label} className="border-t border-accent/50">
              <a
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="row row-link flex items-center justify-between gap-6 px-4 py-6 md:px-6"
              >
                <span className="min-w-0">
                  <span className="block text-[clamp(1.7rem,3.2vw,3.4rem)] font-bold leading-tight">
                    {label}
                  </span>
                  <span className="mt-1 block break-words">
                    <Say simple={plain} tech={sub} />
                  </span>
                </span>
                <span className="row-mark shrink-0 text-[1.5em]" aria-hidden="true">
                  --&gt;
                </span>
              </a>
            </li>
          ))}
        </ul>
      }
    >
      <h2 className="step-title">Let’s talk.</h2>
      <p className="step-text">
        Whether it’s a project, collaboration, or a quick conversation — feel free
        to reach out.
      </p>
      <p className="mt-6 select-all break-all text-[clamp(1.1rem,1.5vw,1.6rem)] font-bold text-accent">
        {site.email}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={copy} className="btn btn-small">
          Copy my email
        </button>
        <span role="status">{note}</span>
      </div>
      <p className="mt-10 text-dim">© {year} Ashwin Arul. All rights reserved.</p>
    </Room>
  );
}
