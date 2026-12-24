import Portfolio from "@/components/Portfolio";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "about",
  "About",
  "How Ashwin Arul became a full stack software developer, step by step, and what Ashwin believes makes a good website.",
);

export default function Page() {
  return <Portfolio page="about" />;
}
