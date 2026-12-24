import { useEffect, useRef } from "react";

// Encode the inward-facing normal of the capsule in red and green.
// Neutral grey leaves the centre (and the backdrop under the text) undistorted.
function edgeMap(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const pixels = ctx.createImageData(width, height);
  const radius = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = Math.min(width - radius, Math.max(radius, x)) - x;
      const dy = radius - y;
      const d = Math.hypot(dx, dy);
      const edge = Math.max(0, 1 - Math.abs(radius - d) / 10);
      const strength = (124 * edge * edge) / (d || 1);
      const i = (y * width + x) * 4;
      pixels.data[i] = 128 + dx * strength;
      pixels.data[i + 1] = 128 + dy * strength;
      pixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas.toDataURL();
}

export default function NavLens() {
  const map = useRef(null);
  useEffect(() => {
    const nav = document.getElementById("menu-trigger");
    const filter = map.current;
    const desktop = matchMedia("(min-width: 941px) and (prefers-reduced-transparency: no-preference)");
    if (!CSS.supports("backdrop-filter", "url(#capsule) blur(4px)")) return;
    const resize = new ResizeObserver(() => {
      if (!desktop.matches || !nav.clientWidth) return;
      filter.setAttribute("href", edgeMap(nav.clientWidth, nav.clientHeight));
      nav.classList.add("refract");
    });
    function sync() {
      if (desktop.matches) resize.observe(nav);
      else {
        resize.disconnect();
        nav.classList.remove("refract");
      }
    }
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      resize.disconnect();
      desktop.removeEventListener("change", sync);
      nav.classList.remove("refract");
    };
  }, []);
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter id="capsule" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage ref={map} width="100%" height="100%" preserveAspectRatio="none" result="rim" />
        <feDisplacementMap in="SourceGraphic" in2="rim" scale="22" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
