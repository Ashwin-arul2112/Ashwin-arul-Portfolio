/**
 * The site is a walk through six rooms. Each room is a page, and some rooms have
 * several steps, kept in the address as /about#2. Next and Back follow this list.
 */
export const ROOMS = [
  { id: "home", path: "/", name: "Home", steps: 1 },
  {
    id: "about",
    path: "/about",
    name: "About",
    title: "About me",
    ask: "Who is Ashwin?",
    command: "cat about.txt",
    steps: 5,
  },
  {
    id: "education",
    path: "/education",
    name: "Education",
    title: "Education",
    ask: "Where did Ashwin study?",
    command: "ls -l ~/education",
    steps: 3,
  },
  {
    id: "skills",
    path: "/skills",
    name: "Skills",
    title: "Skills",
    ask: "What does Ashwin work with?",
    command: "./skills --run",
    steps: 1,
  },
  {
    id: "projects",
    path: "/projects",
    name: "Projects",
    title: "Projects",
    ask: "What has Ashwin made?",
    command: "ls ~/projects",
    steps: 3,
  },
  {
    id: "contact",
    path: "/contact",
    name: "Contact",
    title: "Let’s connect",
    ask: "How do I reach Ashwin?",
    command: "ping ashwin",
    steps: 1,
  },
];

export const roomById = (id) => ROOMS.find((room) => room.id === id);
export const stepHref = (path, step) => (step ? `${path}#${step + 1}` : path);

/* Every stop of the walk, in order. */
export const STOPS = ROOMS.flatMap((room) =>
  Array.from({ length: room.steps }, (_, step) => ({
    room,
    step,
    href: stepHref(room.path, step),
  }))
);
