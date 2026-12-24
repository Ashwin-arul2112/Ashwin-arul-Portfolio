import LifeStory from "./LifeStory";
import WorkIndex from "./WorkIndex";
import Featured from "./Featured";
import { ArrowUpRight, ArrowUp, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JOB } from "@/data/work";
import { EDUCATION } from "@/data/education";
import { site } from "@/lib/site";
import Cover from "./Cover";
import Playground from "./Playground";
import Tools from "./Tools";
import Copy from "./Copy";
import Ride from "./Ride";
import { Sketch } from "./Ink";
import Portraits from "./Portraits";
import StructuredData from "./StructuredData";

function Work({ solo }) {
  const Title = solo ? "h1" : "h2";
  return (
    <section id="work" className="block-section">
      <div className="company">
        <div>
          <p className="dates">{JOB.duration}</p>
          <Title>Building at {JOB.company}</Title>
          <p>
            I joined InkDabba as a full stack developer during college. Here are
            two products I helped build.
          </p>
        </div>
        <Image
          src="/journey/developer.webp"
          width={201}
          height={496}
          unoptimized
          alt=""
        />
        <Sketch kind="swoop" />
      </div>
      <Featured solo={solo} />
      {solo ? (
        <>
          <h2 id="experience" className="index-title">
            Experience at {JOB.company}
          </h2>
          <WorkIndex />
        </>
      ) : (
        <Link className="btn archive-link" href="/work#experience">
          Explore all {JOB.company} work <ArrowUpRight />
        </Link>
      )}
    </section>
  );
}
function About({ solo }) {
  const Title = solo ? "h1" : "h2";
  return (
    <section id="about" className="block-section">
      <Portraits solo={solo} />
      <div>
        <Title>Hi, I’m Ashwin.</Title>
        <p>
          I design the interface, write the code and run the servers behind it.
          I work with React, React Native, Node.js and PostgreSQL.
        </p>
        <div className="actions">
          <Link className="btn" href="/skills">
            Skills <ArrowUpRight />
          </Link>
          <Link className="btn" href="/education">
            Education <ArrowUpRight />
          </Link>
          <a href="/Ashwinarul_Resume.pdf" download>
            Resume <Download size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
function Education() {
  return (
    <section className="block-section" id="education">
      <h1>Education</h1>
      {EDUCATION.map((e) => (
        <article key={e.degree}>
          <Image src={e.logo} alt="" width={110} height={110} />
          <div>
            <p>{e.duration}</p>
            <h2>{e.institution}</h2>
            <p>{e.degree}</p>
            <p>{e.description}</p>
          </div>
        </article>
      ))}
      <Link className="btn" href="/skills">
        Skills <ArrowUpRight />
      </Link>
    </section>
  );
}
function Contact({ solo }) {
  const Title = solo ? "h1" : "h2";
  return (
    <section id="contact" className="block-section">
      <Image
        className="lake"
        src="/lake.webp"
        fill
        alt=""
        loading={solo ? "eager" : "lazy"}
        fetchPriority={solo ? "high" : undefined}
        unoptimized
      />
      <Title>Get in touch</Title>
      <a className="email" href={"mailto:" + site.email}>
        {site.email} <ArrowUpRight />
      </a>
      <div className="actions">
        <Copy />
        <a href={site.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
      </div>
      <footer>
        <Ride />
        <span>© {new Date().getFullYear()} Ashwin Arul</span>
        <Link href="/#home">
          Back to top <ArrowUp />
        </Link>
      </footer>
    </section>
  );
}
const chapters = {
  projects: Playground,
  work: Work,
  about: About,
  skills: Tools,
  education: Education,
  contact: Contact,
};
export default function Portfolio({ page }) {
  const Chapter = chapters[page];
  return Chapter ? (
    <>
      <StructuredData page={page} />
      <Chapter solo />
      {page !== "contact" && <Contact />}
    </>
  ) : (
    <>
      <StructuredData />
      <Cover />
      <LifeStory />
      <Playground />
      <Work />
      <Tools />
      <About />
      <Contact />
    </>
  );
}
