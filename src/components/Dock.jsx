"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ROOMS, STOPS } from "@/lib/journey";
import { useStep } from "@/lib/step";
import { useExperience } from "@/components/Experience";
import PixelIcon from "@/components/PixelIcon";

const WHEEL_REST = 650; // ms before the wheel can turn another page
const SWIPE = 70;

/* Anything that uses these gestures itself keeps them. */
const keepsKeys = (el) => el.closest?.("input, textarea, dialog");
const keepsSwipe = (el) => el.closest?.("input, dialog, [data-gestures]");
const keepsWheel = (el) => {
  const box = el.closest?.("[data-scrolls]");
  return el.closest?.("dialog") || (box && box.scrollHeight > box.clientHeight + 1);
};

/**
 * Always on screen: where you are, and Back / Next through the whole site.
 * Arrow keys, the mouse wheel and sideways swipes do the same as the buttons.
 */
export default function Dock() {
  const pathname = usePathname();
  const { travel } = useExperience();
  const wheel = useRef({ seen: 0, stepped: 0 }); // outlives the effect, which runs every step
  const room = ROOMS.find(({ path }) => path === pathname);
  const step = useStep(room?.steps ?? 1);
  const at = STOPS.findIndex((stop) => stop.room === room && stop.step === step);
  const back = STOPS[at - 1];
  const next = STOPS[at + 1] ?? STOPS[0];
  const isLast = at === STOPS.length - 1;
  const changesRoom = next.room !== room;

  useEffect(() => {
    const locked = () => document.documentElement.matches(".is-loading, .is-locked");
    const go = (direction) => {
      if (locked()) return;
      const stop = direction > 0 ? !isLast && next : back;
      if (stop) travel(stop.href);
    };

    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || keepsKeys(event.target)) return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };

    // One turn of the wheel, or one trackpad swipe with its long tail, is one step.
    const onWheel = (event) => {
      const now = performance.now();
      const quiet = now - wheel.current.seen > 110;
      wheel.current.seen = now;
      if (event.ctrlKey || Math.abs(event.deltaY) < 8 || keepsWheel(event.target)) return;
      // A room taller than the screen scrolls first, then turns at its end.
      const page = document.documentElement;
      const left =
        event.deltaY > 0
          ? page.scrollHeight - page.clientHeight - window.scrollY
          : window.scrollY;
      if (left > 4) return;
      if (!quiet || now - wheel.current.stepped < WHEEL_REST) return;
      wheel.current.stepped = now;
      go(Math.sign(event.deltaY));
    };

    let from = null;
    const onTouchStart = (event) => {
      const [touch] = event.touches;
      from =
        event.touches.length === 1 && !keepsSwipe(event.target)
          ? { x: touch.clientX, y: touch.clientY }
          : null;
    };
    const onTouchEnd = (event) => {
      if (!from) return;
      const [touch] = event.changedTouches;
      const x = touch.clientX - from.x;
      const y = touch.clientY - from.y;
      from = null;
      if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y) * 2) go(x < 0 ? 1 : -1);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [back, next, isLast, travel]);

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-accent/50 bg-screen pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div
        className="h-1 origin-left bg-accent transition-transform duration-500 [transition-timing-function:steps(12)]"
        style={{ transform: `scaleX(${(at + 1) / STOPS.length})` }}
        aria-hidden="true"
      />
      <div className="dock-controls gutter grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-2 lg:flex lg:h-20 lg:justify-between lg:gap-3">
        <div className="lg:w-56">
          {back ? (
            <Link href={back.href} data-back className="btn btn-small">
              Back
            </Link>
          ) : (
            <span className="btn btn-small invisible" aria-hidden="true">
              Back
            </span>
          )}
        </div>

        <p className="text-center text-sm leading-tight lg:hidden">
          <span className="font-bold">{room?.name}</span>
          <span className="block whitespace-nowrap text-dim">
            {at + 1} of {STOPS.length}
          </span>
        </p>
        <ul className="hidden h-full lg:flex">
          {ROOMS.map(({ id, path, name }) => (
            <li key={id}>
              <Link
                href={path}
                aria-current={id === room?.id ? "page" : undefined}
                className={`flex h-full min-w-[6.4em] flex-col items-center justify-center gap-1.5 px-2 text-base leading-none focus-visible:outline-offset-[-4px] ${
                  id === room?.id
                    ? "bg-accent font-bold text-screen"
                    : "text-dim hover:bg-accent/20 hover:text-text"
                }`}
              >
                <PixelIcon name={id} className="w-7" />
                {name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-end lg:w-56">
          <Link href={next.href} data-next className="btn btn-small btn-solid">
            {isLast ? (
              <>
                <span className="lg:hidden">Restart</span>
                <span className="max-lg:hidden">Start again</span>
              </>
            ) : (
              <>
                Next
                {changesRoom && <span className="max-lg:sr-only">: {next.room.name}</span>}
              </>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
