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
import { Lettering, Sketch } from "./Ink";
import Portraits from "./Portraits";
import StructuredData from "./StructuredData";

function CollegeLaptop() {
  return (
    <aside className="loq" aria-labelledby="loq-title">
      <div className="loq-art">
        <Image src="/journey/loq.webp" alt="My Lenovo LOQ with its red Mustang and white racing stripes"
          width={980} height={653} unoptimized />
        <svg className="loq-heart" viewBox="0 0 96 88" aria-hidden="true"
          strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
          <path fill="#fc7257" stroke="#622e23" d="M39 71C26 58 1 22 20 15Q33 10 43 33C63 4 91 24 67 46Z" />
          <path fill="none" stroke="#fff5dc" d="M22 25q3-4 8 3" />
          <path fill="none" stroke="#bc3926" d="M61 10 67 3m10 14 10-5m-4 17 9 1" />
        </svg>
      </div>
      <div>
        <h2 id="loq-title">My Lenovo LOQ</h2>
        <p>I bought it in college and built every project you see here on it.
          It’s the best thing I’ve ever bought. Even when it’s time to upgrade,
          I’m keeping this one.</p>
        <a className="visit" href="#projects">See what I built <ArrowUpRight /></a>
      </div>
    </aside>
  );
}

function Work({ solo }) {
  const Title = solo ? "h1" : "h2";
  return (
    <section id="work" className="block-section">
      <div className="company">
        <div>
          <p className="dates">{JOB.duration}</p>
          <Title><Lettering>{`Building at ${JOB.company}`}</Lettering></Title>
          <p>
            I joined InkDabba during college. I started with a coaching website
            and went on to build a real estate platform and interactive displays.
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
      <Portraits solo={solo} heading={<Title><Lettering>Hi, I’m Ashwin.</Lettering></Title>}>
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
      </Portraits>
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
      <div className="night-sky" aria-hidden="true">
        <i /><i /><i />
      </div>
      <Title><Lettering>Let’s talk</Lettering><span className="sunset-dot">.</span></Title>
      <div className="mail-row">
        <a className="email" href={"mailto:" + site.email}>
          {site.email} <ArrowUpRight />
        </a>
        <Copy />
      </div>
      <div className="actions">
        <a href={site.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a href="/Ashwinarul_Resume.pdf" download>
          Resume <Download size={18} />
        </a>
      </div>
      <footer>
        <Ride controls />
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
      <CollegeLaptop />
      <Playground />
      <Work />
      <Tools />
      <About />
      <Contact />
    </>
  );
}
