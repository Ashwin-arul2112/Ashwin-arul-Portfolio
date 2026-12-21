"use client";

import { HOUSE, SKETCHES } from "@/data/art";
import { useStep } from "@/lib/step";
import MorphArt from "@/components/MorphArt";
import Room, { Step } from "@/components/Room";
import Say from "@/components/Say";
import Window from "@/components/Window";

const STORY = [
  {
    title: "Foundations",
    plainTitle: "First, the ground",
    plain:
      "A house needs solid ground. Mine was the three languages every web page is made of, and learning how a page fits any screen.",
    text: "Started with core web fundamentals — HTML, CSS, and JavaScript — focusing on layout systems, responsiveness, and browser behavior.",
    picture: "A building site: the ground is laid and the outline of a house is marked",
  },
  {
    title: "Frontend Engineering",
    plainTitle: "Then, brick by brick",
    plain:
      "Next I learned to build pages from small parts that can be used again and again, the way walls go up from bricks.",
    text: "Transitioned into React-based development, building component-driven interfaces with predictable state and clean structure.",
    picture: "The house now has walls, windows and a door",
  },
  {
    title: "Performance & Systems Awareness",
    plainTitle: "Then, everything running",
    plain:
      "A house needs power that works at the flick of a switch. I studied what makes a page feel slow, and how to keep it quick on any device.",
    text: "Developed a deeper understanding of how browsers, operating systems, and hardware constraints affect real-world performance and UX.",
    picture: "The house has a roof, and the lights are on",
  },
  {
    title: "Production Mindset",
    plainTitle: "Now, a place to live in",
    plain:
      "Today I care about work that lasts: easy to look after, easy for everyone to use, and not just nice to look at.",
    text: "Now focused on maintainability, accessibility, and stability — building interfaces meant to scale, not just look good.",
    picture: "The finished house, with a garden, a tree and the sun out",
  },
];

const BELIEFS = [
  ["Clarity over cleverness.", "Readable code outlives smart tricks.", "Simple work lasts longer than clever tricks."],
  ["Performance is UX.", "If it feels slow, it is slow.", "If it feels slow, it is slow.", "Fast is friendly."],
  [
    "Accessibility is baseline.",
    "Interfaces should work for everyone by default.",
    "A website should work for everyone, always.",
    "Everyone is welcome.",
  ],
  [
    "Build for change.",
    "Products evolve — code should adapt without friction.",
    "Things change, so they should be easy to change.",
    "Ready for tomorrow.",
  ],
];

const STEPS = [...STORY.map(({ plainTitle }) => plainTitle), "What I believe in"];

export default function About() {
  const step = useStep(STEPS.length);
  const frame = Math.min(step, STORY.length - 1);
  const believes = step === STORY.length;

  return (
    <Room
      id="about"
      step={step}
      steps={STEPS}
      stage={
        <>
          <div className={believes ? "hidden" : ""}>
            <Window title="my story" className="stage only-simple">
              <MorphArt frames={HOUSE} index={frame} label={STORY[frame].picture} />
            </Window>
            <Window title="sketch.txt" className="stage only-tech">
              <MorphArt
                frames={SKETCHES}
                index={frame}
                label={`Text diagram for ${STORY[frame].title}`}
              />
            </Window>
          </div>

          <Step when={believes}>
            <Window title="what I believe in" className="stage-min grid content-center">
              <ul>
                {BELIEFS.map(([title, text, plain, plainTitle = title]) => (
                  <li
                    key={title}
                    data-line
                    className="border-accent/40 px-5 py-4 md:px-8 [&:not(:first-child)]:border-t"
                  >
                    <h3 className="text-[clamp(1.2rem,1.8vw,1.9rem)] font-bold leading-tight text-accent">
                      <Say simple={plainTitle} tech={title} />
                    </h3>
                    <p className="mt-1">
                      <Say simple={plain} tech={text} />
                    </p>
                  </li>
                ))}
              </ul>
            </Window>
          </Step>
        </>
      }
    >
      {STORY.map(({ title, plainTitle, plain, text }, i) => (
        <Step key={title} when={step === i}>
          <h2 data-line className="step-title">
            <Say simple={plainTitle} tech={title} />
          </h2>
          <p data-line className="step-text">
            <Say simple={plain} tech={text} />
          </p>
        </Step>
      ))}
      <Step when={believes}>
        <h2 data-line className="step-title">
          <Say
            simple={
              <>
                I build websites that stay <mark>fast</mark>, <mark>dependable</mark> and{" "}
                <mark>easy to use</mark>, even when they get big.
              </>
            }
            tech={
              <>
                I build frontend systems that stay <mark>fast</mark>, <mark>reliable</mark> and{" "}
                <mark>intentional</mark> as products grow.
              </>
            }
          />
        </h2>
      </Step>
    </Room>
  );
}
