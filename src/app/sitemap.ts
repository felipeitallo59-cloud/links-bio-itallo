import type { MetadataRoute } from "next";
import { pageUrl } from "@/data/links";

/** Só a página real e canônica. Sem lastModified: não há data confiável a informar. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: pageUrl }];
}
