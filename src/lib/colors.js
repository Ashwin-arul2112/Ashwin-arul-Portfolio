/**
 * Colours are CSS variables (see globals.css) so the terminal's `theme`
 * command can swap the phosphor. tailwind.config.js reads this file.
 *   accent – glowing text and lines      fill – solid blocks under white text
 */
const channel = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export const colors = {
  screen: channel("screen"),
  text: channel("text"),
  dim: channel("dim"),
  accent: channel("accent"),
  fill: channel("fill"),
};

/** Reads a colour for use on a canvas, e.g. cssColor("accent", 0.5). */
export function cssColor(name, alpha = 1) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`);
  return `rgb(${value.trim()} / ${alpha})`;
}
