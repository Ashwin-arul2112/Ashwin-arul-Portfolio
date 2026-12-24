import Arrival from "@/components/Arrival";
import Pointer from "@/components/Pointer";
import ScrollEngine from "@/components/ScrollEngine";
import "lenis/dist/lenis.css";
import Header from "@/components/Header";
import Terminal from "@/components/Terminal";
import { site } from "@/lib/site";
import { pageById } from "@/lib/pages";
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
import "./terminal.css";

const home = pageById("home");

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: home.title, template: `%s | ${site.name}, Full Stack Developer` },
  description: home.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "Ashwin Arul",
    "full stack developer",
    "full stack software developer",
    "React developer",
    "Next.js developer",
    "React Native developer",
    "Node.js",
    "PostgreSQL",
    "web developer portfolio",
  ],
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "profile",
    firstName: "Ashwin",
    lastName: "Arul",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: home.title,
    description: home.description,
    images: [site.share],
  },
  twitter: {
    card: "summary_large_image",
    title: home.title,
    description: home.description,
    images: [site.share],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Paste the codes from Google Search Console and Bing Webmaster Tools into
  // these environment variables to verify the domain.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
};

export const viewport = {
  themeColor: "#faf9f6",
  colorScheme: "light",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Arrival />
        <Pointer />
        <Header />
        <Terminal />
        <ScrollEngine />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
