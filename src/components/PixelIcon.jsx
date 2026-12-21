/* Icons drawn on a 9-wide grid, so they match the character art. */
const ICONS = {
  home: "....#....|...###...|..#####..|.#######.|#########|.##...##.|.##.#.##.|.##.#.##.",
  about: "...###...|..#####..|..#####..|...###...|.........|.#######.|#########|#########",
  education: "....#....|..#####..|#########|..#####.#|..#####.#|..#####.#|....#...#|........#",
  skills: "..#####..|..#####..|..#####..|.........|####.####|####.####|####.####|.........",
  projects: "####.....|#########|#.......#|#.......#|#.......#|#.......#|#########|.........",
  contact: "#########|##.....##|#.#...#.#|#..#.#..#|#...#...#|#.......#|#########|.........",
};

const path = (art) =>
  art
    .split("|")
    .flatMap((row, y) => [...row].map((dot, x) => (dot === "#" ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");

export default function PixelIcon({ name, className = "" }) {
  return (
    <svg
      viewBox="0 0 9 8"
      className={className}
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={path(ICONS[name])} />
    </svg>
  );
}
