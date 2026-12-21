import Contact from "@/components/Contact";
import { roomMetadata } from "@/lib/metadata";

export const metadata = roomMetadata(
  "contact",
  "Contact",
  "Get in touch with Ashwin Arul by email, GitHub or LinkedIn about a project, working together or a quick conversation."
);

// Rebuild the static page daily so the copyright year stays current.
export const revalidate = 86400;

export default function Page() {
  return <Contact year={new Date().getFullYear()} />;
}
