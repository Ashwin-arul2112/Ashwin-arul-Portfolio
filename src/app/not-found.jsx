import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Ride from "@/components/Ride";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: null,
};

const places = [
  ["/#projects", "Try the projects"],
  ["/#work", "See my work"],
  ["/#contact", "Get in touch"],
];

export default function NotFound() {
  return (
    <section className="lost">
      <Image className="lake" src="/lake.webp" fill alt="" unoptimized />
      <p className="lost-code">Error 404 · Page not found</p>
      <h1>Wrong turn.</h1>
      <p className="lost-note">
        This page doesn’t exist, or it has moved. Pick another road.
      </p>
      <div className="actions">
        <Link className="btn btn-light" href="/">
          Back home <ArrowUpRight />
        </Link>
        {places.map(([href, label]) => (
          <Link key={href} href={href}>
            {label} <ArrowUpRight />
          </Link>
        ))}
      </div>
      <footer>
        <Ride />
        <span>Tap the bike while you’re here.</span>
        <Link href="/">
          Ashwin Arul <ArrowUpRight />
        </Link>
      </footer>
    </section>
  );
}
