/**
 * Every page of the site. One place for the sitemap, page metadata,
 * structured data and the share images.
 *   title       – used in the browser tab and search results
 *   description – the search result snippet (aim for 120–160 characters)
 *   heading     – the big words on the page's share image
 */
export const PAGES = [
  {
    id: "home",
    path: "/",
    title: "Ashwin Arul | Full Stack Software Developer",
    description:
      "Ashwin Arul is a full stack developer who designs and builds fast, accessible web and mobile apps with React, Next.js, React Native, Node.js and PostgreSQL.",
    heading: "Full Stack Developer.",
    priority: 1,
  },
  {
    id: "projects",
    path: "/projects",
    title: "Projects",
    description:
      "Try Ashwin Arul’s projects in your browser: TamilNet for Kids, an image encryption system and a URL threat analyzer, each with a working demo.",
    heading: "Projects you can try.",
    type: "CollectionPage",
    priority: 0.9,
  },
  {
    id: "work",
    path: "/work",
    title: "Work at InkDabba",
    description:
      "What Ashwin Arul builds as a full stack developer at InkDabba: real estate, billing and learning platforms, phone apps, automation and interactive tech.",
    heading: "Building at InkDabba.",
    priority: 0.9,
  },
  {
    id: "skills",
    path: "/skills",
    title: "Skills",
    description:
      "The tools Ashwin Arul builds with, from React, Next.js and TypeScript to Node.js, Python, PostgreSQL, Supabase and Docker, each explained in plain words.",
    heading: "My stack.",
    priority: 0.8,
  },
  {
    id: "about",
    path: "/about",
    title: "About",
    description:
      "Meet Ashwin Arul, a full stack developer who designs the interface, writes the code and runs the servers behind it with React, Node.js and PostgreSQL.",
    heading: "Hi, I’m Ashwin.",
    type: "AboutPage",
    priority: 0.8,
  },
  {
    id: "education",
    path: "/education",
    title: "Education",
    description:
      "Where Ashwin Arul studied: computer science at school, a diploma in computer engineering, then a B.E. in Computer Science at CEG, Anna University.",
    heading: "Education.",
    priority: 0.7,
  },
  {
    id: "contact",
    path: "/contact",
    title: "Contact",
    description:
      "Get in touch with Ashwin Arul by email, GitHub or LinkedIn about a project, a full stack developer role, working together or a quick conversation.",
    heading: "Get in touch.",
    type: "ContactPage",
    priority: 0.8,
  },
];

export const pageById = (id) => PAGES.find((page) => page.id === id);
