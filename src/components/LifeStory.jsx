"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDUCATION } from "@/data/education";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Sketch } from "./Ink";
import StoryBug, { animateBug } from "./StoryBug";
import StorySketch from "./StorySketch";
gsap.registerPlugin(ScrollTrigger);

const years = [
  {
    id: "school",
    title: "My first programs",
    place: "schoolyard",
    pose: "uniform",
    text: "In computer science class, I learned to break a problem into steps and turn those steps into code.",
    skills: [["Programming basics"]],
  },
  {
    id: "diploma",
    title: "Python at work",
    place: "lab",
    pose: "python",
    text: "During my computer engineering diploma, I joined Softrix as a Python intern and wrote scripts to automate repetitive tasks.",
    note: "June – July 2022",
    skills: [["Python", "python"], ["Automation"], ["Debugging"]],
  },
  {
    id: "college",
    title: "Building at CEG",
    place: "ceg-campus",
    pose: "college",
    text: "At CEG, I went from scripts to three interactive projects as part of my B.E. in Computer Science and Engineering.",
    skills: [
      ["React", "react"],
      ["JavaScript", "js"],
      ["MongoDB", "mongodb"],
    ],
  },
];

// Little ink sketches that travel with the character, in chapter order.
function Thought({ chapter }) {
  return (
    <svg className="thought" viewBox="0 0 112 90" fill="none" stroke="currentColor"
      strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#fff4dc" d="M15 35C14 15 35 7 61 8c26 1 43 11 42 32-1 20-20 27-43 26l-13 14 1-15C26 62 15 53 15 35Z" />
      {chapter === "school" ? (
        <>
          <path d="M46 27 32 37l13 10m28-19 12 10-13 9" />
          <path stroke="#c43d24" d="M64 21 53 53" />
        </>
      ) : chapter === "diploma" ? (
        <>
          <path d="m40 23 15 13-16 12" />
          <path className="terminal-caret" stroke="#c43d24" d="M59 49h18" />
        </>
      ) : (
        <>
          <path d="M59 32v8m-21 6v-6h42v6" />
          <path fill="#ffd08e" d="M30 46h16v10H30zm21 0h16v10H51zm21 0h16v10H72z" />
          <path fill="#ed6843" d="M48 18h22v13H48Z" />
        </>
      )}
    </svg>
  );
}

function Frame({ year, index }) {
  return (
    <div className={"frame frame-" + index} aria-hidden="true">
      <div className="scene-track">
        <div className="scene-pan">
          <div className="scene-camera">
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
          </div>
          <Thought chapter={year.id} />
          <StoryBug chapter={year.id} />
          <div className="actor">
            {index === 0 && (
              <svg className="landing-dust" viewBox="0 0 160 36" fill="#fff1cf" stroke="#ab622c"
                strokeLinecap="round" strokeWidth="1.5">
                <path d="M65 30H10Q0 19 15 18Q20 4 33 17Q45 10 49 24Z" />
                <path d="M95 30h54q12-9-2-14-8-16-19-1-12-3-15 9Z" />
                <path fill="none" d="M38 6 32 1m20 11-2-6m59 4 4-8m10 6 6-4" />
              </svg>
            )}
            <Image
              alt=""
              src={"/journey/" + year.pose + ".webp"}
              fill
              fetchPriority="low"
              unoptimized
            />
          </div>
        </div>
        {index > 0 && (
          <svg className="pan-lines" viewBox="0 0 600 450" fill="#ffefce">
            <path d="M0 50 215 52 0 55Z" />
            <path d="M0 66 93 67 0 69Z" />
            <path d="M0 320 137 323 0 325Z" />
            <path d="M0 347 257 348 0 352Z" />
          </svg>
        )}
      </div>
    </div>
  );
}

