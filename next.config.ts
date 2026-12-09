import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async headers() {
    return [
      {
        // The worksheet PDF is reached only through its hidden download page; keep it out of search results.
        source: "/downloads/SparkLifeLab-Your-Year-in-Seven-Pictures.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/clarity-check/",
        destination: "/#clarity-check",
        permanent: true,
      },
      {
        source: "/terms-of-use/",
        destination: "/terms-and-conditions/",
        permanent: true,
      },
      {
        source: "/impressum/",
        destination: "/legal-note/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
