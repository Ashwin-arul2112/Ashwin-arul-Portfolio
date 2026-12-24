import Portfolio from "@/components/Portfolio";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "projects",
  "Projects",
  "Try Ashwin Arul’s projects in your browser: TamilNet for Kids, an image encryption system and a URL threat analyzer.",
);

export default function Page() {
  return <Portfolio page="projects" />;
}
