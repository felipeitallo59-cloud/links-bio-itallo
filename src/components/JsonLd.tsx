import { footerSocials, group, pageUrl, profile, socials } from "@/data/links";

/** Perfis oficiais, sem parâmetros de rastreio (ex.: ?sub_confirmation=1). */
const sameAs = [...socials, ...footerSocials].map(({ href }) => {
  const url = new URL(href);
  if (!url.pathname.endsWith("profile.php")) url.search = "";
  return url.toString();
});

const ids = {
  person: `${profile.siteUrl}/#itallo-mota`,
  site: `${profile.siteUrl}/#website`,
  page: `${pageUrl}#webpage`,
};

/**
 * Dados estruturados da página: quem é a pessoa, o site e a página, ligados por @id.
 * Só entram fatos que estão no conteúdo visível (nome, temas e perfis oficiais).
 */
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": ids.person,
      name: profile.name,
      url: pageUrl,
      image: `${profile.siteUrl}${profile.photo}`,
      description: profile.about,
      jobTitle: profile.jobTitle,
      hasOccupation: { "@type": "Occupation", name: profile.occupation },
      worksFor: { "@type": "Organization", name: group.name },
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.city,
          addressRegion: profile.region,
          addressCountry: "BR",
        },
      },
      knowsAbout: profile.topics,
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": ids.site,
      name: profile.name,
      url: profile.siteUrl,
      inLanguage: "pt-BR",
      publisher: { "@id": ids.person },
    },
    {
      "@type": "ProfilePage",
      "@id": ids.page,
      url: pageUrl,
      name: profile.seoTitle,
      description: profile.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": ids.site },
      about: { "@id": ids.person },
      mainEntity: { "@id": ids.person },
      primaryImageOfPage: `${profile.siteUrl}${profile.photo}`,
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
