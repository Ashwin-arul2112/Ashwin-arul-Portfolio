"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
export default function Pointer() {
  const ref = useRef(null);
  useGSAP(() => {
    const el = ref.current;
    const media = gsap.matchMedia();
    media.add(
      "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const x = gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" });
        let current = null;
        let surface = null;
        function resetSurface() {
          if (!surface) return;
          surface.style.removeProperty("--shine");
          surface.style.removeProperty("--drift-x");
          surface.style.removeProperty("--drift-y");
          surface = null;
        }
        function follow(e) {
          if (
            e.pointerType !== "mouse" ||
            e.target.closest("dialog,.arrival,input,canvas")
          ) {
            hide();
            return;
          }
          const item = e.target.closest("button,a,summary");
          const panel = item?.closest(".brand,.scene-dock,.inspect-button,#menu-trigger,.view-switch,.cards button");
          if (surface !== panel) {
            resetSurface();
            surface = panel;
          }
          if (panel) {
            const bounds = panel.getBoundingClientRect();
            const u = (e.clientX - bounds.left) / bounds.width;
            const v = (e.clientY - bounds.top) / bounds.height;
            if (panel.matches(".cards button")) {
              panel.style.setProperty("--drift-x", (u - .5) * 18 + "px");
              panel.style.setProperty("--drift-y", (v - .5) * 15 + "px");
            } else {
              panel.style.setProperty("--shine", u * 100 + "%");
            }
          }
          const demo = e.target.closest(".cards .project-art");
          el.classList.toggle("play-demo", !!demo);
          const target =
            item?.offsetWidth < 330 && item.offsetHeight < 95 ? item : null;
          if (!el.classList.contains("seen")) {
            gsap.set(el, { x: e.clientX, y: e.clientY });
            el.classList.add("seen");
          }
          if (current !== target) {
            current = target;
            el.classList.toggle("snap", !!target);
            el.style.width = target ? target.offsetWidth + 14 + "px" : "";
            el.style.height = target ? target.offsetHeight + 12 + "px" : "";
          }
          const box = target?.getBoundingClientRect();
          x(box ? box.left + box.width / 2 : e.clientX);
          y(box ? box.top + box.height / 2 : e.clientY);
        }
        function hide() {
          resetSurface();
          el.classList.remove("seen");
        }
        function tap() {
          gsap.fromTo(
            el,
            { scale: 0.68 },
            { scale: 1, duration: 0.4, ease: "back.out(2)", overwrite: "auto" },
          );
        }
        window.addEventListener("pointermove", follow);
        window.addEventListener("pointerdown", tap);
        window.addEventListener("scroll", hide);
        document.documentElement.addEventListener("pointerleave", hide);
        return () => {
          hide();
          window.removeEventListener("pointermove", follow);
          window.removeEventListener("pointerdown", tap);
          window.removeEventListener("scroll", hide);
          document.documentElement.removeEventListener("pointerleave", hide);
        };
      },
    );
    return () => media.revert();
  });
  return <div ref={ref} className="focus-ring" aria-hidden="true" />;
}
