import { memo, useMemo } from "react";

// Sampled by hand along the skyline, in the illustration's 940 × 428 coordinate system.
const ridge = [
  [0, 341],
  [90, 311],
  [190, 318],
  [296, 286],
  [421, 279],
  [473, 262],
  [514, 240],
  [550, 245],
  [579, 220],
  [599, 202],
  [619, 192],
  [636, 196],
  [655, 177],
  [673, 180],
  [705, 140],
  [728, 136],
  [754, 116],
  [788, 90],
  [815, 108],
  [842, 116],
  [882, 132],
  [912, 142],
  [940, 151],
];

function elevation(x) {
  const i = ridge.findIndex(([px]) => px >= x);
  if (i <= 0) return i === 0 ? ridge[0][1] : ridge.at(-1)[1];
  const [a, y] = ridge[i - 1],
    [b, z] = ridge[i];
  return y + ((z - y) * (x - a)) / (b - a);
}
function mesh(columns) {
  const rows = Math.floor(columns / 2.5);
  const paths = [],
    points = [];
  let previous = [];
  for (let r = 0; r <= rows; r++) {
    const row = [];
    const t = r / rows;
    for (let c = 0; c <= columns; c++) {
      const x = (940 * c) / columns;
      const ripple =
        Math.sin(t * Math.PI) *
        (Math.sin(x * 0.035 + t * 7) * 9 + Math.sin(x * 0.065 - t * 5) * 4);
      const y = elevation(x) * (1 - t) + 430 * t + ripple;
      const point = [Math.round(x + Math.sin(t * 5) * 10), Math.round(y)];
      row.push(point);
      if (r > 0) paths.push("M" + previous[c] + "L" + point);
      if (r > 0 && c > 0) paths.push("M" + previous[c - 1] + "L" + point);
      if (c % 5 === 0 && r % 3 === 0) points.push(point);
    }
    paths.push("M" + row.join("L"));
    previous = row;
  }
  return { lines: paths.join(""), points, rows };
}
export default memo(function Terrain({ columns }) {
  const { lines, points, rows } = useMemo(() => mesh(columns), [columns]);
  return (
    <svg
      viewBox="0 0 940 428"
      className="terrain"
      aria-hidden="true"
      data-triangles={2 * columns * rows}
    >
      <g
        className="construction"
        stroke="currentColor"
        fill="none"
        strokeWidth=".7"
      >
        <circle cx="683" cy="143" r="73" stroke="#ff644d" />
        <path
          d="M580 143H787M683 44V232M788 62V123M759 90H817"
          strokeDasharray="4 4"
        />
      </g>
      <path
        className="grid-path"
        fill="none"
        stroke="currentColor"
        strokeWidth=".55"
        d={lines}
      />
      {points.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 4 ? 1.65 : 2.55}
          fill={i % 4 ? "currentColor" : "#ff6044"}
        />
      ))}
      <path
        className="ridgeline"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        d={"M" + ridge.join("L")}
        pathLength="1"
      />
    </svg>
  );
});
