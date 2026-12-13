import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      // Apex is the canonical host. Fallback for when the Vercel dashboard
      // does not redirect www; matches only the www host, so subdomains
      // (pocketmoney.), previews and localhost are untouched.
      // Remove it if the dashboard ever redirects apex to www (loop).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bindergrail.com" }],
        destination: "https://bindergrail.com/:path*",
        permanent: true,
      },
      // Origins was retired (Dec 2026): its page and subdomain go home.
      {
        source: "/:path*",
        has: [{ type: "host", value: "origins.bindergrail.com" }],
        destination: "https://bindergrail.com",
        permanent: true,
      },
      { source: "/origins", destination: "/", permanent: true },
      // Consolidated posts (July 2026): older overlapping guides merged
      // into their newer, more comprehensive versions.
      {
        source: "/blog/making-money-from-pokemon-cards-easy-to-expert-mode",
        destination: "/blog/how-to-make-money-with-pokemon-cards",
        permanent: true,
      },
      {
        source: "/blog/what-to-buy-to-make-money-from-pokemon-cards",
        destination: "/blog/best-sealed-pokemon-products-to-hold",
        permanent: true,
      },
      // The Cardboard Flip: short link people may type or share.
      {
        source: "/thecardboardflipgame",
        destination: "/games/thecardboardflip",
        permanent: false,
      },
      // The arcade lobby moved from /games to /arcade.
      {
        source: "/games",
        destination: "/arcade",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // The Cardboard Flip is a static game in public/games/thecardboardflip.
      // Serve its index.html at the clean URL (its <base> tag keeps assets resolving).
      {
        source: "/games/thecardboardflip",
        destination: "/games/thecardboardflip/index.html",
      },
    ];
  },
};

export default nextConfig;
