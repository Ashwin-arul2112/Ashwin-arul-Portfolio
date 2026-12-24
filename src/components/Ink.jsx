import { gsap } from "@/lib/gsap";

export function Lettering({ children }) {
  return children.split(" ").map((word, index) => (
    <span key={index}>{index > 0 && " "}<span className="ink-word">{word}</span></span>
  ));
}

export function Branch({ layer }) {
  return (
    <svg className="git-sketch" viewBox="0 0 184 66" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
      <path pathLength="1" d="M14 45Q66 40 158 44M38 43C64 43 53 13 85 14S113 43 138 43" />
      <path stroke="var(--red)" d="M163 24l3-10m6 15 9-6m-8 15 8 1" />
      {[[14,45],[85,14],[95,43],[152,44]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="8" data-active={i === layer} />
      ))}
    </svg>
  );
}

export function CodePatch() {
  return (
    <svg className="code-patch" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="57" fill="#182c3c" stroke="#fff4da" strokeWidth="4" />
      <circle cx="60" cy="60" r="51" fill="none" stroke="#f7d4a5" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="60" cy="60" r="45" fill="#ffdfab" />
      <circle cx="76" cy="40" r="16" fill="#df472a" />
      <path fill="#698a8b" d="M16 60l21-19 15 14 22-8 10-7 20 19v6H16Z" />
      <path fill="#182c3c" d="M14 64l37-35 25 28 12-9 18 17a46 46 0 0 1-92-1Z" />
      <path fill="#fff4da" d="M34 49l17-20 15 18-11-5-2 7-6-6Z" />
      <path stroke="#fff4da" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"
        fill="none" d="M45 65l-12 10 12 9m30-19 12 10-12 9" />
      <path stroke="#ff7955" strokeWidth="5" strokeLinecap="round" d="M65 61 55 89" />
    </svg>
  );
}

// Coordinates and angles are local to the SVG so the trail scales with the type.
export function Flight() {
  return (
    <svg className="flight" viewBox="0 0 240 140" aria-hidden="true">
      <path className="route" d="M6 127 C56 125 127 50 87 44 C52 39 57 134 206 26" />
      <g className="plane" transform="translate(206 26) rotate(-36)">
        <path fill="#f9d799" d="M-24 -19 33 0 -22 20 -13 3Z" />
        <path fill="#ce3924" d="M-24 -19 33 0 -13 3Z" />
        <path fill="#e95334" d="M-22 20 33 0 -8 -1Z" />
        <path fill="#862618" d="M-13 3 -8 -1 33 0 -10 6Z" />
      </g>
    </svg>
  );
}

export function launch(timeline, el) {
  const route = el.querySelector(".route");
  const plane = el.querySelector(".plane");
  const length = route.getTotalLength();
  const state = { distance: 0 };
  const fly = () => {
    const p = route.getPointAtLength(state.distance);
    const last = route.getPointAtLength(Math.max(0, state.distance - 1));
    const angle = Math.atan2(p.y - last.y, p.x - last.x) * 180 / Math.PI;
    plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
  };
  timeline
    .set(el.querySelector(".headline span:last-child"), { overflow: "visible" }, 1)
    .from(plane, { opacity: 0, duration: .18 }, 1)
    .fromTo(route, { strokeDasharray: length, strokeDashoffset: length }, {
      strokeDasharray: length, strokeDashoffset: 0, duration: 1.65, ease: "power2.inOut",
    }, 1)
    .to(state, { distance: length, duration: 1.65, ease: "power2.inOut", onUpdate: fly }, 1);
}

const strokes = {
  loop: [
    "M171 11C144 45 81 52 90 27C99 5 147 58 22 90",
    "M35 69Q27 81 19 91L45 95",
  ],
  swoop: [
    "M9 36C46 -1 132 9 116 39C104 58 79 22 120 24Q164 26 166 92",
    "M149 74L166 95Q171 80 180 71",
  ],
  turn: [
    "M149 7C179 39 67 82 76 42C82 12 127 60 20 99",
    "M33 80Q27 92 17 100L44 102",
  ],
  bend: [
    "M35 6C185 25 116 72 101 51C84 28 185 52 147 100",
    "M145 77L146 101Q154 95 168 90",
  ],
};

export function Sketch({ kind }) {
  return (
    <div className={"ink " + kind} aria-hidden="true">
      <svg viewBox="0 0 190 110">
        {strokes[kind].map(d => <path key={d} d={d} pathLength="1" />)}
      </svg>
    </div>
  );
}
