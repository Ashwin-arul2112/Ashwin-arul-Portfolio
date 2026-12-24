import { EDUCATION } from "@/data/education";
import { projects } from "@/data/projects";
import { STACKS } from "@/data/skills";
import { JOB } from "@/data/work";
import { pageById } from "@/lib/pages";
import { site } from "@/lib/site";

const at = (path) => new URL(path, site.url).href;
const ids = {
  site: at("/#website"),
  person: at("/#person"),
  portrait: at("/#portrait"),
};

const person = {
  "@type": "Person",
  "@id": ids.person,
  name: site.name,
  givenName: "Ashwin",
  familyName: "Arul",
  url: at("/"),
  image: { "@id": ids.portrait },
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  description: pageById("about").description,
  worksFor: { "@type": "Organization", name: JOB.company },
  hasOccupation: {
    "@type": "Occupation",
    name: site.role,
    occupationalCategory: "15-1254.00 Web Developers",
    skills: STACKS.flatMap((stack) => stack.skills.map(([name]) => name)).join(", "),
  },
  alumniOf: EDUCATION.map(({ institution }) => ({
    "@type": /college|university/i.test(institution)
      ? "CollegeOrUniversity"
      : "EducationalOrganization",
    name: institution,
  })),
  knowsAbout: STACKS.flatMap((stack) => stack.skills.map(([name]) => name)),
  knowsLanguage: ["en", "ta"],
  sameAs: [site.github, site.linkedin],
};

const portrait = {
  "@type": "ImageObject",
  "@id": ids.portrait,
  url: at("/Ashwin-arul.jpg"),
  contentUrl: at("/Ashwin-arul.jpg"),
  caption: site.name,
};

const website = {
  "@type": "WebSite",
  "@id": ids.site,
  url: at("/"),
  name: site.name,
  alternateName: `${site.name} Portfolio`,
  description: pageById("home").description,
  inLanguage: "en",
  publisher: { "@id": ids.person },
};

const projectList = {
  "@type": "ItemList",
  name: "Projects",
  numberOfItems: projects.length,
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.preview,
      codeRepository: project.github,
      programmingLanguage: project.tech,
      image: at(project.image),
      author: { "@id": ids.person },
    },
  })),
};

/** schema.org description of one page, linked into a single graph. */
export default function StructuredData({ page = "home" }) {
  const { path, title, description, type } = pageById(page);
  const url = at(path);
  const home = page === "home";

  const webPage = {
    "@type": home ? "ProfilePage" : type || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: home ? title : `${title} | ${site.name}`,
    description,
    inLanguage: "en",
    isPartOf: { "@id": ids.site },
    primaryImageOfPage: { "@id": ids.portrait },
    ...(home || page === "about"
      ? { mainEntity: { "@id": ids.person } }
      : { about: { "@id": ids.person } }),
    ...(page === "projects" && { mainEntity: projectList }),
    ...(!home && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };

  const graph = [website, person, portrait, webPage];
  if (!home) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: at("/") },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ],
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
