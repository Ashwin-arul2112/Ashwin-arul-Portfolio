import { Noto_Sans_Tamil } from "next/font/google";
import localFont from "next/font/local";
import Dock from "@/components/Dock";
import Experience from "@/components/Experience";
import TopBar from "@/components/TopBar";
import { site } from "@/lib/site";
import "./globals.css";

// JetBrains Mono, with the box-drawing characters the ASCII headings need.
const mono = localFont({
  src: "../fonts/JetBrainsMono.woff2",
  weight: "100 800",
  variable: "--font-mono",
});
// Only used by the letter-tracing demo, so it is not preloaded.
const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  preload: false,
});

// Icons and the share image come from the files next to this one:
// favicon.ico, icon.svg, apple-icon.png and opengraph-image.png.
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
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = { themeColor: "#0b0707" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${mono.variable} ${tamil.variable}`}>
      <body>
        <Experience>
          <TopBar />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Dock />
        </Experience>
      </body>
    </html>
  );
}
