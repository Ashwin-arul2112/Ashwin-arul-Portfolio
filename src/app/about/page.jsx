import Portfolio from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("about");

export default function Page() {
  return <Portfolio page="about" />;
}
