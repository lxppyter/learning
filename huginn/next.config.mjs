import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site: `next build` writes plain HTML, CSS and JS to `out/`.
  output: "export",
  // Published on GitHub Pages at lxppyter.github.io/huginn, so every link
  // and asset path starts with /huginn.
  basePath: "/learning/huginn",
  // The search box needs the base path to load the Pagefind index.
  env: { NEXT_PUBLIC_BASE_PATH: "/learning/huginn" },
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
