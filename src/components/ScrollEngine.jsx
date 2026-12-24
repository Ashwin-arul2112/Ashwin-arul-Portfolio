"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, MOTION } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function ScrollEngine() {
  const path = usePathname();
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(MOTION, () => {
      const lenis = new Lenis({
        lerp: 0.115,
        stopInertiaOnNavigate: true,
        virtualScroll: () => !document.querySelector("dialog[open]"),
      });
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      lenis.on("scroll", ScrollTrigger.update);
      function navigate(e) {
        const a = e.target.closest?.('a[href^="#"]');
        if (
          !a ||
          e.defaultPrevented ||
          e.button ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const destination = document.getElementById(a.hash.slice(1));
        if (!destination) return;
        e.preventDefault();
        if (location.hash !== a.hash) history.pushState(null, "", a.hash);
        jump(destination);
      }
      function jump(destination, immediate = false) {
        destination.tabIndex = -1;
        destination.focus({ preventScroll: true });
        // Measure layout coordinates before scrolling. Animated transforms and
        // browser focus updates can temporarily move the visible bounding box.
        let top = 0;
        for (let node = destination; node; node = node.offsetParent)
          top += node.offsetTop;
        const padding =
          parseFloat(
            getComputedStyle(document.documentElement).scrollPaddingTop,
          ) || 0;
        const margin = parseFloat(getComputedStyle(destination).scrollMarginTop) || 0;
        lenis.scrollTo(Math.max(0, top - padding - margin), {
          immediate,
          duration: 1.12,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      }
      document.addEventListener("click", navigate);
      // Next can position a deep link before the new route's sticky layout
      // and Lenis measurements are ready. Resolve it once after layout.
      const hash = location.hash;
      const frame = requestAnimationFrame(() => {
        if (!hash || hash !== location.hash) return;
        const destination = document.getElementById(hash.slice(1));
        if (!destination) return;
        lenis.resize();
        jump(destination, true);
      });
      const resize = new ResizeObserver(() => ScrollTrigger.refresh());
      resize.observe(document.querySelector("main"));
      document.querySelectorAll(".ink svg").forEach((drawing) => {
        const [curve, arrow] = drawing.querySelectorAll("path");
        const shortcut = drawing.closest(".next-year");
        gsap.timeline({
          defaults: { ease: shortcut ? "power1.inOut" : "none" },
          scrollTrigger: {
            trigger: drawing,
            start: "top 97%",
            end: "bottom 68%",
            scrub: shortcut ? false : 0.28,
            once: Boolean(shortcut),
          },
        })
          .from(curve, { strokeDashoffset: 1, duration: 0.8 })
          .from(arrow, { strokeDashoffset: 1, duration: 0.2 });
      });
      gsap.utils.toArray(".block-section > :is(h1,h2), .company :is(h1,h2), #about :is(h1,h2)").forEach((title) => {
        const words = title.querySelectorAll(".ink-word");
        gsap.from(words.length ? words : title, {
          stagger: 0.07,
          clearProps: "clipPath,transform",
          clipPath: "inset(0 0 100% 0)",
          y: 36,
          duration: 0.95,
          ease: "power4.out",
          scrollTrigger: { trigger: title, start: "top 96%", once: true },
        });
      });
      const laptop = document.querySelector(".loq");
      if (laptop) {
        gsap.timeline({
          scrollTrigger: { trigger: laptop, start: "top 82%", once: true },
          defaults: { clearProps: "transform,opacity" },
        })
          .from(".loq-art", { xPercent: -16, rotation: -10, opacity: 0, duration: .85, ease: "power3.out" })
          .from(".loq-heart", { scale: 0, rotation: -36, duration: .56, ease: "back.out(2.5)" }, .48);
      }
      const branch = document.querySelector(".git-sketch");
      if (branch) {
        gsap.from(branch.firstElementChild, {
          strokeDasharray: 1, strokeDashoffset: 1, duration: 1,
          ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset",
          scrollTrigger: { trigger: branch, start: "top 92%", once: true },
        });
      }
      // Keep each project's layout stable while its contents enter the viewport.
      document.querySelectorAll(".featured .case").forEach((card) => {
        gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.85, clearProps: "transform,clipPath,opacity" },
          scrollTrigger: { trigger: card, start: "top 91%", once: true },
        })
          .from(card.querySelector(".system"), {
            clipPath: "inset(0 0 75% 0 round 22px)", y: 25,
          })
          .from(card.querySelectorAll(".case-copy > *"), {
            y: 24, opacity: 0, stagger: 0.075,
          }, 0.12);
      });
      return () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        document.removeEventListener("click", navigate);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => media.revert();
  }, [path]);
  return null;
}
