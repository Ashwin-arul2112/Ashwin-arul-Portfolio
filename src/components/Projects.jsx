"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { useStep } from "@/lib/step";
import ProjectStage from "@/components/ProjectStage";
import Room, { Step } from "@/components/Room";
import Say from "@/components/Say";

const STEPS = projects.map(({ title }) => title);

export default function Projects() {
  const step = useStep(STEPS.length);
  const [screenshot, setScreenshot] = useState(false);

  return (
    <Room
      id="projects"
      step={step}
      steps={STEPS}
      stage={projects.map((project, i) => (
        <Step key={project.title} when={step === i}>
          <ProjectStage project={project} screenshot={screenshot} />
        </Step>
      ))}
    >
      {projects.map((project, i) => (
        <Step key={project.title} when={step === i}>
          <h2 data-line className="step-title text-accent">
            <Say simple={project.plainTitle} tech={project.title} />
          </h2>
          <p data-line className="step-text">
            <Say simple={project.plain} tech={project.description} />
          </p>
          <p data-line className="only-simple mt-3 font-bold">
            {project.hint}
          </p>
          <ul
            data-line
            className="only-tech mt-4 flex flex-wrap gap-x-5 gap-y-1"
            aria-label="Built with"
          >
            {project.tech.map((tech) => (
              <li key={tech}>
                <span className="text-accent" aria-hidden="true">
                  --
                </span>
                {tech}
              </li>
            ))}
          </ul>
          <div data-line className="project-actions mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {[
              [false, "Try it"],
              [true, "See the app"],
            ].map(([value, name]) => (
              <button
                key={name}
                type="button"
                aria-pressed={screenshot === value}
                onClick={() => setScreenshot(value)}
                className="btn btn-small"
              >
                {name}
              </button>
            ))}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View code for ${project.title}`}
              className="ask"
            >
              View code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo of ${project.title}`}
                className="ask"
              >
                Live demo
              </a>
            )}
          </div>
        </Step>
      ))}
    </Room>
  );
}
