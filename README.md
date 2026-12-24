# Portfolio

My personal portfolio, built with Next.js (App Router), Tailwind CSS, GSAP, Lenis and Framer Motion.

## Development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm run start   # serve the production build
```

## Structure

- `src/app` – one folder per page, the shared layout, styles, sitemap and robots
- `src/components/Portfolio.jsx` – every page: the home page in full, or one chapter plus Contact
- `src/components/Cover.jsx` – the opening scene
- `src/components/LifeStory.jsx` – the illustrated story and the figure that drops from the header
- `src/components/Playground.jsx`, `demos/` – the three college projects you can try
- `src/components/Featured.jsx`, `WorkIndex.jsx` – InkDabba products and the work list
- `src/components/Tools.jsx` – skills
- `src/components/Ride.jsx` – the motorbike that rides along the footer
- `src/components/ScrollEngine.jsx` – smooth scrolling and scroll animations
- `src/data` – projects, work, skills and education
- `src/lib/site.js`, `journey.js`, `metadata.js` – site details, page list and page metadata
- `public` – illustrations, icons, logos and resume
