import type { NextConfig } from "next";
import { basePath } from "./src/data/links";

const nextConfig: NextConfig = {
  // Página servida em /bio (itallomota.com.br/bio).
  basePath,
  // A raiz do domínio leva direto para a bio.
  async redirects() {
    return [{ source: "/", destination: basePath, basePath: false, permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
