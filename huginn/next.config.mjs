import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site: `next build` writes plain HTML, CSS and JS to `out/`.
  // Huginn runs locally at the site root, so there is no basePath.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Keep generated editor-assistant files out of the project.
  agentRules: false,
  experimental: { agentUpgrade: false, agentFeedback: false },
  // Lessons are MDX pages.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Not supported together with `output: "export"` in this Next.js version.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

// remark-gfm adds Markdown tables. Turbopack needs the plugin name as a string.
const withMDX = createMDX({ options: { remarkPlugins: ["remark-gfm"] } });

export default withMDX(nextConfig);
