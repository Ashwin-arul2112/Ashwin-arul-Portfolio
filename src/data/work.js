// Ashwin's job at InkDabba, for the Work room (components/Work.jsx).
// Each area is one step. For every project:
//   plain / text  – the everyday-words and developer-words description
//   did           – what Ashwin built or handled (shown in tech words)
//   status        – leave it out when unsure; it is shown as a label
//   link          – ["https://…", "Button text"], leave it out when there is none
export const JOB = {
  company: "InkDabba",
  role: "Full Stack Software Developer",
  duration: "January 2025 – Present",
  plain: "I build websites, apps and tools, and keep them online.",
  text: "Full-stack development across web and mobile apps, databases and sign-in, third-party integrations, Linux hosting and automation, from planning to deployment.",
};

export const AREAS = [
  {
    title: "Client products",
    plainTitle: "For clients",
    window: "client work",
    plain: "Websites and apps for real businesses.",
    text: "Full-stack web and mobile products for InkDabba’s clients.",
    projects: [
      {
        name: "SR Naidu Realty: website",
        plain: "Find, buy and sell homes and land, all in one place.",
        text: "Multi-role real estate platform for buyers, sellers, realtors, executives and admins, with property listings, enquiries and realtor reports.",
        did: [
          "Role-based access for five kinds of user",
          "Property and member ID scheme",
          "Buyer sign-in with SMS OTP (MSG91 and Supabase Auth)",
          "Google Maps and Places for property locations and search",
          "Moved the site from Wix to Next.js, hosted on an Ubuntu VPS with Nginx and Docker",
        ],
        tech: ["Next.js", "React", "Supabase", "PostgreSQL", "MSG91", "Google Maps API", "Docker", "Nginx"],
        status: "Live",
        link: ["https://srnaidurealty.com", "Visit the website"],
      },
      {
        name: "SR Naidu Realty: phone app",
        plain: "The same property search, in your pocket.",
        text: "Cross-platform React Native app with buyer, seller and realtor flows, connected to Supabase, with Play Store release preparation.",
        did: [
          "Property search, filters and listing screens",
          "Separate buyer, seller and realtor screens",
          "Supabase sign-in and database connection",
          "Android builds with Expo EAS, Play Console and Apple Developer setup",
        ],
        tech: ["React Native", "Expo", "Supabase", "PostgreSQL"],
        status: "On Google Play",
        link: ["https://play.google.com/store/apps/details?id=in.srnaidu.realty", "Get it on Google Play"],
      },
      {
        name: "PathologyMCQ",
        plain: "Lessons, videos and tests for medical students.",
        text: "EdTech platform for pathology learning and MCQ tests, with video hosting and an infrastructure plan built around cost.",
        did: [
          "Lessons and tests with WordPress and Tutor LMS",
          "Video storage on Cloudflare R2, with FFmpeg to prepare videos",
          "Hosting plan and a one-year infrastructure cost audit",
        ],
        tech: ["Next.js", "WordPress", "Tutor LMS", "Cloudflare R2", "Cloudflare Workers", "FFmpeg"],
        status: "In progress",
      },
      {
        name: "The 8th Element",
        plain: "A website built for The 8th Element.",
        text: "Website built with Next.js and deployed on Vercel.",
        did: [],
        tech: ["Next.js", "Vercel"],
        link: ["https://www.the8thelement.in/", "Visit the website"],
      },
      {
        name: "Anandhaas: predict and win",
        plain: "Guess right, win a reward.",
        text: "Prediction and rewards app for customer engagement: prediction flows, reward rules and app state.",
        did: [],
        tech: [],
        link: ["https://anandhaas-fifa.vercel.app/", "Play it"],
      },
      {
        name: "Campa pitch website",
        plain: "A film partnership pitch for Campa, told as a website.",
        text: "Interactive proposal website for a Campa brand partnership with a GENEROUS Entertainments film: audience data, plot, campaign plan and expected impact.",
        did: [],
        tech: [],
        link: ["https://generous-hostel-boys.vercel.app/", "Visit the website"],
      },
    ],
  },
  {
    title: "Internal tools & automation",
    plainTitle: "For the team",
    window: "team tools",
    plain: "Tools that save our team time.",
    text: "Business software, automation and infrastructure for InkDabba itself.",
    projects: [
      {
        name: "Dabba’s Ledger: billing and expenses",
        plain: "Our own billing app: invoices, payments and expenses.",
        text: "Multi-company billing and expense management app, built to cut down on paid accounting software.",
        did: [
          "Clients, items and services, and branded invoices with drafts",
          "Payments and outstanding balances",
          "Expense tracking, search, filters and a dashboard",
          "Supabase PostgreSQL data, deployed on Vercel",
        ],
        tech: ["Node.js", "Express.js", "Supabase", "PostgreSQL", "Vercel"],
        status: "In use",
      },
      {
        name: "Instagram tracker",
        plain: "Every account’s followers and posts, on one screen.",
        text: "Scheduled browser automation that collects follower and post counts across many accounts and ranks them on one dashboard.",
        did: [
          "Multi-account follower and post tracking",
          "Scheduled data collection",
          "Dashboard with account ranking and comparison",
        ],
        tech: ["Selenium", "ChromeDriver"],
        status: "Done",
      },
      {
        name: "Gold and silver price posts",
        plain: "Today’s gold price, turned into a WhatsApp poster.",
        text: "Automation that collects gold and silver prices, stores them and generates price posters for WhatsApp.",
        did: [],
        tech: ["Python", "Selenium", "MongoDB", "WhatsApp"],
      },
      {
        name: "Project showcase and iPad app",
        plain: "Our work on the web and on an iPad, even offline.",
        text: "Project showcase with an admin CMS, plus an offline-first iPad app that caches projects and media locally.",
        did: [
          "Admin for projects, images, links, categories and drafts",
          "Expo iPad app with a local SQLite copy and downloaded media",
          "Expo EAS build setup",
        ],
        tech: ["Next.js", "TypeScript", "Supabase", "React Native", "Expo", "SQLite"],
        status: "In progress",
        link: ["https://inkdabba-dash-nwkd.vercel.app/", "Open the showcase"],
      },
      {
        name: "Servers and hosting",
        plain: "I keep our websites up and running.",
        text: "Linux server administration and deployment for InkDabba and client apps.",
        did: [
          "Ubuntu VPS with Nginx as a reverse proxy",
          "Self-hosted Supabase with Docker",
          "Domains, subdomains and site migrations",
          "GitHub and Vercel deployments, and n8n for automation",
        ],
        tech: ["Ubuntu", "Nginx", "Docker", "Supabase", "Vercel", "n8n"],
        status: "Ongoing",
      },
    ],
  },
  {
    title: "Interactive & event tech",
    plainTitle: "Things to play with",
    window: "interactive",
    plain: "Things you use with your hands, your phone or your whole body.",
    text: "Real-time, camera-based and gamified experiences for brands and events.",
    projects: [
      {
        name: "Tactyle",
        plain: "Big screens you control with your hands or your phone.",
        text: "Interactive, gesture-aware display product for real-world venues, built as table, console, wall and standee screens.",
        did: [
          "Real-time control from a phone browser over WebSockets",
          "QR code pairing on the local network",
          "Offline setup on Ubuntu",
        ],
        tech: ["JavaScript", "WebSockets", "Ubuntu"],
        status: "Live",
        link: ["https://tactyle.in/", "Visit the website"],
      },
      {
        name: "Photobooth for Success Meet",
        plain: "A photo booth whose camera follows you.",
        text: "Event photobooth using live webcam input with real-time person detection.",
        did: [],
        tech: ["Python", "OpenCV", "MediaPipe"],
        link: ["https://www.instagram.com/reel/DbaBN21Rr_i/", "Watch it on Instagram"],
      },
      {
        name: "Body tracking",
        plain: "A webcam that follows your body and cuts out the background.",
        text: "Real-time webcam body tracking and human segmentation experiments.",
        did: [
          "Live camera input and frame processing",
          "Human segmentation with PyTorch and TorchVision",
          "Python environment and dependency setup",
        ],
        tech: ["Python", "OpenCV", "MediaPipe", "PyTorch", "NumPy"],
        status: "Prototype",
      },
    ],
  },
];
