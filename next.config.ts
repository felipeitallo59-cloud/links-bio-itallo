import type { NextConfig } from "next";
import { basePath } from "./src/data/links";

const nextConfig: NextConfig = {
  // Página servida em /bio (itallomota.com.br/bio).
  basePath,
  // A raiz do domínio leva direto para a bio.
  async redirects() {
    return [
      { source: "/", destination: basePath, basePath: false, permanent: false },
      // robots.txt e sitemap.xml só valem na raiz do domínio; os rastreadores seguem o redirect.
      ...["robots.txt", "sitemap.xml"].map((file) => ({
        source: `/${file}`,
        destination: `${basePath}/${file}`,
        basePath: false as const,
        permanent: false,
      })),
    ];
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
