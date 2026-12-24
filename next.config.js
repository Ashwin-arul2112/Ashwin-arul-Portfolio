const production = process.env.NODE_ENV === "production";

// The site loads nothing from other origins. 'unsafe-inline' is needed for
// the scripts Next.js writes into statically generated pages; nonces would
// force every page to render on each request. Sent only in production,
// because the dev server needs eval for live reloading.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const security = [
  ...(production ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), bluetooth=(), browsing-topics=(), interest-cohort=()",
  },
];

// Keep preview deployments out of search results.
const preview = process.env.VERCEL_ENV === "preview";

// Artwork in public/ keeps its file name when it changes, so cache it for a
// week and refresh it in the background after that.
const artwork = "public, max-age=604800, stale-while-revalidate=2592000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...security,
          ...(preview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
      {
        source: "/:folder(journey|ride|project|stack|icons|logo|share)/:file*",
        headers: [{ key: "Cache-Control", value: artwork }],
      },
      {
        source: "/:file(lake.webp|summit.webp|Ashwin-arul.jpg|svm.jpg|mptc.jpg|ceg.png)",
        headers: [{ key: "Cache-Control", value: artwork }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ashwinarul.com" }],
        destination: "https://ashwinarul.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
