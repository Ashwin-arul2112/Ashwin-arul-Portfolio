import Portfolio from "@/components/Portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("contact");

// Rebuild the static page daily so the copyright year stays current.
export const revalidate = 86400;

export default function Page() {
  return <Portfolio page="contact" />;
}