// Give each cut its own clock so stopping the scroll never strands two
// different locations halfway across the same window.
function transitionScene(frame, previous, beat, stacked) {
  const track = frame.querySelector(".scene-track");
  const timeline = gsap.timeline({
    defaults: { ease: "power2.inOut", duration: 0.84 },
    scrollTrigger: {
      // The date marks the start of the visible copy. The beat itself
      // includes variable empty space above it on tall screens.
      trigger: stacked ? beat.querySelector(".dates") : frame,
      start: stacked ? "top 71%" : "top bottom",
      toggleActions: "play none none reverse",
      end: stacked ? "top 23%" : "top 32%",
      preventOverlaps: "story-scenes",
    },
  });

  if (stacked) {
    // Animate distinct wrappers on entry and exit so the middle scene can
    // be traversed in either direction without competing transforms.
    timeline
      .to(previous.querySelector(".scene-paper"), {
        xPercent: 16, scale: 1.22,
      }, 0)
      .to(previous.querySelector(".scene-pan"), {
        xPercent: -26,
      }, 0)
      .fromTo(track, { xPercent: 100 }, { xPercent: 0 }, 0);
  }

  // A short hand-drawn accent at the fastest part of the pan.
  timeline.fromTo(frame.querySelectorAll(".pan-lines path"),
    { x: 0, xPercent: -105 },
    { xPercent: 0, duration: .2, stagger: .025, ease: "power2.out" },
    stacked ? .22 : .02,
  ).to(frame.querySelectorAll(".pan-lines path"),
    { xPercent: -105, duration: .24, stagger: .018, ease: "power2.inOut" },
    stacked ? .49 : .29,
  );

  // On phones the frames already travel vertically with the page. Pan
  // inside the crop so even a sliver of the next chapter shows artwork.
  timeline
    .fromTo(frame.querySelector(".scenery"),
      { scale: stacked ? 1.32 : 1.18, xPercent: stacked ? -15 : 8 },
      { scale: 1, xPercent: 0, duration: 1.02, ease: "power2.out" },
      0,
    )
    .fromTo(frame.querySelector(".actor"),
      { xPercent: stacked ? 38 : 26, scale: 1.08 },
      { xPercent: 0, scale: 1, duration: 0.76, ease: "power3.out" },
      stacked ? 0.26 : 0.12,
    )
    .from(frame.querySelector(".thought"), {
      scale: 0, rotation: -16, ease: "back.out(1.65)", duration: 0.38,
    }, stacked ? 0.58 : 0.34);
}

