import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `next build` writes plain HTML/CSS/JS to `out/`.
  output: "export",
  // Published on GitHub Pages at lxppyter.github.io/argus-panoptes, so every
  // link and asset path starts with /argus-panoptes.
  basePath: "/learning/argus-panoptes",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
