import { useSyncExternalStore } from "react";

/* The current step of a room, read from the address: /about#2 is step 1. */
const STEP_EVENT = "stepchange";

const readStep = () => Math.max(0, (parseInt(window.location.hash.slice(1), 10) || 1) - 1);

function subscribe(onChange) {
  const events = ["popstate", "hashchange", STEP_EVENT];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
}

/** The step shown in a room with `count` steps, starting at 0. */
export function useStep(count) {
  const step = useSyncExternalStore(subscribe, readStep, () => 0);
  return Math.min(step, count - 1);
}

/** Re-reads the address after the router changed it, which fires no event. */
export const syncStep = () => window.dispatchEvent(new Event(STEP_EVENT));

/** Moves to another step of the room that is already open. */
export function showStep(url) {
  if (url.href === window.location.href) return;
  window.history.pushState(null, "", url.pathname + url.search + url.hash);
  syncStep();
}