function setUpFall(el) {
  const bar = document.querySelector(".grip-bar");
  if (!bar) return () => {};
  const cable = bar.parentElement;
  const flyer = el.querySelector(".flyer");
  const grip = el.querySelector(".grip");
  const frame = el.querySelector(".frame-0");
  const target = frame.querySelector(".actor");
  const adult = flyer.querySelector(".flight-adult");
  const student = flyer.querySelector(".flight-student");
  const put = gsap.quickSetter(flyer, "css");
  const landing = gsap.timeline({ paused: true })
    .fromTo(target.querySelector("img"), {
      transformOrigin: "50% 100%", scaleY: .79, scaleX: 1.06, rotation: -5,
    }, { scaleY: 1, scaleX: 1, rotation: 0, duration: .48, ease: "back.out(2.5)" })
    .fromTo(target.querySelector(".landing-dust"), { opacity: 1, scale: .42 },
      { opacity: 0, scale: 1.22, yPercent: -32, duration: .42, ease: "power2.out" }, 0)
    .fromTo(frame.querySelector(".thought"), { scale: 0, rotation: -16 },
      { scale: 1, rotation: 0, duration: .42, ease: "back.out(1.65)" }, .22);
  const clamp = gsap.utils.clamp(0, 1);
  let startX, startY, size, end, landed;
  function measure() {
    const box = el.getBoundingClientRect();
    const handle = bar.getBoundingClientRect();
    size = flyer.offsetHeight;
    startX = handle.left + handle.width / 2 - size * .02;
    startY = handle.top + handle.height / 2 + size * .465;
    // Leave room for the whole courtyard, including the student's shoes.
    end = Math.max(
      1,
      box.top + scrollY + frame.offsetHeight * .5 - innerHeight * .54,
    );
  }
  function update(self) {
    const p = self.progress;
    const fade = clamp((p - .055) / .13);
    cable.style.opacity = 1 - fade;
    cable.toggleAttribute("data-away", fade === 1);
    const onGround = p >= .95;
    if (landed !== onGround) {
      flyer.style.visibility = onGround ? "hidden" : "visible";
      target.style.opacity = onGround ? 1 : 0;
      if (!onGround) landing.pause(0);
      else if (landed === undefined) landing.progress(1);
      else landing.restart();
      landed = onGround;
    }
    if (onGround) return;
    const rect = target.getBoundingClientRect();
    const t = clamp((p - .045) / .905);
    const arc = Math.sin(t * Math.PI);
    const aim = Math.sin(t * Math.PI / 2);
    const x = startX + (rect.left + rect.width / 2 - startX) * aim
      + (startX > innerWidth * .76 ? -1 : 1) * arc * size * .29;
    const height = size + (rect.height * .79 - size) * t * t;
    const y = startY + (rect.bottom - height / 2 - startY) * t * t;
    // Clip in screen space. Only the images rotate, so the seam stays
    // flush with the moving frame even when the frame becomes sticky.
    const edge = frame.getBoundingClientRect().top - (y - size / 2);
    const cut = Math.max(-size, Math.min(2 * size, edge));
    adult.style.clipPath = `inset(-100% -100% ${size - cut}px)`;
    student.style.clipPath = `inset(${cut}px -100% -100%)`;
    grip.style.opacity = t < .05 ? 1 : 0;
    adult.style.opacity = t < .05 ? 0 : 1;
    flyer.style.setProperty("--flight-turn", Math.sin(2 * Math.PI * t) * 16 + "deg");
    flyer.style.setProperty("--flight-size", height / size);
    put({
      x: x - size / 2,
      y: y - size / 2,
    });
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
      media.add({
        motion: MOTION,
        stacked: "(min-width: 901px) and (min-height: 620px)",
      }, ({ conditions }) => {
        if (!conditions.motion) return;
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
          const frame = el.querySelector(".frame-" + i);
          animateBug(frame, conditions.stacked ? beat : frame, years[i].id);
          const arrow = beat.querySelector(".next-year");
          if (arrow) {
            const header = document.querySelector("header");
            gsap.to(arrow, {
              opacity: 0, ease: "none",
              scrollTrigger: {
                trigger: arrow,
                start: () => "bottom " + (header.offsetHeight + 48),
                end: () => "bottom " + header.offsetHeight,
                scrub: true,
              },
            });
          }
          gsap.fromTo(frame.querySelector(".scene-camera"),
            { scale: 1.045, xPercent: 1.8 },
            {
              scale: 1.015, xPercent: -0.55, ease: "none",
              scrollTrigger: {
                trigger: conditions.stacked ? beat : frame,
                start: "top 78%", end: "bottom 25%", scrub: 0.45,
              },
            },
          );
          gsap.from(beat.querySelector(".story-sketch"), {
            opacity: 0, y: 18, rotation: -18, scale: .65,
            delay: .22, duration: .65, ease: "back.out(1.6)",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: beat.querySelector("h2"), start: "top 88%", once: true },
          });
          gsap.from(beat.querySelectorAll(".story-mark path"), {
            strokeDashoffset: 1, stagger: 0.32, duration: 0.46, ease: "power2.inOut",
            scrollTrigger: { trigger: beat.querySelector("h2"), start: "top 78%", once: true },
          });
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
          if (i > 0) {
            transitionScene(
              frame,
              el.querySelector(".frame-" + (i - 1)),
              beat,
              conditions.stacked,
            );
          }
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
        <Image src="/journey/hang.webp" alt="" fill unoptimized preload className="grip" />
        <div className="flight-adult">
          <Image src="/journey/drop.webp" alt="" fill unoptimized preload />
        </div>
        <div className="flight-student">
          <Image src="/journey/school-jump.webp" alt="" fill unoptimized preload />
        </div>
      </div>
      {years.map((year, i) => (
        <div className="chapter-row" key={year.pose}>
          <Frame year={year} index={i} />
          <div className="beat" id={year.id}>
            <p className="dates">{EDUCATION[i].duration}</p>
            <div className="chapter-title">
            <h2>
              {year.title.slice(0, year.title.lastIndexOf(" ") + 1)}
              <span className="marked-word">
                {year.title.split(" ").at(-1)}
                <svg className="story-mark" viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M3 15Q81 -2 216 8" />
                  <path pathLength="1" d="M65 20Q127 9 199 13" />
                </svg>
              </span>
            </h2>
            <StorySketch chapter={year.id} />
            </div>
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
              <a href="#loq-title" className="visit">
                Meet my laptop <ArrowDown size={20} />
              </a>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
