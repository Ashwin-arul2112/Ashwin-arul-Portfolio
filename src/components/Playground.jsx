"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import ProjectArt from "./ProjectArt";
import { Lettering, Sketch } from "./Ink";
import Image from "next/image";
import dynamic from "next/dynamic";
import { projects } from "@/data/projects";
const demos = {
  trace: dynamic(() => import("./demos/TraceDemo")),
  scan: dynamic(() => import("./demos/ScanDemo")),
  cipher: dynamic(() => import("./demos/CipherDemo")),
};
export default function Playground({ solo }) {
  const dialog = useRef(null);
  const [project, select] = useState(null);
  const Demo = demos[project?.tryIt];
  const Title = solo ? "h1" : "h2";
  return (
    <section id="projects" className="block-section">
      <Title><Lettering>{solo ? "Interactive projects" : "Three college projects"}</Lettering></Title>
      <div className="cameo" aria-hidden="true">
        <Sketch kind="loop" />
        <Image src="/journey/rocks.webp" alt="" width={510} height={557} unoptimized />
      </div>

      <div className="cards">
        {projects.map((p) => (
          <button
            key={p.title}
            onClick={(event) => {
              select(p);
              const box = event.currentTarget.getBoundingClientRect();
              const modal = dialog.current;
              modal.style.setProperty("--from-x", (box.left + box.width / 2 - innerWidth / 2) * .55 + "px");
              modal.style.setProperty("--from-y", (box.top + box.height / 2 - innerHeight / 2) * .55 + "px");
              modal.showModal();
              modal.scrollTop = 0;
            }}
            aria-haspopup="dialog"
          >
            <ProjectArt type={p.tryIt} />
            <span>{p.short || p.title}</span>
            <small>{p.preview}</small>
            <b>
              Try demo <ArrowUpRight size={19} />
            </b>
          </button>
        ))}
      </div>
      <dialog
        data-lenis-prevent=""
        ref={dialog}
        aria-labelledby="project-title"
        onClose={({ currentTarget }) => {
          const exits = currentTarget.getAnimations().map(animation => animation.finished);
          Promise.allSettled(exits).then(() => {
            if (!currentTarget.open) select(null);
          });
        }}
      >
        <div className="demo-heading">
          <h2 id="project-title">{project?.title}</h2>
          <button
            aria-label="Close project"
            className="close"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        {project && (
          <>
            <p>{project.preview}</p>
            <p>
              <b>Interactive example</b> &middot; {project.tech.join(" / ")}
            </p>
            <div className="demo">
              <Demo image={project.image} />
            </div>
            <div className="actions">
              <a href={project.github} target="_blank" rel="noreferrer">
                Source code <ArrowUpRight />
              </a>
              <a href={project.image} target="_blank" rel="noreferrer">
                Screenshot <ArrowUpRight />
              </a>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
