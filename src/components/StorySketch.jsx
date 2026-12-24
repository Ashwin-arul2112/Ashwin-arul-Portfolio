import { useState } from "react";

const labels = {
  school: "Run my first program",
  diploma: "Run the Python script",
  college: "Launch the app",
};

function Computer({ active }) {
  return (
    <>
      <path d="M85 75c41 2 17-49 41-38s-15 27-12 49" />
      <rect x="105" y="82" width="19" height="26" rx="9" fill="#f7d697" />
      <path d="M106 93h17m-9-10v9" />
      <path d="M20 20Q19 13 27 13h54l15 9v51l-13 6H20Z" fill="#d29d69" />
      <rect x="14" y="13" width="70" height="66" rx="8" fill="#ffe5b9" />
      <rect x="21" y="21" width="56" height="43" rx="6" fill="#213747" />
      {active ? (
        <path fill="#ff785a" stroke="#fff1d2" d="M49 55 32 39v-8h11l6 6 6-6h11v8Z" />
      ) : (
        <path stroke="#90e2c6" strokeWidth="4" d="m32 34 10 9-10 8m19 0h12" />
      )}
      <path d="M23 71h12m34 0h6" stroke="#c73924" />
      <path d="M15 85h68l10 19v5H5v-5Z" fill="#fff2d7" />
      <path d="M6 103h86M20 92h58m-61 6h9m6 0h33m7 0h9" />
    </>
  );
}

function Script({ active }) {
  return (
    <>
      <path d="M23 24h66v81H23Z" fill="#89b8c5" transform="rotate(-14 56 64)" />
      <path d="M24 10h47l21 22v64H24Z" fill="#fff2d6" />
      <path d="M71 10v22h21" fill="#ff8965" />
      <path stroke="#36718c" strokeWidth="5" d="M36 30h20M36 43h8m8 0h22M46 55h19m-19 12h10" />
      <path stroke="#c83a25" d="M36 80h23" />
      <g className="sketch-spin">
        <path fill="#ffba64" d="M89 52h13l2 9 7 3 8-5 9 10-5 8 2 7 9 2v12l-10 2-3 6 4 8-10 8-8-5-7 2-2 9H85l-1-10-7-3-8 4-8-10 5-8-2-7-9-2V79l10-1 3-7-4-8 10-8 8 5 6-1Z" />
      </g>
      <circle cx="94" cy="90" r="22" fill={active ? "#99dbc0" : "#243c50"} />
      {active ? <path d="m83 90 8 8 14-17" /> : <path d="m89 81 14 9-14 9Z" fill="#fff2d6" />}
    </>
  );
}

function Launch({ active }) {
  return (
    <>
      <rect x="9" y="30" width="96" height="74" rx="9" fill="#9cc7cc" />
      <rect x="5" y="25" width="96" height="74" rx="9" fill="#fff0ce" />
      <path d="M6 44h94M17 35h1m9 0h1m9 0h1" />
      <path stroke="#c73924" strokeWidth="4" d="m26 60-11 10 11 9m12-22-6 26m13-23 10 10-10 9" />
      <g className="sketch-rocket">
        <g className="sketch-flame">
          <path fill="#ffb947" d="M81 67Q66 67 63 93q25-6 28-18" />
        </g>
        <path fill="#ef6948" d="M92 44Q71 40 65 63l18-2m28 3q5 19-19 27l3-19" />
        <path fill="#fff8e6" d="M77 61Q88 20 133 16q-2 46-39 61Z" />
        <path fill="#f36245" d="M108 23q12-6 25-7l-5 24Z" />
        <circle cx="104" cy="46" r="8" fill={active ? "#99dbc0" : "#89b8d5"} />
      </g>
    </>
  );
}

export default function StorySketch({ chapter }) {
  const [active, setActive] = useState(false);
  const Art = chapter === "school" ? Computer : chapter === "diploma" ? Script : Launch;
  function play(event) {
    setActive(value => !value);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = event.currentTarget.querySelector("svg");
    const rocket = svg.querySelector(".sketch-rocket");
    const gear = svg.querySelector(".sketch-spin");
    const frames = rocket
      ? ["none", "translate(-5px,5px)", "translate(22px,-22px)", "none"]
      : gear ? ["rotate(0deg)", "rotate(360deg)"]
        : ["none", "translateY(-9px) rotate(-9deg)", "none"];
    (rocket || gear || svg).animate({ transform: frames }, {
      duration: 660, easing: "ease-in-out", composite: "add",
    });
  }
  return (
    <button className="story-sketch" type="button" onClick={play}
      aria-label={labels[chapter]} title={labels[chapter]} aria-pressed={active}>
      <svg viewBox="0 0 142 130" aria-hidden="true" fill="none" stroke="currentColor"
        strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <Art active={active} />
      </svg>
    </button>
  );
}
