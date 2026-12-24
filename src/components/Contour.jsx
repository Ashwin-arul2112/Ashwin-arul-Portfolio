import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Three profiles share the same Bezier segments, so the lines can change shape in place.
const profiles = [
  [103, 106, 72, 86, 97, 0, 6, 30, 90, 52, 12, 120, 106],
  [70, 70, 4, 4, 4, 88, 88, 88, 24, 24, 24, 80, 80],
  [60, 120, 120, 60, 0, 0, 60, 120, 120, 60, 0, 0, 60],
];
function line(profile, i) {
  const points = profiles[profile].map((height, x) => [
    x * 32 - 12,
    height * (1 - i * 0.021) + i * 4,
  ]);
  return "M" + points[0] + " C" + points.slice(1).join(" ");
}
export default function Contour({ profile }) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 360 185"
      className="contour"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 21 }, (_, i) => (
        <motion.path
          key={i}
          initial={false}
          animate={{ d: line(profile, i) }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.85, delay: i * 0.016, ease: [0.22, 1, 0.36, 1] }
          }
          stroke={i === 7 ? "var(--red)" : undefined}
          strokeWidth={i === 7 ? 2 : 1}
        />
      ))}
    </svg>
  );
}
