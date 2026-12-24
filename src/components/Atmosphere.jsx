"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";

const flock = [
  [0, 34, 1, 0.72],
  [29, 1, 0.78, 0.64],
  [54, 56, 0.88, 0.81],
  [81, 17, 0.72, 0.68],
];
// The shoulder remains fixed while the wrist and wingtips sweep down.
const wings = [
  "M1 4 Q9 1 16 11 Q23 1 31 4 Q23 5 16 16 Q9 5 1 4Z",
  "M0 10 Q9 6 16 11 Q23 6 32 10 Q23 9 16 16 Q9 9 0 10Z",
  "M3 19 Q6 8 16 11 Q26 8 29 19 Q24 12 16 15 Q8 12 3 19Z",
];
export default function Atmosphere({ paused }) {
  const root = useRef(null);
  const animations = useRef([]);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const scene = root.current;
        const flight = gsap.timeline({ repeat: -1, yoyo: true });
        flight
          .to(".flock", {
            xPercent: -48,
            yPercent: -75,
            rotation: -12,
            ease: "sine.inOut",
            duration: 8,
          })
          .to(".flock", {
            xPercent: 24,
            yPercent: -124,
            rotation: 11,
            duration: 10,
            ease: "sine.inOut",
          });
        const loops = [flight];
        scene.querySelectorAll(".crow").forEach((bird, i) => {
          const period = flock[i][3];
          const beat = gsap.timeline({
            repeat: -1,
            delay: i * 0.15,
            repeatDelay: 0.9 + i * 0.21,
          });
          for (let j = 0; j < 3; j++) {
            for (const pose of [1, 2, 1, 0])
              beat.to(bird.querySelector("path"), {
                attr: { d: wings[pose] },
                duration: period / 4,
                ease: "sine.inOut",
              });
          }
          loops.push(
            beat,
            gsap.to(bird, {
              y: i % 2 ? 4 : -4,
              x: i % 2 ? -3 : 3,
              rotation: i % 2 ? -9 : 7,
              repeat: -1,
              yoyo: true,
              duration: 2.2 + i * 0.38,
              ease: "sine.inOut",
            }),
          );
        });
        animations.current = loops;
        const observer = new IntersectionObserver(([entry]) => {
          for (const loop of loops)
            loop.paused(
              !entry.isIntersecting || scene.classList.contains("still"),
            );
          scene.classList.toggle("away", !entry.isIntersecting);
        });
        observer.observe(scene);
        return () => {
          observer.disconnect();
          animations.current = [];
        };
      });
      return () => media.revert();
    },
    { scope: root },
  );
  useGSAP(() => {
    for (const animation of animations.current)
      animation.paused(paused || root.current.classList.contains("away"));
  }, [paused]);
  return (
    <div
      className={"weather" + (paused ? " still" : "")}
      ref={root}
      aria-hidden="true"
    >
      <div className="flock">
        {flock.map(([left, top, size]) => (
          <svg
            className="crow"
            key={left}
            style={{ left: left + "%", top: top + "%", width: 24 * size + "%" }}
            viewBox="0 0 32 22"
            fill="currentColor"
          >
            <path d={wings[0]} />
          </svg>
        ))}
      </div>
      <div className="haze">
        <div />
        <div />
      </div>
    </div>
  );
}
