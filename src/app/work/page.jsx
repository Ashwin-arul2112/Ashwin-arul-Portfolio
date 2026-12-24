import Portfolio from "@/components/Portfolio";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "work",
  "Work",
  "What Ashwin Arul builds as a full stack software developer at InkDabba: real estate, billing and learning platforms, phone apps, automation and interactive tech.",
);

export default function Page() {
  return <Portfolio page="work" />;
}
