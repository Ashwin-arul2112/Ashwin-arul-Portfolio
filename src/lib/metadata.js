import { pageById } from "@/lib/pages";
import { site } from "@/lib/site";

/**
 * Page metadata for one page. Titles pass through the template in
 * app/layout.jsx. Share images are drawn by `npm run share-images`.
 */
export function pageMetadata(id) {
  const { path, title, description, heading } = pageById(id);
  const full = `${title} | ${site.name}, Full Stack Developer`;
  const image = {
    url: `/share/${id}.jpg`,
    width: site.share.width,
    height: site.share.height,
    type: "image/jpeg",
    alt: `${heading} ${site.name}, Full Stack Developer, beside an illustrated mountain at sunrise.`,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: path,
      siteName: site.name,
      title: full,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image],
    },
  };
}
