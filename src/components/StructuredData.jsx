import { site } from "@/lib/site";

/** schema.org description of the page, read by search engines. */
export default function StructuredData() {
  const home = new URL("/", site.url).href;
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: home,
    name: site.title,
    description: site.description,
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": `${home}#person`,
      name: site.name,
      url: home,
      image: new URL("/Ashwin-arul.jpg", site.url).href,
      jobTitle: "Frontend and Full-Stack Developer",
      email: `mailto:${site.email}`,
      sameAs: [site.github, site.linkedin],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "College of Engineering, Guindy, Anna University" },
        { "@type": "CollegeOrUniversity", name: "Muthayammal Polytechnic College" },
      ],
      knowsAbout: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Python", "MongoDB", "MySQL", "Google Cloud"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
