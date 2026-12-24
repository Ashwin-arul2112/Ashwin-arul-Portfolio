import Arrival from "@/components/Arrival";
import Pointer from "@/components/Pointer";
import ScrollEngine from "@/components/ScrollEngine";
import "lenis/dist/lenis.css";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "@fontsource-variable/dm-sans";
import "@fontsource/noto-sans-tamil/tamil-500.css";
import "./portfolio.css";
import "./landscape.css";
import "./systems.css";
import "./story.css";
import "./interactions.css";
import "./ride.css";
import "./ink.css";
import "./glass.css";
import "./corner.css";

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: ["/portfolio-share.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/portfolio-share.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = { themeColor: "#faf9f6" };
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Arrival />
        <Pointer />
        <Header />
        <ScrollEngine />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
