import { PAGES } from "@/lib/pages";
import { site } from "@/lib/site";

// The date of the build that produced this sitemap.
const built = new Date();

export default function sitemap() {
  return PAGES.map(({ id, path, priority }) => ({
    url: new URL(path, site.url).href,
    lastModified: built,
    changeFrequency: id === "work" || id === "projects" ? "weekly" : "monthly",
    priority,
    ...(id === "home" && {
      images: [new URL(site.share.url, site.url).href, new URL("/Ashwin-arul.jpg", site.url).href],
    }),
  }));
}
