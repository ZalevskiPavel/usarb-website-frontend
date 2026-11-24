import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  reactCompiler: true,

  /* Erase This on Production */
  images: { remotePatterns: [{ protocol: "https", hostname: "placehold.co" }] }
};

export default withNextIntl(nextConfig);
