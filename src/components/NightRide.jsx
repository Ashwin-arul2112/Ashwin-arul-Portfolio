"use client";

import { useEffect, useRef, useState } from "react";
import { Gamepad2, Pause, Play, X } from "lucide-react";
import Motorcycle from "./Motorcycle";

const bestKey = "night-ride-best";
const flight = 0.86;
const newRun = () => ({ x: 106, distance: 0, airtime: 0, cleared: false, points: 0, obstacle: "cone" });
const course = ["cone", "rock", "seesaw", "rock", "cone", "seesaw"];
// The road drawing and both tyre contact points share the same height function.
const ground = x => 43 + 4 * Math.sin(x * Math.PI / 60);
const skyline = "M" + Array.from({ length: 222 }, (_, x) => x + " " + ground(x).toFixed(3)).join(" L");

function Terrain() {
  return (
    <svg className="terrain" viewBox="0 0 100 54" aria-hidden="true">
      <g className="asphalt">
        <path d={skyline + " V55 H0Z"} fill="#233544" />
        <path d={skyline} fill="none" stroke="#e1c097" strokeWidth=".5" />
        <path d={skyline} pathLength="221" transform="translate(0 3.5)" fill="none" stroke="#fce5ad" strokeDasharray="5 7" strokeWidth=".38" />
      </g>
      <g className="hazard">
        <g className="cone" stroke="#291f24" strokeWidth=".35">
          <path fill="#ff592f" d="M-2-1-0.5-6Q0-7 .5-6L2-1Z" />
          <path fill="#fff1cb" stroke="none" d="M-.7-5H.7L1-4H-1ZM-1.3-3H1.3L1.6-2H-1.6Z" />
          <rect x="-3" y="-1" width="6" height="1" rx=".4" fill="#d43f22" />
        </g>
        <g className="rock" stroke="#1b1e2d" strokeWidth=".32" strokeLinejoin="round">
          <path fill="#b78363" d="M-4 0-3-3 0-5 2-4 4-1 3 0Z" />
          <path fill="#ffda9a" d="M-3-3 0-5 2-4 0-2Z" />
          <path fill="#775140" d="M0-2 2-4 4-1 3 0Z" />
        </g>
        <g className="seesaw" stroke="#361f1b" strokeWidth=".35">
          <path d="M-3 0 0-4 3 0Z" fill="#cd5434" />
          <g className="plank">
            <rect x="-15" y="-4.2" width="30" height="1.7" rx=".3" fill="#e2994c" />
            <path d="M-14-3.8H14" stroke="#ffe2a1" />
            <path d="M-13-3.2h6m9 .1h7m-14-.2h2" stroke="#995126" />
            <circle cy="-3.4" r=".6" fill="#fff2b9" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function drawRoad(surface, state) {
  const { distance, x, obstacle } = state;
  const y = ground(distance + x);
  const slope = Math.atan((ground(distance + x + 1) - ground(distance + x - 1)) / 2);
  // The board only tips under the wheels. A clean jump leaves it untouched.
  if (obstacle === "seesaw" && !state.airtime && x > 0) {
    state.balance = Math.max(-1, Math.min(1, (20 - x) / 9));
  }
  const board = (state.balance ?? -1) * .25;
  const heightAt = pos => {
    const base = ground(distance + pos);
    const offset = pos - x;
    if (obstacle !== "seesaw" || Math.abs(offset) >= 15) return base;
    const deck = y - 4.2 + offset * Math.tan(slope + board);
    const contact = Math.max(0, 1 - state.airtime * (flight - state.airtime) * 10);
    return base - Math.max(0, base - deck) * contact;
  };
  const rear = heightAt(13);
  const front = heightAt(27.8);
  const degrees = 180 / Math.PI;
  surface.dataset.obstacle = obstacle;
  surface.querySelector(".asphalt").setAttribute("transform", `translate(${-distance % 120} 0)`);
  surface.querySelector(".hazard").setAttribute("transform", `translate(${x} ${y}) rotate(${degrees * slope})`);
  surface.querySelector(".plank").setAttribute("transform", `rotate(${degrees * board} 0 -3.4)`);
  surface.style.setProperty("--rear", rear + "cqw");
  surface.style.setProperty("--slope", Math.atan((front - rear) / 14.8) + "rad");
}

export default function NightRide() {
  const dialog = useRef(null);
  const road = useRef(null);
  const run = useRef(null);
  const [phase, setPhase] = useState("closed");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    if (score <= best) return;
    try {
      localStorage.setItem(bestKey, String(score));
    } catch { /* Keep playing if browser storage is unavailable. */ }
  }, [score, best]);

  function restart() {
    setBest(previous => Math.max(previous, score));
    run.current = newRun();
    setScore(0);
    setPhase("playing");
    road.current.focus({ preventScroll: true });
  }

  function open() {
    try {
      setBest(Number(localStorage.getItem(bestKey)) || 0);
    } catch { /* Keep the score in memory if storage is disabled. */ }
    dialog.current.showModal();
    restart();
  }

  function action() {
    if (phase === "over") return restart();
    if (phase === "paused") return setPhase("playing");
    if (phase === "playing" && run.current.airtime === 0) run.current.airtime = flight;
  }

  useEffect(() => {
    if (phase !== "playing") return;
    const surface = road.current;
    const state = run.current;
    let raf, last;
    function advance(now) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      // Distances are percentages of the road width, independent of screen size.
      const dx = dt * Math.min(91, 49 + state.points * 3);
      state.distance += dx;
      state.x -= dx;
      state.airtime = Math.max(0, state.airtime - dt);
      const t = state.airtime / flight;
      const height = 4 * t * (1 - t) * 16;
      const pitch = Math.sin(t * 2 * Math.PI) * 12;
      drawRoad(surface, state);
      surface.style.setProperty("--jump", -height + "cqw");
      surface.style.setProperty("--tilt", pitch + "deg");
      surface.style.setProperty("--spin", state.distance / (23 * .13) + "rad");

      // The visible tyres cover 10–30% of the road. Give the cone a little leeway.
      if (state.obstacle !== "seesaw" && state.x < 32 && state.x > 8 && height < (state.obstacle === "rock" ? 4 : 5)) {
        setPhase("over");
        return;
      }
      if (!state.cleared && state.x <= 8) {
        state.cleared = true;
        setScore(++state.points);
      }
      if (state.x < -16) {
        state.obstacle = course[state.points % course.length];
        state.balance = -1;
        state.x = 116 + Math.random() * 12;
        state.cleared = false;
      }
      raf = requestAnimationFrame(advance);
    }
    const pause = () => setPhase("paused");
    raf = requestAnimationFrame(advance);
    window.addEventListener("blur", pause);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("blur", pause);
    };
  }, [phase]);

  const playing = phase === "playing";
  return (
    <>
      <button className="start-ride" onClick={open} aria-haspopup="dialog">
        <Gamepad2 size={21} /> Start game
      </button>
      <dialog ref={dialog} className="night-ride" aria-labelledby="ride-title"
        data-lenis-prevent="" onClose={() => setPhase("closed")}
        onKeyDown={(event) => {
          if (event.code === "ArrowUp" || (event.code === "Space" && event.target === road.current)) {
            event.preventDefault();
            if (!event.repeat) action();
          }
        }}>
        <div className="race-bar">
          <h3 id="ride-title">Night ride</h3>
          {phase !== "over" && (
            <button aria-label={playing ? "Pause" : "Resume"} onClick={() => {
              setPhase(playing ? "paused" : "playing");
              road.current.focus({ preventScroll: true });
            }}>
              {playing ? <Pause /> : <Play />}
            </button>
          )}
          <button aria-label="Close game" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <button className="race-track" ref={road} onClick={action}
          aria-label={playing ? "Jump" : phase === "over" ? "Play again" : "Resume ride"}>
          <Terrain />
          <span className="bike"><Motorcycle /></span>
          <span className="race-score">Score {score} · Best {Math.max(best, score)}</span>
          {!playing && <span className="race-result">
            <strong>{phase === "over" ? "End of the ride!" : "Paused"}</strong>
            {phase === "over" ? "Play again" : "Resume ride"}
          </span>}
        </button>
        <p role="status">{phase === "over" ? `Score ${score} · Best ${best}` : "Tap or press Space to jump rocks and cones. Ride over the seesaw!"}</p>
      </dialog>
    </>
  );
}
