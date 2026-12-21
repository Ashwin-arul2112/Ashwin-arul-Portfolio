import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Animations only run inside this media query, through gsap.matchMedia(). */
export const MOTION = "(prefers-reduced-motion: no-preference)";

export { gsap, useGSAP };
