"use client";
import { STACKS } from "@/data/skills";
import { Branch, Lettering } from "./Ink";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PanelsTopLeft, Server, Database, Cloud } from "lucide-react";
gsap.registerPlugin(ScrollTrigger);

const marks = {
  "React Native": "react",
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  "Google Cloud Console": "googlecloud",
  HTML: "html5",
  Tailwind: "tailwindcss",
};
const layers = [PanelsTopLeft, Server, Database, Cloud];
const stories = [
  "I built the SR Naidu Realty website with Next.js and its phone app with React Native.",
  "I used WebSockets to let visitors control Tactyle displays from their phones.",
  "I used Supabase and PostgreSQL for real estate listings and user accounts.",
  "I moved SR Naidu Realty onto an Ubuntu server with Docker and Nginx.",
];
function SkillMark({ name }) {
  return (
    <Image
      src={"/stack/" + (marks[name] || name.toLowerCase()) + ".svg"}
      alt=""
      width={24}
      height={24}
      unoptimized
    />
  );
}
function StackArt({ layer, change }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 420 414" className="hardware" aria-hidden="true">
      <g stroke="#94bacc" strokeDasharray="4 5" opacity=".6">
        <path d="M100 116v204M320 116v204M210 30v360M67 88v205M353 88v205" />
      </g>
      {[3, 2, 1, 0].map((i) => {
        const active = i === layer;
        const color = ["#ff8969", "#81c3ed", "#a8d5a1", "#e3c586"][i];
        return (
          <g
            key={i}
            transform={"translate(0 " + (107 + i * 62) + ")"}
            className="stack-layer"
            onClick={() => change(i)}
          >
            <title>{STACKS[i].title}</title>
            <motion.g
              animate={{
                y: i < layer ? -22 : active ? -12 : 12,
                x: active ? -10 : 0,
              }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", damping: 20, stiffness: 135 }
              }
            >
              <path
                d="M50 0v12q0 5 8 9L200 84q10 5 20 0l142-63q8-4 8-9V0"
                fill={active ? color : "#334857"}
                stroke={color}
              />
              <path
                d="M57 -7L198 -70Q210 -75 222 -70L363 -7Q378 0 363 7L222 70Q210 75 198 70L57 7Q42 0 57 -7Z"
                fill={active ? color : "#1b3344"}
                stroke={color}
                strokeWidth="1.75"
              />
              <g
                stroke={active ? "#142331" : color}
                fill="none"
                opacity={active ? 0.84 : 0.44}
              >
                <path d="M92 1l51 23h29l26 12m-83-45 45 20h26l47 20m95-28-68 30h-21l-32 15M281 2l-28 12h-39M167-11l39-18h25l34 15" />
                <path d="M110 2l100-45L310 2 210 46Z" strokeDasharray="3 6" />
                {active && (
                  <path
                    className="pulse"
                    d="M110 2l100-45L310 2 210 46Z"
                    pathLength="1"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray=".12 .88"
                  />
                )}
                {[
                  [92, 1],
                  [115, -9],
                  [328, 3],
                  [281, 2],
                  [207, 48],
                  [233, 31],
                  [265, -14],
                ].map(([x, y]) => (
                  <circle key={x} cx={x} cy={y} r="3" fill="currentColor" />
                ))}
              </g>
              <path
                d="M169 0l41-19 41 19-41 19Z"
                fill={active ? "#152435" : color}
              />
              <g fill={active ? "#142331" : color}>
                {[0, 1, 2].map((k) => (
                  <circle key={k} cx={78 + 10 * k} cy={24 + 4.5 * k} r="2" />
                ))}
              </g>
            </motion.g>
          </g>
        );
      })}
    </svg>
  );
}
export default function Tools({ solo }) {
  const [layer, choose] = useState(0);
  const [index, setIndex] = useState(null);
  const root = useRef(null);
  const reduce = useReducedMotion();
  function change(i) {
    choose(i);
    setIndex(null);
  }
  useEffect(() => {
    function jump(e) {
      const name = e.detail;
      const i = STACKS.findIndex((group) =>
        group.skills.some(([skill]) => skill === name),
      );
      if (i === -1) return;
      choose(i);
      setIndex(STACKS[i].skills.findIndex(([skill]) => skill === name));
    }
    window.addEventListener("explore-skill", jump);
    return () => window.removeEventListener("explore-skill", jump);
  }, []);
  const group = STACKS[layer];
  const skill = group.skills[index];
  const Title = solo ? "h1" : "h2";
  const SkillTitle = solo ? "h2" : "h3";
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const art = root.current.querySelector(".hardware");
        const pieces = art.querySelectorAll(".stack-layer");
        gsap.from(pieces, {
          opacity: 0,
          y: 90,
          stagger: 0.11,
          ease: "expo.out",
          duration: 1.1,
          scrollTrigger: {
            trigger: art,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        });
        const rotate = gsap.quickTo(art, "rotationY", { duration: 0.7 });
        const tilt = gsap.quickTo(art, "rotationX", { duration: 0.7 });
        const frame = art.parentElement;
        function move(e) {
          if (e.pointerType === "mouse") {
            const b = frame.getBoundingClientRect();
            rotate(((e.clientX - b.left) / b.width) * 26 - 13);
            tilt(10 - ((e.clientY - b.top) / b.height) * 20);
          }
        }
        function reset() {
          rotate(0);
          tilt(0);
        }
        frame.addEventListener("pointermove", move);
        frame.addEventListener("pointerleave", reset);
        return () => {
          frame.removeEventListener("pointermove", move);
          frame.removeEventListener("pointerleave", reset);
        };
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <section id="skills" className="block-section" ref={root}>
      <Title><Lettering>My stack</Lettering><Branch layer={layer} /></Title>
      <div className="cameo" style={{ "--layer": layer }} aria-hidden="true">
        <Image src="/journey/point.webp" alt="" width={510} height={500} unoptimized />
      </div>
      <div className="bench">
        <div className="boards">
          <StackArt layer={layer} change={change} />
        </div>
        <div className="console-panel">
          <div
            className="categories"
            role="group"
            aria-label="Skill categories"
          >
            {STACKS.map((item, i) => {
              const Icon = layers[i];
              return (
                <button
                  key={item.title}
                  aria-pressed={layer === i}
                  onClick={() => change(i)}
                >
                  <Icon size={20} />
                  {item.title}
                </button>
              );
            })}
          </div>
          <div className="skill-description" aria-live="polite">
            <motion.div
              key={layer + "-" + index}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <SkillTitle>{skill ? skill[0] : group.title}</SkillTitle>
              <p>{skill ? skill[1] : stories[layer]}</p>
            </motion.div>
          </div>
          <div
            className="pick-skill"
            key={group.title}
            role="group"
            aria-label={group.title + " skills"}
          >
            {group.skills.map(([name], i) => (
              <motion.button
                key={name}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.035 }}
                aria-pressed={index === i}
                onClick={() => setIndex(index === i ? null : i)}
              >
                <SkillMark name={name} />
                {name}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
