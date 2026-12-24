import { roomById } from "@/lib/journey";
import { site } from "@/lib/site";

/** Page metadata for one room. */
export function roomMetadata(id, title, description) {
  const { path } = roomById(id);
  const full = `${title} | ${site.name}`;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: site.name,
      title: full,
      description,
      images: ["/portfolio-share.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: ["/portfolio-share.jpg"],
    },
  };
}
