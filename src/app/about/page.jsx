import About from "@/components/About";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "about",
  "About",
  "How Ashwin Arul became a frontend and full-stack developer, step by step, and what Ashwin believes makes a good website."
);

export default function Page() {
  return <About />;
}
