"use client";

import { useRef, useState } from "react";
import Room from "@/components/Room";
import Say from "@/components/Say";
import SkillPit from "@/components/SkillPit";

const STACKS = [
  {
    title: "Frontend",
    plainTitle: "What you see",
    tone: "pill-solid",
    skills: [
      ["React", "Builds a page out of small parts that can be used again."],
      ["Vite", "Starts a project in a blink while I’m working on it."],
      ["JavaScript", "Makes a page react when you tap, type or scroll."],
      ["HTML", "The bones of every page: its words, pictures and buttons."],
      ["CSS", "The looks: colours, sizes and where everything sits."],
      ["Tailwind", "A quicker way to write the looks."],
    ],
  },
  {
    title: "Backend",
    plainTitle: "Behind the scenes",
    tone: "",
    skills: [
      ["Python", "Does the thinking behind the scenes, like recognising a handwritten letter."],
    ],
  },
  {
    title: "Database",
    plainTitle: "Where things are kept",
    tone: "pill-light",
    skills: [
      ["MongoDB", "Keeps information in flexible folders."],
      ["MySQL", "Keeps information in neat tables, like a spreadsheet."],
    ],
  },
  {
    title: "Cloud & Tools",
    plainTitle: "My toolbox",
    tone: "pill-white",
    skills: [
      ["Google Cloud Console", "The control room for running apps on Google’s computers."],
      ["Git", "Remembers every version of my work, so nothing gets lost."],
      ["GitHub", "Where my code is stored and shared."],
      ["Figma", "Where a screen is drawn before it is built."],
      ["Vercel", "Puts a finished website online."],
    ],
  },
];

const ABOUT = new Map(
  STACKS.flatMap((stack) => stack.skills.map(([name, what]) => [name, { name, what, stack }]))
);

export default function Skills() {
  const pit = useRef(null);
  const [picked, setPicked] = useState(null);
  const skill = ABOUT.get(picked);

  return (
    <Room
      id="skills"
      stage={<SkillPit ref={pit} stacks={STACKS} picked={picked} onPick={setPicked} />}
    >
      <p className="step-text !mt-0 motion-reduce:hidden">
        <Say
          simple="These are my tools. Tap one to see what it does, or grab it and throw it."
          tech="Grab them, throw them around, or press a group to make it jump."
        />
      </p>

      <div className="mt-5 min-h-[8.6em] border-l-4 border-accent pl-5" aria-live="polite">
        {skill ? (
          <>
            <p className="text-[1.6em] font-bold leading-tight text-accent">{skill.name}</p>
            <p className="mt-1 text-dim">
              <Say simple={skill.stack.plainTitle} tech={skill.stack.title} />
            </p>
            <p className="mt-2 max-w-[44ch] text-[1.12em]">{skill.what}</p>
          </>
        ) : (
          <p className="text-[1.12em] text-dim">Tap a block and I’ll explain it here.</p>
        )}
      </div>

      <ul className="mt-5 flex flex-wrap gap-2 motion-reduce:hidden max-lg:hidden">
        {STACKS.map(({ title, plainTitle }) => (
          <li key={title}>
            <button type="button" onClick={() => pit.current.jump(title)} className="ask">
              <Say simple={plainTitle} tech={title} />
            </button>
          </li>
        ))}
      </ul>
    </Room>
  );
}
