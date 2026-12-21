import { useSyncExternalStore } from "react";

/**
 * "simple" explains everything in everyday words, "tech" in developer words.
 * Both versions are always in the page; CSS shows one (.only-simple, .only-tech).
 */
const KEY = "words";
const EVENT = "wordschange";

const read = () => (document.documentElement.dataset.words === "tech" ? "tech" : "simple");

function subscribe(onChange) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export const useWords = () => useSyncExternalStore(subscribe, read, () => "simple");

export function setWords(words) {
  document.documentElement.setAttribute("data-words", words);
  try {
    localStorage.setItem(KEY, words);
  } catch {
    // storage blocked: the choice lasts until the tab closes
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Brings back the choice from an earlier visit. */
export function restoreWords() {
  try {
    if (localStorage.getItem(KEY) === "tech") setWords("tech");
  } catch {
    // storage blocked: start with simple words
  }
}
