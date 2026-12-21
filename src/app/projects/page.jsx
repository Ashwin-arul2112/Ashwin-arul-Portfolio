import Projects from "@/components/Projects";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "projects",
  "Projects",
  "Try Ashwin Arul’s projects in your browser: TamilNet for Kids, an image encryption system and a URL threat analyzer."
);

export default function Page() {
  return <Projects />;
}
