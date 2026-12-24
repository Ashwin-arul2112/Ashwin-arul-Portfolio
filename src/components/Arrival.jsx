"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";

export default function Arrival() {
  const root = useRef(null);
  useGSAP(
    () => {
      const screen = root.current;
      if (
        location.pathname !== "/" ||
        location.hash ||
        window.scrollY > 0 ||
        !matchMedia(MOTION).matches
      ) {
        screen.hidden = true;
        return;
      }
      let closed = false;
      const bar = screen.querySelector(".load-track span");
      const counter = screen.querySelector("output");
      const meter = { value: 0 };
      const draw = () => {
        bar.style.transform = "scaleX(" + meter.value / 100 + ")";
        counter.textContent = Math.floor(meter.value) + "%";
      };
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".sun-mark", { scale: 0.4, y: 55, opacity: 0, duration: 0.72 })
        .from(
          ".rays",
          {
            rotate: -45,
            scale: 0.72,
            opacity: 0,
            transformOrigin: "50% 50%",
            duration: 0.65,
          },
          0.22,
        )
        .from(".aa-left", { x: -230, opacity: 0, duration: 0.55 }, 0.14)
        .from(".aa-right", { x: 230, opacity: 0, duration: 0.55 }, 0.14)
        .from(".dawn path", { y: 210, stagger: 0.075, duration: 0.92 }, 0)
        .to(meter, { value: 87, duration: 1.24, onUpdate: draw }, 0);
      function leave(skip = false) {
        if (closed) return;
        closed = true;
        intro.kill();
        screen.classList.add("leaving");
        window.dispatchEvent(new Event("portfolio-ready"));
        gsap
          .timeline({
            onComplete: () => {
              screen.hidden = true;
            },
          })
          .to(meter, { value: 100, duration: skip ? 0 : 0.16, onUpdate: draw })
          .to(screen, {
            clipPath: "inset(0 0 100% 0 round 0 0 60px 60px)",
            duration: skip ? 0.22 : 0.72,
            ease: "expo.inOut",
          });
      }
      const skip = () => leave(true);
      const input = (e) => {
        if (["Escape", "Tab", "PageDown", " "].includes(e.key)) skip();
      };
      const assets = Promise.allSettled([
        document.fonts.ready,
        ...Array.from(
          document.querySelectorAll(".surface img,.flyer img"),
          (img) => img.decode(),
        ),
      ]);
      const min = gsap.delayedCall(0.95, () => assets.then(() => leave()));
      const limit = gsap.delayedCall(2.6, () => leave());
      screen.addEventListener("click", skip);
      window.addEventListener("keydown", input);
      window.addEventListener("scroll", skip, { once: true });
      return () => {
        closed = true;
        min.kill();
        limit.kill();
        screen.removeEventListener("click", skip);
        window.removeEventListener("keydown", input);
        window.removeEventListener("scroll", skip);
        gsap.killTweensOf([screen, meter]);
      };
    },
    { scope: root },
  );
  return (
    <div
      ref={root}
      className="arrival"
      role="status"
      aria-label="Loading Ashwin Arul’s portfolio"
    >
      <div className="intro-mark">
        <svg viewBox="0 0 648 648" className="sun-mark" aria-hidden="true">
          <g
            className="rays"
            stroke="#ce3e26"
            strokeWidth="6"
            strokeLinecap="round"
          >
            {Array.from({ length: 36 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i * 10 + " 324 324)"}
                d={i % 3 === 0 ? "M324 -41V-91" : "M324 -41V-60"}
              />
            ))}
          </g>
          <circle cx="324" cy="324" r="324" fill="#d83b26" />
          <g fill="#fff3dc">
            <polygon
              className="aa-left"
              points="246.76,159.192 244.76,159.192 148.76,342.192 193.76,342.192 241.76,250.192 291.76,343.192 287.76,350.192 143.76,350.192 76.76,475.192 126.76,475.192 165.76,397.192 173.76,384.192 231.76,384.192 231.554,386.114 231.369,387.278 231.003,389.133 230.76,390.192 230.348,392.406 218.676,392.406 246.456,475.192 255.767,456.179 327.76,314.192"
            />
            <polygon
              className="aa-right"
              points="588.76,350.192 366.76,349.192 417.76,251.192 421.951,258.668 462.76,342.192 509.76,342.192 417.76,159.192 415.76,159.192 366.76,256.192 271.76,437.192 253.76,475.192 300.76,475.192 348.76,384.192 480.76,384.192 525.76,475.192 577.76,475.192 532.76,385.192 570.76,384.192"
            />
          </g>
        </svg>
        <strong>Ashwin Arul</strong>
      </div>
      <svg
        className="dawn"
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#afc4c6"
          d="M0 140L220 26 420 168 584 136 739 210 911 125 1030 158 1245 15 1440 140V410H0Z"
        />
        <path
          fill="#68889b"
          d="M0 16L225 137 315 104 494 194 720 259 829 245 1168 92 1255 128 1440 40V410H0Z"
        />
        <path
          fill="#324f62"
          d="M0 134L150 90 308 188 514 216 788 292 967 204 1087 187 1224 120 1440 198V410H0Z"
        />
        <path
          fill="#142331"
          d="M0 110Q300 265 547 276T976 254L1222 211 1440 104V410H0Z"
        />
      </svg>
      <div className="loading-bar">
        <button type="button">Skip intro</button>
        <div className="load-track">
          <span />
        </div>
        <output aria-hidden="true">0%</output>
      </div>
    </div>
  );
}
