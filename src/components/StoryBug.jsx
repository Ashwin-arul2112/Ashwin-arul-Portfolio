import { gsap } from "@/lib/gsap";

// Keep the action in illustration coordinates so it scales with the artwork.
export default function StoryBug({ chapter }) {
  const school = chapter === "school";
  return (
    <svg className="bug-scene" viewBox="0 0 600 450" aria-hidden="true"
      stroke="#182638" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <g transform={school ? "translate(175 409)" : "translate(506 409)"}>
        <ellipse className="bug-shadow" rx="21" ry="3.5" fill="#142635" stroke="none" opacity=".3" />
        <g className="bug-body">
          <g transform={school ? undefined : "scale(-1 1)"}>
            <path fill="none" d="M-14-10l-6 8m14-8-2 9m12-9 5 9m6-24q-1-10-8-10m14 10q3-9 8-8" />
            <path fill="#ed5136" d="M-23-10Q-19-33-2-30 14-29 15-9Q-2-3-23-10Z" />
            <path fill="#192638" d="M5-8Q2-28 16-26 28-24 24-9 16-4 5-8Z" />
            <g stroke="none" fill="#182638">
              <circle cx="-12" cy="-15" r="3" /><circle cx="-2" cy="-23" r="3.4" />
              <circle cx="0" cy="-13" r="2.2" />
            </g>
            <path d="M-15-22l4-3" stroke="#ffdbab" />
            <g className="bug-eyes" fill="#fff4da" strokeWidth="1.5">
              <ellipse cx="13" cy="-19" rx="5" ry="7" />
              <ellipse cx="22" cy="-19" rx="5" ry="7" />
              <path d="M15-20v3m9-3v3" />
            </g>
          </g>
          {chapter === "college" && (
            <g className="bug-cap" fill="#20354a">
              <path d="M-25-35v9l22 1v-10Z" />
              <path d="M-36-37l23-8 23 8-23 7Z" />
              <path d="M-12-37 7-34v10" fill="none" stroke="#ffbf52" />
            </g>
          )}
        </g>
        {chapter !== "college" && (
          <g className="bug-pointer" fill="#fff5d9">
            <path d="M0 0 4 32l8-8 8 14 7-4-8-14 12-1Z" />
          </g>
        )}
        <path className="bug-surprise" d="M-20-59l-9-11m27 7 2-16m15 22 11-12"
          stroke="#fff6d8" strokeWidth="5" />
      </g>
    </svg>
  );
}

export function animateBug(frame, trigger, chapter) {
  const find = (name) => frame.querySelector(".bug-" + name);
  const body = find("body");
  const school = chapter === "school";
  const college = chapter === "college";
  const start = school ? -215 : 135;
  const timeline = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: {
      trigger, start: "top 58%", toggleActions: "play complete none reset",
    },
  });
  // Leave the camera cut free to finish before the punchline.
  timeline.from([body, find("shadow")], {
    x: start, duration: .72, ease: "power2.inOut",
  }, .68);
  if (college) {
    timeline.to(find("cap"), {
      y: -88, rotation: 360, svgOrigin: "-13 -36", duration: .5, ease: "power2.out",
    }, 1.58).to(find("cap"), { y: 0, duration: .6, ease: "bounce.out" }, 2.08);
  } else {
    const cursor = find("pointer");
    timeline.fromTo(cursor, { x: 68, y: -128, opacity: 0 },
      { x: 29, y: -55, opacity: 1, duration: .35 }, 1.12)
      .to(cursor, { x: 0, y: -19, duration: .19, ease: "power2.in" }, 1.59)
      .to(cursor, { x: school ? -10 : 115, y: school ? -12 : -95,
        rotation: school ? -10 : 240, duration: .48 }, 1.79)
      .to(cursor, { opacity: 0, duration: .2 }, 2.08);
  }
  const jump = school ? 83 : 0;
  timeline.to(body, { y: -43, duration: .21 }, 1.51)
    .to(body, { y: 0, duration: .38, ease: "bounce.out" }, 1.72)
    .to([body, find("shadow"), find("surprise")], { x: jump, duration: .36 }, 1.51)
    .fromTo(find("surprise"), { opacity: 0 }, { opacity: 1, duration: .08 }, 2.05)
    .to(find("surprise"), { y: -10, opacity: 0, duration: .35 }, 2.23)
    .to(find("eyes"), { scaleY: .08, transformOrigin: "center", duration: .09,
      repeat: 1, yoyo: true }, 2.78);
}
