"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDUCATION } from "@/data/education";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Sketch } from "./Ink";
gsap.registerPlugin(ScrollTrigger);

const years = [
  {
    id: "school",
    title: "My first programs",
    place: "schoolyard",
    pose: "uniform",
    text: "I wrote my first programs in computer science class.",
    skills: [["Programming basics"]],
  },
  {
    id: "diploma",
    title: "Python at work",
    place: "lab",
    pose: "python",
    text: "During my computer engineering diploma, I wrote automation scripts as a Python intern at Softrix.",
    note: "June – July 2022",
    skills: [["Python", "python"], ["Automation"], ["Debugging"]],
  },
  {
    id: "college",
    title: "From class to code",
    place: "guindy",
    pose: "college",
    text: "I built three projects during my B.E. in Computer Science and Engineering at CEG.",
    skills: [
      ["React", "react"],
      ["JavaScript", "js"],
      ["MongoDB", "mongodb"],
    ],
  },
];
function Frame({ year, index }) {
  return (
    <div className={"frame frame-" + index} aria-hidden="true">
      <div className="scene-paper">
        <Image
          alt=""
          className="scenery"
          src={"/journey/" + year.place + ".webp"}
          fill
          fetchPriority="low"
          unoptimized
        />
      </div>
      <div className="actor">
        <Image
          alt=""
          src={"/journey/" + year.pose + ".webp"}
          fill
          fetchPriority="low"
          unoptimized
        />
      </div>
    </div>
  );
}

