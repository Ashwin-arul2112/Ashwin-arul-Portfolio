# Portfolio

My personal portfolio: a hacker-terminal site drawn in ASCII, built with Next.js (App Router), Tailwind CSS,
GSAP and Matter.js.

## Development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm run start   # serve the production build
```

## How it works

The site is a walk through six rooms (Home, About, Education, Skills, Projects,
Contact) with 14 stops in total. Every room is a real page. Next and Back, the
arrow keys, the mouse wheel and sideways swipes all move one stop.

The switch at the top changes the whole site between simple and tech words.

## Structure

- `src/app` – one folder per room, the shared layout and global styles
- `src/lib/journey.js` – the rooms, their order and number of steps
- `src/lib/step.js` – the current step, kept in the address (`/about#2`)
- `src/lib/words.js` – the simple / tech switch
- `src/components/Say.jsx` – one text in both versions: `<Say simple="…" tech="…" />`
- `src/components/Experience.jsx` – boot terminal and the wipe between rooms
- `src/components/TopBar.jsx`, `Dock.jsx` – the bars that are always on screen
- `src/components/Room.jsx` – the frame every room shares
- `src/components/AskMe.jsx` – questions and answers on the home page
- `src/components/Terminal.jsx` – the command line that replaces it in tech words
- `src/components/MorphArt.jsx`, `src/data/art.js` – the house and the staircase
- `src/components/SkillPit.jsx` – the skills you can throw around
- `src/components/demos` – the small working demos in Projects
- `src/data/projects.js` – project list
- `src/lib/ascii.js`, `src/lib/portrait.js` – generated character art
- `src/fonts` – JetBrains Mono (SIL Open Font License)
- `public` – images, icons and resume
