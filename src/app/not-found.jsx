import Link from "next/link";

export const metadata = { title: "Page not found | Ashwin Arul" };

export default function NotFound() {
  return (
    <section className="room gutter grid content-center">
      <h1 className="text-[clamp(1.8rem,4vw,4rem)] font-bold leading-tight text-accent">
        There is no room here.
      </h1>
      <p className="step-text">The address may be mistyped, or the page has moved.</p>
      <div className="mt-6">
        <Link href="/" className="btn btn-solid">
          Go home
        </Link>
      </div>
    </section>
  );
}
