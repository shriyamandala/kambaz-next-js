import type { NextConfig } from "next";

// The Express server (Render in production, localhost:4000 in development).
const HTTP_SERVER = (
  process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000"
).replace(/\/+$/, "");

// Kambaz API calls go to this Next.js app (same origin) and are proxied to
// the Express server. The browser then treats the session cookie as
// first-party, so browsers that block cross-site cookies (Safari, Chrome
// Incognito) still keep the user signed in. The app's own app/api/lab5
// routes are unaffected: these prefixes don't overlap with them.
const PROXIED_PREFIXES = ["users", "courses", "modules", "assignments"];

const nextConfig: NextConfig = {
  async rewrites() {
    return PROXIED_PREFIXES.map((prefix) => ({
      source: `/api/${prefix}/:path*`,
      destination: `${HTTP_SERVER}/api/${prefix}/:path*`,
    }));
  },
};

export default nextConfig;
