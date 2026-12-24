/**
 * Draws the share image for every page except home (which uses
 * public/portfolio-share.jpg) into public/share/<id>.jpg.
 * Run `npm run share-images` after changing a page's heading or description
 * in src/lib/pages.js.
 */
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import sharp from "sharp";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { PAGES } from "../src/lib/pages.js";
import { site } from "../src/lib/site.js";

const root = join(import.meta.dirname, "..");
const art = (name) => readFile(join(root, "src/assets/og", name));
const [bold, medium, vista, logo] = await Promise.all(
  ["DMSans-Bold.ttf", "DMSans-Medium.ttf", "vista.jpg", "logo.png"].map(art),
);
const dataUrl = (buffer, type) => `data:${type};base64,${buffer.toString("base64")}`;

const ink = "#151e26";
const paper = "#f9e5c6";
const red = "#d0341f";
const box = (style, ...children) => h("div", { style: { display: "flex", ...style } }, ...children);

function card({ heading, description }) {
  // Each word is its own box so lines wrap between words and the red full
  // stop stays attached to the last one.
  const words = heading.replace(/\.$/, "").split(" ");
  const size = heading.length > 18 ? 88 : 104;
  return box(
    {
      width: "100%",
      height: "100%",
      position: "relative",
      background: `linear-gradient(135deg, #fbecd4 0%, ${paper} 55%, #f3dcbc 100%)`,
      color: ink,
      fontFamily: "DM Sans",
    },
    h("img", {
      src: dataUrl(vista, "image/jpeg"),
      width: 640,
      height: 630,
      style: { position: "absolute", right: 0, top: 0 },
    }),
    box({
      position: "absolute",
      left: 520,
      top: 0,
      width: 260,
      height: 630,
      background: `linear-gradient(90deg, ${paper}, ${paper}00)`,
    }),
    box(
      {
        position: "relative",
        flexDirection: "column",
        padding: "64px 0 56px 72px",
        width: 700,
        height: "100%",
      },
      box(
        { alignItems: "center", gap: 18 },
        h("img", { src: dataUrl(logo, "image/png"), width: 60, height: 60 }),
        h("span", { style: { fontSize: 34, fontWeight: 700, letterSpacing: -1 } }, site.name),
      ),
      box(
        {
          marginTop: "auto",
          flexWrap: "wrap",
          columnGap: size * 0.24,
          fontSize: size,
          fontWeight: 700,
          lineHeight: 1.02,
          letterSpacing: -size * 0.04,
        },
        ...words.map((word, index) =>
          index === words.length - 1
            ? box({}, word, h("span", { style: { color: red } }, "."))
            : box({}, word),
        ),
      ),
      box(
        {
          marginTop: 28,
          maxWidth: 560,
          fontSize: 27,
          fontWeight: 500,
          lineHeight: 1.35,
          color: "#2c3943",
        },
        description,
      ),
      box(
        { alignItems: "center", gap: 12, marginTop: 34, fontSize: 24, fontWeight: 700 },
        box({ width: 12, height: 12, borderRadius: 6, background: red }),
        new URL(site.url).host,
      ),
    ),
  );
}

await mkdir(join(root, "public/share"), { recursive: true });
for (const page of PAGES.filter(({ id }) => id !== "home")) {
  const png = await new ImageResponse(card(page), {
    width: site.share.width,
    height: site.share.height,
    fonts: [
      { name: "DM Sans", data: bold, weight: 700, style: "normal" },
      { name: "DM Sans", data: medium, weight: 500, style: "normal" },
    ],
  }).arrayBuffer();
  const jpg = await sharp(Buffer.from(png)).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  await writeFile(join(root, "public/share", `${page.id}.jpg`), jpg);
  console.log(`public/share/${page.id}.jpg  ${Math.round(jpg.length / 1024)} KB`);
}
