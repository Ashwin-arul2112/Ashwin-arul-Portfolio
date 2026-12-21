import { ROOMS } from "@/lib/journey";
import { site } from "@/lib/site";

export default function sitemap() {
  return ROOMS.map(({ path }) => ({ url: new URL(path, site.url).href }));
}
