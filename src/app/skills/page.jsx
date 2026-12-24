import Portfolio from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("skills");

export default function Page() {
  return <Portfolio page="skills" />;
}
