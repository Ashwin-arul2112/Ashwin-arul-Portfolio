import SystemView from "./SystemView";
import { ArrowUpRight } from "lucide-react";
import { AREAS } from "@/data/work";
const highlights = [
  {
    project: AREAS[0].projects.find(
      (p) => p.name === "SR Naidu Realty: website",
    ),
    image: "realty",
    title: "SR Naidu Realty",
    description:
      "Buyers can find properties on a map and send enquiries. I moved the site from Wix to Next.js and built separate workflows for five types of users.",
    stack: ["Next.js", "Supabase", "Google Maps", "Docker"],
  },
  {
    project: AREAS[2].projects.find((p) => p.name === "Tactyle"),
    image: "tactyle",
    title: "Tactyle",
    description:
      "Visitors scan a QR code and use their phones to control a large display. I built the real-time connection between the phone and screen and set it up to run offline.",
    stack: ["JavaScript", "WebSockets", "Ubuntu"],
  },
];
export default function Featured({ solo }) {
  const Title = solo ? "h2" : "h3";
  return (
    <div className="featured">
      {highlights.map(({ project, image, title, description, stack }, i) => (
        <div className="case" key={title}>
          <SystemView image={image} title={title} lead={solo && i === 0} />
          <div className="case-copy">
            <Title>{title}</Title>
            <p>{description}</p>
            <ul>
              {stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a className="visit" href={project.link[0]} target="_blank" rel="noreferrer">
              Visit website <ArrowUpRight />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
