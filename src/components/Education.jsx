"use client";

import Image from "next/image";
import { STAIRS } from "@/data/art";
import { useStep } from "@/lib/step";
import MorphArt from "@/components/MorphArt";
import Room, { Step } from "@/components/Room";
import Say from "@/components/Say";
import Window from "@/components/Window";

/* Oldest first: every step climbs one stair. */
const EDUCATION = [
  {
    degree: "12th Standard – Computer Science",
    plainTitle: "School",
    institution: "Sri Vidya Mandir Senior Secondary School",
    duration: "2020 – 2021",
    description:
      "Introduced to logical thinking, programming basics, and foundational computer science concepts.",
    plain:
      "This is where it began. I learned to solve problems step by step, and wrote my first programs.",
    outcomes: ["Logical problem solving", "Programming basics", "Core CS concepts"],
    logo: "/svm.jpg",
  },
  {
    degree: "Diploma in Computer Engineering",
    plainTitle: "Diploma",
    institution: "Muthayammal Polytechnic College",
    duration: "2021 – 2023",
    description:
      "Built strong fundamentals in programming, computer architecture, and hands-on engineering practices.",
    plain:
      "A hands-on course in how computers work inside, how to write programs, and how to find and fix what goes wrong.",
    outcomes: [
      "Programming fundamentals",
      "Computer architecture",
      "Debugging & system basics",
      "Practical engineering workflows",
    ],
    logo: "/mptc.jpg",
  },
  {
    degree: "Bachelor of Engineering – Computer Science and Engineering",
    plainTitle: "Engineering degree",
    institution: "College of Engineering, Guindy, Anna University",
    duration: "2023 – 2026",
    description:
      "Focused on frontend engineering, data structures, and scalable application development with an emphasis on performance and clean architecture.",
    plain:
      "Here I learned to plan and build bigger apps that stay quick, tidy and easy to grow.",
    outcomes: [
      "Advanced React patterns",
      "Data structures & algorithms",
      "Scalable UI architecture",
      "Performance optimization",
    ],
    logo: "/ceg.png",
  },
];

const STEPS = EDUCATION.map(({ plainTitle }) => plainTitle);

export default function Education() {
  const step = useStep(STEPS.length);

  return (
    <Room
      id="education"
      step={step}
      steps={STEPS}
      stage={
        <Window title="the climb" className="stage">
          <div className="flex h-full flex-col">
            <div className="min-h-0 flex-1">
              <MorphArt
                frames={STAIRS}
                index={step}
                label={`A person on stair ${step + 1} of 3: ${STEPS[step]}, ${EDUCATION[step].duration}`}
              />
            </div>
            {EDUCATION.map(({ degree, outcomes }, i) => (
              <Step key={degree} when={step === i} className="only-tech">
                <ul className="grid gap-x-6 border-t border-accent/40 px-5 py-3 md:grid-cols-2">
                  {outcomes.map((outcome) => (
                    <li key={outcome} data-line>
                      <span className="text-accent" aria-hidden="true">
                        +{" "}
                      </span>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </Step>
            ))}
          </div>
        </Window>
      }
    >
      {EDUCATION.map((edu, i) => (
        <Step key={edu.degree} when={step === i}>
          <h2 data-line className="step-title">
            <Say simple={edu.plainTitle} tech={edu.degree} />
          </h2>
          <div data-line className="mt-5 flex items-center gap-4">
            <Image
              src={edu.logo}
              alt=""
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 bg-white object-contain p-1.5"
            />
            <p className="leading-snug">
              {edu.institution}
              <span className="block font-bold text-accent">{edu.duration}</span>
            </p>
          </div>
          <p data-line className="step-text">
            <Say simple={edu.plain} tech={edu.description} />
          </p>
        </Step>
      ))}
    </Room>
  );
}
