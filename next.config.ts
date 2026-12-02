import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { createMDX } from "fumadocs-mdx/next"

const withNextIntl = createNextIntlPlugin();
const withMDX = createMDX()

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  reactCompiler: true,

  /* Erase This on Production */
  images: { remotePatterns: [{ protocol: "https", hostname: "placehold.co" }] }
};

export default withMDX(withNextIntl(nextConfig));
