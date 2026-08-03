import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Every route becomes dir/index.html instead of dir.html + a same-named
  // dir/ of RSC payloads — avoids ambiguous file/directory collisions on
  // static hosts (GitHub Pages included) that don't do extensionless
  // ".html" fallback resolution.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
