"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Positions measured on the artwork, as percentages of the body picture.
const ART = {
  rear: { cx: 21.81, r: 13.09 },
  front: { cx: 86.13, r: 12.96 },
  exhaust: { x: 5.47, y: 85.92 },
  ground: 99.8,
};
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function Wheel({ side }) {
  return (
    <span className={"wheel wheel-" + side}>
      <Image
        src={`/ride/bike-${side}.webp`}
        width={256}
        height={256}
        alt=""
        unoptimized
        draggable={false}
      />
      <Image
        className="spin"
        src={`/ride/bike-${side}-blur.webp`}
        width={256}
        height={256}
        alt=""
        unoptimized
        draggable={false}
      />
    </span>
  );
}

function puffSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(232,226,214,0.9)");
  grad.addColorStop(0.45, "rgba(214,207,195,0.42)");
  grad.addColorStop(1, "rgba(200,194,182,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

export default function Ride() {
  const root = useRef(null);
  const bikeRef = useRef(null);
  const still = useReducedMotion();

  useEffect(() => {
    const track = root.current;
    const bike = bikeRef.current;
    const footer = track.closest("footer");
    if (still) return;

    const frame = bike.querySelector(".bike-frame");
    const body = bike.querySelector(".bike-body");
    const shadow = bike.querySelector(".bike-shadow");
    const beam = bike.querySelector(".bike-beam");
    const wheels = ["rear", "front"].map((side) => {
      const el = bike.querySelector(".wheel-" + side);
      return { el, spin: el.querySelector(".spin"), r: ART[side].r, a: 0 };
    });
    const canvas = track.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const sprite = puffSprite();

    bike.classList.add("live");

    let W = 0, H = 0, bw = 0, bh = 0, dpr = 1;
    function measure() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = track.clientWidth;
      H = track.clientHeight;
      bw = bike.offsetWidth;
      bh = bike.offsetHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    measure();

    // Motion state
    const s = {
      x: -bw * 1.4,
      v: 0,
      acc: 0,
      phase: "wait",
      wait: 0.5,
      boost: 0,
      scroll: 0,
      lastY: scrollY,
      sus: 0, // body bounce on the springs (px)
      susV: 0,
      pitch: 0, // nose up/down from throttle and brakes (deg)
      lift: 0, // wheelie angle (deg)
      liftV: 0,
      hold: 0,
      bumpIn: 40,
      smokeIn: 0,
      dustIn: 0,
      glow: 0,
    };
    const parts = [];

    function rev() {
      s.boost = Math.min(s.boost + bw * 1.9, bw * 2.6);
      s.hold = 0.55;
      s.liftV += 26;
      s.glow = 1;
      if (s.phase === "wait") {
        s.phase = "ride";
        s.v = bw * 0.9;
      }
      for (let i = 0; i < 5; i++) puff(1.15);
    }

    function exhaustPoint() {
      // Rotate the exhaust tip around the rear tyre's contact patch.
      const ox = s.x + (ART.rear.cx / 100) * bw;
      const oy = H;
      const px = ((ART.exhaust.x - ART.rear.cx) / 100) * bw;
      const py = -((ART.ground - ART.exhaust.y) / 100) * bh + s.sus;
      const t = (-(s.lift + s.pitch) * Math.PI) / 180;
      return [ox + px * Math.cos(t) - py * Math.sin(t), oy + px * Math.sin(t) + py * Math.cos(t)];
    }
    function puff(power = 1) {
      const [x, y] = exhaustPoint();
      parts.push({
        k: 0,
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 3,
        vx: -14 - Math.random() * 34 * power - s.v * 0.06,
        vy: -14 - Math.random() * 26 * power,
        r: bw * (0.012 + Math.random() * 0.012),
        grow: bw * (0.12 + Math.random() * 0.12) * power,
        life: 0,
        max: 1.1 + Math.random() * 1.2,
        a: 0.05 + 0.06 * Math.random(),
      });
    }
    function dust(n, kick = 1) {
      const x = s.x + (ART.rear.cx / 100) * bw - (ART.rear.r / 100) * bw * 0.15;
      for (let i = 0; i < n; i++)
        parts.push({
          k: 1,
          x: x + (Math.random() - 0.5) * 6,
          y: H - 1,
          vx: -(20 + Math.random() * 60) * kick - s.v * 0.12,
          vy: -(25 + Math.random() * 85) * kick,
          r: 0.6 + Math.random() * 1.5,
          life: 0,
          max: 0.35 + Math.random() * 0.5,
          a: 0.55,
        });
    }
    function streak() {
      parts.push({
        k: 2,
        x: s.x + Math.random() * bw * 0.4,
        y: H - bh * (0.15 + Math.random() * 0.7),
        len: bw * (0.4 + Math.random() * 0.7) * (s.v / (bw * 3)),
        life: 0,
        max: 0.28 + Math.random() * 0.2,
        a: 0.22,
      });
    }

    let raf = 0, last = 0, running = false;
    function step(now) {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - (last || now)) / 1000) || 1 / 60;
      last = now;

      // Scrolling the page opens the throttle a little.
      const sy = scrollY;
      const sv = Math.abs(sy - s.lastY) / dt;
      s.lastY = sy;
      s.scroll += (Math.min(sv * 0.4, bw * 2) - s.scroll) * Math.min(1, dt * 2.5);
      s.boost *= Math.exp(-dt * 1.25);

      const cruise = clamp(bw * 0.72, 90, 210);
      const target = s.phase === "ride" ? cruise + s.scroll + s.boost : 0;
      const prevV = s.v;
      s.v += clamp((target - s.v) * 2.4, -bw * 2.2, bw * 3.4) * dt;
      s.acc += ((s.v - prevV) / dt - s.acc) * Math.min(1, dt * 8);
      const dx = s.v * dt;
      s.x += dx;

      if (s.phase === "ride" && s.x > W + bw * 0.6) {
        s.phase = "wait";
        s.wait = 1.4;
        s.x = -bw * 1.5;
        s.v = 0;
      } else if (s.phase === "wait" && (s.wait -= dt) <= 0) {
        s.phase = "ride";
        s.v = cruise * 0.85;
      }

      // Springs: road bumps, throttle squat and the wheelie.
      s.bumpIn -= dx;
      if (s.bumpIn <= 0) {
        s.bumpIn = 30 + Math.random() * 120;
        s.susV += (Math.random() - 0.3) * Math.min(s.v, bw * 2) * 0.05;
      }
      s.susV += (-320 * s.sus - 17 * s.susV) * dt;
      s.sus += s.susV * dt;
      s.sus = clamp(s.sus, -bh * 0.03, bh * 0.03);
      const pitchTo = clamp(-s.acc / bw, -2.2, 2.2);
      s.pitch += (pitchTo - s.pitch) * Math.min(1, dt * 6);

      s.hold -= dt;
      const liftTo = s.hold > 0 ? 10 : 0;
      s.liftV += (70 * (liftTo - s.lift) - 9 * s.liftV) * dt;
      s.lift += s.liftV * dt;
      if (s.lift < 0) {
        if (s.liftV < -12) {
          s.susV += s.liftV * 0.9;
          dust(10, 0.8);
        }
        s.lift = 0;
        s.liftV = Math.max(0, -s.liftV * 0.18);
      }

      // Wheels roll exactly as far as the bike moves: angle = distance / radius.
      for (const w of wheels) {
        const r = (w.r / 100) * bw;
        w.a = (w.a + (dx / r) * (180 / Math.PI)) % 360;
        const degPerFrame = ((s.v / r) * 180) / Math.PI / 60;
        w.el.style.transform = `rotate(${w.a.toFixed(2)}deg)`;
        w.spin.style.opacity = smooth(2.6, 7, degPerFrame).toFixed(3);
      }

      const hum = Math.sin(now * 0.16) * 0.22 + Math.sin(now * 0.071) * 0.14;
      bike.style.transform = `translate3d(${s.x.toFixed(2)}px,0,0)`;
      frame.style.transform = `rotate(${(-(s.lift + s.pitch)).toFixed(3)}deg)`;
      body.style.transform = `translate3d(0,${(s.sus + hum).toFixed(2)}px,0) rotate(${(s.sus * 0.06).toFixed(3)}deg)`;
      const air = s.lift / 10;
      shadow.style.transform = `scaleX(${(1 - air * 0.16).toFixed(3)})`;
      shadow.style.opacity = (0.85 - air * 0.3).toFixed(3);
      s.glow *= Math.exp(-dt * 2.2);
      beam.style.opacity = (0.5 + s.glow * 0.4 + Math.sin(now * 0.05) * 0.025).toFixed(3);

      // Particles
      if (s.phase === "ride") {
        const throttle = clamp(s.acc / (bw * 2), 0, 1);
        s.smokeIn -= dt * (5 + throttle * 30 + (s.v / bw) * 2);
        if (s.smokeIn <= 0) {
          s.smokeIn = 1;
          puff(0.7 + throttle);
        }
        if (s.lift < 0.5) {
          s.dustIn -= dt * Math.max(0, s.v / bw - 0.4) * 9;
          if (s.dustIn <= 0) {
            s.dustIn = 1;
            dust(1 + Math.round(throttle * 3));
          }
        }
        if (s.v > bw * 2.2 && Math.random() < dt * 22) streak();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt;
        const t = p.life / p.max;
        if (t >= 1) {
          parts.splice(i, 1);
          continue;
        }
        if (p.k === 0) {
          p.vx *= Math.exp(-dt * 1.8);
          p.vy = p.vy * Math.exp(-dt * 1.2) - 6 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const r = p.r + p.grow * (1 - Math.pow(1 - t, 2.2));
          ctx.globalAlpha = p.a * (1 - t) * smooth(0, 0.12, t);
          ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2);
        } else if (p.k === 1) {
          p.vy += 320 * dt;
          p.x += p.vx * dt;
          p.y = Math.min(H - 0.5, p.y + p.vy * dt);
          ctx.globalAlpha = p.a * (1 - t);
          ctx.fillStyle = "#d9c7a6";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, TAU);
          ctx.fill();
        } else {
          p.x -= s.v * dt * 0.25;
          ctx.globalAlpha = p.a * Math.sin(t * Math.PI);
          ctx.fillStyle = "#fff";
          ctx.fillRect(p.x - p.len, p.y, p.len, 1);
        }
      }
      ctx.globalAlpha = 1;
    }

    function start() {
      if (running) return;
      running = true;
      last = 0;
      s.lastY = scrollY;
      raf = requestAnimationFrame(step);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!document.hidden) start();
        } else stop();
      },
      { rootMargin: "80px 0px" },
    );
    seen.observe(track);
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    // Pause in background tabs; resume only if the road is on screen.
    const onVisible = () => {
      const box = track.getBoundingClientRect();
      const onScreen = box.bottom > -80 && box.top < innerHeight + 80;
      if (!document.hidden && onScreen) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVisible);
    bike.addEventListener("click", rev);
    const top = footer?.querySelector('a[href$="#home"]');
    top?.addEventListener("click", rev);

    return () => {
      stop();
      seen.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
      bike.removeEventListener("click", rev);
      top?.removeEventListener("click", rev);
      bike.classList.remove("live");
      for (const el of [bike, frame, body, shadow, beam, ...wheels.flatMap(w => [w.el, w.spin])]) {
        el.removeAttribute("style");
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [still]);

  return (
    <div className="ride" ref={root}>
      <canvas aria-hidden="true" />
      <button
        ref={bikeRef}
        type="button"
        className="bike"
        disabled={still}
        aria-label={still ? "Ashwin on his Royal Enfield Classic 350" : "Rev the Royal Enfield Classic 350"}
      >
        <span className="bike-shadow" aria-hidden="true" />
        <span className="bike-pool" aria-hidden="true" />
        <span className="bike-frame" aria-hidden="true">
          <span className="bike-beam" />
          <Wheel side="rear" />
          <Wheel side="front" />
          <span className="bike-body">
            <Image
              src="/ride/classic-350.webp"
              width={1536}
              height={1094}
              alt=""
              unoptimized
              draggable={false}
            />
          </span>
        </span>
        <span className="bike-tip">Tap to rev</span>
      </button>
    </div>
  );
}
