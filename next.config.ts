import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old sitemap listed these home sections as standalone pages.
    const sections = ["services", "about", "how-it-works", "contact"].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }));

    return [
      ...sections,
      {
        source: encodeURI("/Future Transportation LLC – Privacy Policy.pdf"),
        destination: "/privacy-policy",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tools.applemediaservices.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "play.google.com",
      },
    ],
  },
};

export default nextConfig;
