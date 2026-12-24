import Portfolio from "@/components/Portfolio";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "skills",
  "Skills",
  "The tools Ashwin Arul works with, from React, JavaScript and Python to MongoDB, Figma and Google Cloud, each explained in plain words.",
);

export default function Page() {
  return <Portfolio page="skills" />;
}
