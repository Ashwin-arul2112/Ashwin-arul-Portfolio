"use client";
import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";
import Contour from "./Contour";
import LogoCredit from "./LogoCredit";
import { AREAS } from "@/data/work";
export default function WorkIndex() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="experience-index">
      <div className="selector">
        <div className="filters" role="group" aria-label="Work categories">
          {AREAS.map((area, i) => (
            <button
              key={area.title}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
            >
              {area.title}
            </button>
          ))}
        </div>
        <p className="area-note" aria-live="polite">
          {AREAS[selected].text}
          <span>{AREAS[selected].projects.length} projects</span>
        </p>
        <Contour profile={selected} />
      </div>
      <div className="jobs">
        {AREAS.map((area, i) => (
          <div key={area.title} hidden={selected !== i}>
            {area.projects.map((p) => (
              <details key={p.name}>
                <summary>
                  <span>
                    {p.name}
                    {p.status && (
                      <em className="status" data-live={/live|use|play/i.test(p.status) || undefined}>
                        {p.status}
                      </em>
                    )}
                    <small>{p.plain}</small>
                  </span>
                  <Plus />
                </summary>
                <p>{p.text}</p>
                <LogoCredit designer={p.logoDesigner} />
                {p.did && (
                  <ul>
                    {p.did.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
                <b>{p.tech.join(" · ")}</b>
                {p.link && (
                  <a className="btn" href={p.link[0]} target="_blank" rel="noreferrer">
                    {p.link[1]} <ArrowUpRight />
                  </a>
                )}
              </details>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
