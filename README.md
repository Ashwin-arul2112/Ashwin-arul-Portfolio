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
npm run share-images   # redraw public/share/*.jpg after changing page text
npm run resume         # print scripts/resume/resume.html to public/Ashwinarul_Resume.pdf (needs Chrome)
```

## Structure

- `src/app` – one folder per page, the shared layout, styles, sitemap, robots and web app manifest
- `src/components/Portfolio.jsx` – every page: the home page in full, or one chapter plus Contact
- `src/components/Cover.jsx` – the opening scene
- `src/components/LifeStory.jsx` – the illustrated story and the figure that drops from the header
- `src/components/Playground.jsx`, `demos/` – the three college projects you can try
- `src/components/Featured.jsx`, `WorkIndex.jsx` – InkDabba products and the work list
- `src/components/Tools.jsx` – skills
- `src/components/Ride.jsx` – the motorbike that rides along the footer
- `src/components/ScrollEngine.jsx` – smooth scrolling and scroll animations
- `src/data` – projects, work, skills and education
- `src/lib/pages.js` – every page's title, search description and share-image heading
- `src/lib/site.js`, `metadata.js` – site details and page metadata
- `src/components/StructuredData.jsx` – schema.org data for search engines
- `scripts/share-images.mjs`, `src/assets/og` – draws the share image for each page
- `scripts/resume/` – the resume page, its fonts (DM Sans, SIL Open Font License) and QR code; `scripts/resume.mjs` prints it
- `next.config.js` – security headers and the www redirect
- `public` – illustrations, icons, logos, share images and resume

## Search and hosting

The site is served from `https://ashwinarul.com`. Optional environment variables:

| Variable | Use |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Another address for canonical links, the sitemap and share images (for example a staging site) |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | The code from Google Search Console's HTML tag method |
| `NEXT_PUBLIC_BING_VERIFICATION` | The code from Bing Webmaster Tools' meta tag method |

Preview deployments on Vercel send `X-Robots-Tag: noindex`, so only the live site is indexed.