function setUpFall(el) {
  const bar = document.querySelector(".grip-bar");
  const cable = bar.parentElement;
  const flyer = el.querySelector(".flyer");
  const grip = el.querySelector(".grip");
  const falling = el.querySelector(".falling");
  const target = el.querySelector(".frame-0 .actor");
  const put = gsap.quickSetter(flyer, "css");
  const setSchool = gsap.quickSetter(target, "opacity");
  const setHand = gsap.quickSetter(grip, "opacity");
  const setDrop = gsap.quickSetter(falling, "opacity");
  const clamp = gsap.utils.clamp(0, 1);
  let startX, startY, size, end;
  function measure() {
    const box = el.getBoundingClientRect();
    const handle = bar.getBoundingClientRect();
    size = flyer.offsetHeight;
    startX = handle.left + handle.width / 2 - size * .02;
    startY = handle.top + handle.height / 2 + size * .465;
    // Land when the first illustration is substantially inside the viewport.
    end = Math.max(
      1,
      box.top + scrollY + target.offsetHeight * 0.9 - innerHeight * 0.56,
    );
  }
  function update(self) {
    const p = self.progress;
    const fade = clamp((p - .055) / .13);
    cable.style.opacity = 1 - fade;
    cable.toggleAttribute("data-away", fade === 1);
    if (p === 1) {
      flyer.style.visibility = "hidden";
      setSchool(1);
      return;
    }
    const rect = target.getBoundingClientRect();
    const t = clamp((p - 0.035) / 0.965);
    const land = clamp((t - 0.82) / 0.18);
    const x =
      startX +
      (rect.left + rect.width / 2 - startX) * Math.sin((t * Math.PI) / 2) +
      Math.sin(t * Math.PI) * size * 0.34;
    const y = startY + (rect.top + rect.height / 2 - startY) * t * t;
    put({
      visibility: "visible",
      x: x - size / 2,
      y: y - size / 2,
      rotation: Math.sin(t * 2 * Math.PI) * 18,
      scale: 1 + land * (rect.height / size - 0.95),
    });
    const release = clamp(t * 9);
    setHand(1 - release);
    setDrop(release * (1 - land));
    setSchool(land);
  }
  measure();
  const trigger = ScrollTrigger.create({
    start: 0,
    end: () => {
      measure();
      return end;
    },
    onRefresh: update,
    onUpdate: update,
  });
  update(trigger);
  return () => {
    cable.style.removeProperty("opacity");
    cable.removeAttribute("data-away");
  };
}
export default function LifeStory() {
  const root = useRef(null);
  useGSAP(
    () => {
      const el = root.current;
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const clearCable = setUpFall(el);
        const portrait = document.querySelector(".portrait .portrait-art");
        if (portrait) {
          gsap.to(portrait, {
            clipPath: "inset(0% 0% 100% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: portrait.parentElement,
              start: "top 78%",
              end: "center 52%",
              scrub: 0.45,
            },
          });
        }
        el.querySelectorAll(".beat").forEach((beat, i) => {
          gsap.from(beat.querySelectorAll("h2, h3, p:not(.dates)"), {
            clipPath: "inset(0 0 100% 0)",
            y: 16,
            stagger: 0.08,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: beat.querySelector("h2"), start: "top 93%", once: true },
          });
          gsap.from(beat.querySelectorAll(".talents li"), {
            opacity: 0,
            y: 22,
            scale: 0.86,
            stagger: 0.12,
            duration: 0.6,
            ease: "back.out(1.5)",
            scrollTrigger: {
              trigger: beat.querySelector(".talents"),
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
          });
          gsap.from(beat.querySelector(".dates"), {
            opacity: 0,
            y: 28,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: beat,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          });
          const frame = el.querySelector(".frame-" + i);
          if (!i) return;
          const stacked = () => getComputedStyle(frame).position === "sticky";
          const reveal = gsap.timeline({
            scrollTrigger: {
              trigger: beat,
              start: () =>
                stacked() ? "top 82%" : "top-=" + frame.offsetHeight + " 95%",
              end: () =>
                stacked() ? "top 48%" : "top-=" + frame.offsetHeight + " 59%",
              scrub: 0.48,
            },
          });
          const origin = i === 1 ? "32% 38%" : "72% 56%";
          const iris = radius => `circle(${radius}% at ${origin})`;
          reveal
            .fromTo(
              frame,
              { clipPath: iris(0) },
              {
                clipPath: iris(112),
                ease: "sine.inOut",
                duration: 1,
              },
              0,
            )
            .fromTo(
              frame.querySelector(".scene-paper"),
              { clipPath: iris(0) },
              { clipPath: iris(112), ease: "sine.inOut", duration: 1 },
              0.025,
            )
            .from(
              frame.querySelector(".scenery"),
              { scale: 1.18, xPercent: -6, duration: 1.25, ease: "power2.out" },
              0,
            )
            .from(
              frame.querySelector(".actor"),
              {
                xPercent: 38,
                yPercent: 12,
                rotate: 5,
                opacity: 0,
                duration: 0.75,
                ease: "power3.out",
              },
              0.5,
            );
        });
        return () => {
          clearCable();
          el.querySelector(".frame-0 .actor").style.removeProperty("opacity");
          el.querySelector(".flyer").removeAttribute("style");
        };
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <section id="story" className="story" ref={root} aria-label="My journey">
      <div className="flyer" aria-hidden="true">
        {["hang", "drop"].map((pose, i) => (
          <Image
            key={pose}
            src={"/journey/" + pose + ".webp"}
            alt=""
            fill
            unoptimized
            preload
            className={i ? "falling" : "grip"}
          />
        ))}
      </div>
      {years.map((year, i) => (
        <div className="chapter-row" key={year.pose}>
          <Frame year={year} index={i} />
          <div className="beat" id={year.id}>
            <p className="dates">{EDUCATION[i].duration}</p>
            <h2>{year.title}</h2>
            <h3>{EDUCATION[i].institution}</h3>
            <p>{year.text}</p>
            {year.note && <p className="intern-date">{year.note}</p>}
            <ul className="talents">
              {year.skills.map(([skill, icon]) => (
                <li key={skill}>
                  {icon ? (
                    <a
                      href="#skills"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("explore-skill", { detail: skill }),
                        )
                      }
                    >
                      <Image
                        src={"/icons/" + icon + ".svg"}
                        width={24}
                        height={24}
                        alt=""
                      />
                      {skill}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    skill
                  )}
                </li>
              ))}
            </ul>
            {years[i + 1] && (
              <a className="next-year" href={"#" + years[i + 1].id}
                aria-label={"Continue to " + years[i + 1].title}>
                <Sketch kind={i === 0 ? "turn" : "bend"} />
              </a>
            )}
            {i === 2 && (
              <a href="#projects" className="visit">
                Try the projects <ArrowDown size={20} />
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
