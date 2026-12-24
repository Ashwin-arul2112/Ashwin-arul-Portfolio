import { LockKeyhole, ShieldCheck, PenTool } from "lucide-react";

const palette = ["#25214b", "#aba9ff", "#fff6d8", "#ff8349"];

// Each print uses a different repeating motif behind the interactive drawing.
function Print({ type }) {
  if (type === "trace") {
    return (
      <g transform="translate(180 110)">
        <g className="petals">
          <defs>
            <g id="tamil-petal">
              <path d="M0 12 Q-40 138 0 190 Q40 138 0 12" fill="#fc713e" />
              <path d="M0 94 Q-18 138 0 170 Q18 138 0 94" fill="#ffbd57" />
              <circle cy="203" r="6" fill="#ffe7ab" />
            </g>
          </defs>
          {Array.from({ length: 24 }, (_, i) => (
            <use key={i} href="#tamil-petal" transform={`rotate(${i * 15})`} />
          ))}
        </g>
        <circle r="96" fill="#971f2d" stroke="#ffcb71" strokeWidth="3" />
        <circle r="88" fill="none" stroke="#ffb366" strokeWidth="2" strokeDasharray="2 6" />
      </g>
    );
  }
  if (type === "cipher") {
    return (
      <g className="weave" strokeWidth="19" fill="none">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} transform={`translate(${i * 44 - 230} 0)`}
            d="M0 -20V38H35V74H70V110H105V146H140V182H175V260"
            stroke={["#a29aff", "#706af4", "#f1c4ff"][i % 3]} />
        ))}
      </g>
    );
  }
  return (
    <g transform="translate(180 110) rotate(-25)">
      <g className="echo" fill="none" stroke="#a6ecb7">
        {Array.from({ length: 19 }, (_, i) => (
          <ellipse key={i} rx={70 + i * 10} ry={32 + i * 6} strokeWidth={i % 4 === 0 ? 4 : 1.5} />
        ))}
        <circle cx="-180" r="12" fill="#ffee9c" />
        <circle cx="160" cy="32" r="7" fill="#ff7948" />
      </g>
    </g>
  );
}
function Pixels() {
  return (
    <>
      <rect x="93" y="40" width="174" height="138" rx="10" fill="#20374a" />
      <circle cx="144" cy="85" r="22" fill="#ff805f" />
      <path
        d="M93 152L127 125 148 138 186 81 260 178H103Q93 178 93 168Z"
        fill="#c5dced"
      />
      <path
        d="M93 168L145 142 164 149 187 103 238 178H103Q93 178 93 168"
        fill="#698fb0"
      />
      {Array.from({ length: 88 }, (_, i) => {
        const x = i % 11,
          y = Math.floor(i / 11);
        if (x < y % 3) return null;
        return (
          <rect
            key={i}
            x={182 + x * 10}
            y={40 + y * 17.2}
            width={10.5}
            height={17.5}
            rx={1}
            fill={palette[(i * 7 + y * y + Math.floor(i / 3)) % 4]}
            className="pixel"
            style={{
              "--shift": (x - 3) * 5 + "px",
              "--delay": (i % 6) * 40 + "ms",
            }}
          />
        );
      })}
      <circle
        cx="254"
        cy="154"
        r="36"
        fill="#faf2e1"
        stroke="#142331"
        strokeWidth="5"
      />
      <LockKeyhole x={236} y={136} width={36} height={36} color="#142331" />
    </>
  );
}
function Letter() {
  return (
    <>
      <path
        d="M60 48H300M60 162H300M60 106H300M95 26V192M265 26V192"
        stroke="#ffe2b083"
        strokeDasharray="4 6"
      />
      <text
        x="180"
        y="142"
        textAnchor="middle"
        className="font-tamil"
        fontSize="112"
        fill="#f5e9d7"
      >
        அ
      </text>
      <path
        d="M92 161Q169 140 266 162"
        pathLength="1"
        className="signature"
        fill="none"
        stroke="#fb8258"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g className="pen">
        <circle cx="265" cy="162" r="24" fill="#fc7955" />
        <PenTool x={252} y={149} width={26} height={26} color="#192530" />
      </g>
    </>
  );
}
function Scan() {
  return (
    <>
      <rect
        x="59"
        y="42"
        width="242"
        height="137"
        rx="13"
        stroke="#a7c1d4"
        strokeWidth="2"
        fill="#20374a"
      />
      <path d="M59 74H301" stroke="#a7c1d4" />
      {[78, 91, 104].map((x) => (
        <circle key={x} cx={x} cy={58} r={3} fill="#ff805f" />
      ))}
      <path
        d="M83 96H168M83 112H204M83 128H146M83 144H184"
        stroke="#b1cadd"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect
        className="scanner"
        x="75"
        y="83"
        width="3"
        height="77"
        fill="#ff805f"
      />
      <circle
        cx="248"
        cy="130"
        r="46"
        fill="#ff805f"
        stroke="#132231"
        strokeWidth="6"
      />
      <ShieldCheck
        className="shield"
        x={221}
        y={103}
        width={54}
        height={54}
        color="#132231"
      />
    </>
  );
}
export default function ProjectArt({ type }) {
  const Art = { trace: Letter, cipher: Pixels, scan: Scan }[type];
  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className={"project-art print-" + type}>
      <Print type={type} />
      <g className="print-subject">
        <Art />
      </g>
    </svg>
  );
}
