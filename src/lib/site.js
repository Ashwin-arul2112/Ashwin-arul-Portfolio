/** One place for the facts used by the page metadata and structured data. */
export const site = {
  // Override with NEXT_PUBLIC_SITE_URL for a preview deployment.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ashwinarul.com",
  name: "Ashwin Arul",
  role: "Full Stack Software Developer",
  locale: "en_US",
  email: "ashwinarul2104@gmail.com",
  github: "https://github.com/Ashwin-arul2112",
  linkedin: "https://www.linkedin.com/in/ashwin-arul2112/",
  share: {
    url: "/portfolio-share.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "Ashwin Arul, Full Stack Developer: an illustrated mountain at sunrise beside the words Full Stack Developer.",
  },
};
