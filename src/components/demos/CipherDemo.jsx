"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MOTION } from "@/lib/gsap";

const WIDTH = 960;
const HEIGHT = 480;

/* Turns a password into a repeatable stream of numbers (FNV-1a + mulberry32).
   Good enough to show the idea; not meant to protect real files. */
function keystream(password, length) {
  let seed = 2166136261;
  for (const char of password) {
    seed = Math.imul(seed ^ char.codePointAt(0), 16777619);
  }
  const stream = new Uint32Array(length);
  for (let i = 0; i < length; i++) {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    stream[i] = (t ^ (t >>> 14)) >>> 0;
  }
  return stream;
}

/* XOR every pixel with the stream, leaving the alpha channel alone.
   Running it twice with the same password gives the picture back. */
function scramble(pixels, password) {
  const stream = keystream(password, pixels.length);
  return pixels.map((value, i) => (value ^ (stream[i] & 0x00ffffff)) >>> 0);
}

export default function CipherDemo({ image }) {
  const canvas = useRef(null);
  const original = useRef(null);
  const cipher = useRef(null);
  const sweep = useRef(null);
  const [password, setPassword] = useState("tiger");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let alive = true;
    const picture = new window.Image();
    picture.onload = () => {
      if (!alive || !canvas.current) return;
      const ctx = canvas.current.getContext("2d", { willReadFrequently: true });
      const scale = Math.max(WIDTH / picture.width, HEIGHT / picture.height);
      const w = picture.width * scale;
      const h = picture.height * scale;
      ctx.drawImage(picture, (WIDTH - w) / 2, (HEIGHT - h) / 2, w, h);
      const { data } = ctx.getImageData(0, 0, WIDTH, HEIGHT);
      original.current = new Uint32Array(data.buffer.slice(0));
      setStatus("plain");
    };
    picture.src = image;
    return () => {
      alive = false;
      sweep.current?.kill();
    };
  }, [image]);

  /* paints the new pixels from top to bottom */
  const show = (pixels) => {
    const ctx = canvas.current.getContext("2d");
    const frame = new ImageData(new Uint8ClampedArray(pixels.buffer), WIDTH, HEIGHT);
    const progress = { row: 0 };
    sweep.current?.kill();
    sweep.current = gsap.to(progress, {
      row: HEIGHT,
      duration: window.matchMedia(MOTION).matches ? 0.9 : 0,
      ease: "power2.inOut",
      onUpdate: () =>
        ctx.putImageData(frame, 0, 0, 0, 0, WIDTH, Math.ceil(progress.row)),
    });
  };

  const submit = (event) => {
    event.preventDefault();
    if (status === "loading" || !password) return;
    if (status === "plain") {
      cipher.current = scramble(original.current, password);
      show(cipher.current);
      setStatus("locked");
      return;
    }
    const result = scramble(cipher.current, password);
    show(result);
    const unlocked = result.every((value, i) => value === original.current[i]);
    setStatus(unlocked ? "plain" : "wrong");
  };

  const message = {
    loading: "Loading the image",
    plain: "Pick a password, then lock it",
    locked: "Locked. Try a wrong password first",
    wrong: "Wrong password, still noise",
  }[status];

  return (
    <div className="flex h-full flex-col">
      <canvas
        ref={canvas}
        width={WIDTH}
        height={HEIGHT}
        role="img"
        aria-label={
          status === "plain" || status === "loading"
            ? "Screenshot of the encryption app"
            : "The same image, scrambled into coloured noise"
        }
        className="min-h-0 w-full flex-1 object-cover"
      />
      <form
        onSubmit={submit}
        className="flex flex-wrap items-center justify-between gap-3 border-t border-accent/50 px-4 py-3"
      >
        <p className="font-medium" role="status">
          {message}
        </p>
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="cipher-password">
            Password
          </label>
          <input
            id="cipher-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="h-11 w-32 border border-accent bg-screen px-3"
          />
          <button type="submit" className="btn btn-small btn-solid">
            {status === "plain" || status === "loading" ? "Lock" : "Unlock"}
          </button>
        </div>
      </form>
    </div>
  );
}
