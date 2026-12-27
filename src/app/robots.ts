import type { MetadataRoute } from "next";
import { profile } from "@/data/links";

/**
 * Servido em /bio/robots.txt e, pelo rewrite do next.config, em /robots.txt
 * (os rastreadores só leem o robots.txt da raiz do domínio).
 *
 * Os rastreadores de busca de IA ficam liberados de propósito: um grupo
 * específico não herda o "*", então cada um repete as regras.
 * Treino de modelos (GPTBot, ClaudeBot, Google-Extended...) não é tratado
 * aqui: é uma decisão do dono do site.
 */
export default function robots(): MetadataRoute.Robots {
  const searchBots = ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"];
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...searchBots.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${profile.siteUrl}/sitemap.xml`,
  };
}
