import { pageById } from "@/lib/pages";
import { site } from "@/lib/site";

export default function manifest() {
  return {
    id: "/",
    name: `${site.name}, ${site.role}`,
    short_name: site.name,
    description: pageById("home").description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    lang: "en",
    dir: "ltr",
    background_color: "#faf9f6",
    theme_color: "#faf9f6",
    categories: ["portfolio", "technology"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
