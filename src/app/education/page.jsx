import Portfolio from "@/components/Portfolio";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "education",
  "Education",
  "Where Ashwin Arul studied: computer science at school, a diploma in computer engineering, and engineering at College of Engineering, Guindy.",
);

export default function Page() {
  return <Portfolio page="education" />;
}
