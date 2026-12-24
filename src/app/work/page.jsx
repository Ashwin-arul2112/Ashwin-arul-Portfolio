import Portfolio from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("work");

export default function Page() {
  return <Portfolio page="work" />;
}
