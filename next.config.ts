import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async headers() {
    return [
      {
        // The worksheet PDF is reached only through its hidden download page; keep it out of search results.
        // "inline" lets browsers show it in the tab; the file name is used when a reader saves it.
        source: "/downloads/SparkLifeLab-Your-Year-in-Seven-Pictures.pdf",
        headers: [
          { key: "X-Robots-Tag", value: "noindex" },
          { key: "Content-Disposition", value: 'inline; filename="SparkLifeLab-Your-Year-in-Seven-Pictures.pdf"' },
        ],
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
