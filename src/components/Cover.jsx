"use client";
import Image from "next/image";
import Terrain from "./Terrain";
import Atmosphere from "./Atmosphere";
import { Flight, launch } from "./Ink";
import { useRef, useState } from "react";
import {
  Pause,
  Play,
  ArrowDown,
  CodeXml,
  X,
  Download,
  Github,
  Linkedin,
} from "lucide-react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/lib/site";
gsap.registerPlugin(ScrollTrigger);
export default function Cover() {
  const [paused, setPaused] = useState(false);
  const [inspect, setInspect] = useState(false);
  const [columns, setColumns] = useState(48);
  const stage = useRef(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const el = stage.current;
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .from(".mountain", { scale: 1.16, duration: 1.9 })
          .from(
            ".headline strong",
            { yPercent: 110, rotate: 3, duration: 1.1, stagger: 0.12 },
            0.08,
          )
          .from(
            ".lead,.hero-actions,.edge",
            { y: 22, opacity: 0, duration: 0.85, stagger: 0.08 },
            0.38,
          );
        launch(intro, el);
        const loader = document.querySelector(
          ".arrival:not([hidden]):not(.leaving)",
        );
        if (
          loader &&
          getComputedStyle(loader).display !== "none" &&
          getComputedStyle(loader).visibility !== "hidden"
        )
          intro.pause(0);
        const begin = () => intro.play();
        window.addEventListener("portfolio-ready", begin, { once: true });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 0.55,
            },
          })
          .to(
            ".vista",
            {
              yPercent: 14,
              scale: 1.2,
              transformOrigin: "68% 42%",
              ease: "none",
            },
            0,
          )
          .to(".surface", { "--scan": "100%", ease: "none" }, 0)
          .to(".weather", { yPercent: -9, xPercent: 4, ease: "none" }, 0)
          .to(".hero-copy", { yPercent: -15, opacity: 0.15, ease: "none" }, 0);
        const move = gsap.quickTo(".mountain", "xPercent", {
          duration: 1.1,
          ease: "power3.out",
        });
        function follow(e) {
          if (e.pointerType === "mouse" && !el.classList.contains("inspect"))
            move((e.clientX / innerWidth - 0.5) * 1.6);
        }
        function reset() {
          move(0);
        }
        el.addEventListener("pointermove", follow);
        el.addEventListener("pointerleave", reset);
        return () => {
          window.removeEventListener("portfolio-ready", begin);
          el.removeEventListener("pointermove", follow);
          el.removeEventListener("pointerleave", reset);
        };
      });
      return () => media.revert();
    },
    { scope: stage },
  );
  return (
    <section
      ref={stage}
      id="home"
      className={inspect ? "inspect" : ""}
      onKeyDown={(e) => {
        if (e.key === "Escape") setInspect(false);
      }}
    >
      <div className="vista">
        <div className="mountain">
          <div className="surface">
            <Image src="/summit.webp" alt="" fill preload fetchPriority="high" unoptimized />
            <Terrain columns={columns} />
          </div>
        </div>
        <Atmosphere paused={paused || inspect} />
      </div>
      <div className="hero-copy">
        <div className="pitch" hidden={inspect}>
          <h1 className="headline">
            <b className="sr-only">Ashwin Arul, </b>
            <span>
                <strong>Full Stack<svg className="stack-sketch" aria-hidden="true"
                  viewBox="0 0 80 72" fill="none" stroke="currentColor"
                  strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 43 39 59 69 43" />
                  <path d="M9 31 39 47 69 31" />
                  <path fill="#facc87" d="M8 19 39 5 70 19 39 35Z" />
                  <path stroke="#b73021" d="M29 20h19m-6-5 6 5-6 5" />
                </svg></strong>
            </span>{" "}
            <span>
              <strong>
                Developer<em>.<Flight /></em>
              </strong>
            </span>
          </h1>
          <p className="lead">
            I design interfaces and build web and mobile apps with React,
            Node.js and PostgreSQL.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#story">
              My story <ArrowDown />
            </a>
            <a href="/Ashwinarul_Resume.pdf" download>
              Resume <Download size={19} />
            </a>
          </div>
        </div>

        {inspect && (
          <div className="inspector">
            <h2>Terrain mesh</h2>
            <p>
              I traced the skyline and used JavaScript to build a triangular
              grid over it. Move the slider to redraw the SVG.
            </p>
            <pre>
              <code>
                <span>const</span> columns = <b>{columns}</b>;{"\n"}
                <span>const</span> rows = <b>{Math.floor(columns / 2.5)}</b>;
                {"\n"}
                <span>const</span> faces = columns * rows * <b>2</b>;
              </code>
            </pre>
            <label htmlFor="density">
              Grid density{" "}
              <output htmlFor="density">
                {columns * 2 * Math.floor(columns / 2.5)} triangles
              </output>
            </label>
            <input
              type="range"
              min="16"
              max="80"
              step="4"
              id="density"
              value={columns}
              onChange={(e) => setColumns(e.target.valueAsNumber)}
            />
          </div>
        )}
      </div>
      <div className="edge">
        <div className="scene-dock">
        <button
          className="scene-toggle"
          aria-pressed={paused}
          aria-label={
            paused ? "Play landscape animation" : "Pause landscape animation"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
        <a href={site.github} target="_blank" rel="noreferrer">
          <Github size={19} />
          GitHub
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={19} />
          LinkedIn
        </a>
        </div>
        <button
          className="inspect-button"
          aria-pressed={inspect}
          onClick={() => setInspect(!inspect)}
        >
          {inspect ? (
            <>
              <X size={20} />
              Back to scene
            </>
          ) : (
            <>
              <CodeXml size={22} />
              Inspect scene
            </>
          )}
        </button>
      </div>
    </section>
  );
}
