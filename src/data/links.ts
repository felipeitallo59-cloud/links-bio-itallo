/**
 * Todo o conteúdo da página fica aqui.
 * Para adicionar, remover ou reordenar um link, edite só este arquivo.
 */

/**
 * A página é publicada em itallomota.com.br/bio.
 * Todo arquivo de public/ precisa deste prefixo (o next.config também o usa).
 */
export const basePath = "/bio";

export const profile = {
  name: "Itallo Mota",
  topics: ["Negócios", "Hábitos", "Finanças", "Fé"],
  headline: "Compartilho tudo o que aprendo no caminho.",
  /** Usada na prévia de compartilhamento (WhatsApp, redes). */
  photo: `${basePath}/itallo.jpg`,
  siteUrl: "https://itallomota.com.br",
  /** Título da aba e do resultado no Google: o nome vem primeiro (busca pelo nome). */
  seoTitle: "Itallo Mota | Negócios, Hábitos, Finanças e Fé",
  /** Meta description (~150 caracteres), fiel ao conteúdo da página. */
  description:
    "Site oficial de Itallo Mota, empreendedor de Caruaru (PE) e sócio do Grupo Mota. Negócios, hábitos, finanças e fé, com todos os canais em um só lugar.",
  /** Fatos verificados, informados pelo próprio Itallo. */
  jobTitle: "Sócio do Grupo Mota",
  occupation: "Empreendedor",
  city: "Caruaru",
  region: "PE",
  /** Resposta direta da seção "Sobre" (visível na página e lida por buscadores e IAs). */
  about:
    "Itallo Mota é empreendedor de Caruaru, em Pernambuco, e sócio do Grupo Mota. Ele compartilha o que aprende sobre negócios, hábitos, finanças e fé no YouTube, no Instagram, no LinkedIn, no TikTok, no Threads e no Facebook, todos reunidos nesta página.",
};

/** Endereço público e canônico desta página. */
export const pageUrl = `${profile.siteUrl}${basePath}`;

export type Network =
  | "youtube"
  | "instagram"
  | "linkedin"
  | "tiktok"
  | "threads"
  | "facebook";

export type SocialLink = {
  network: Network;
  label: string;
  handle: string;
  blurb: string;
  cta: string;
  href: string;
};

export type FooterLink = Pick<SocialLink, "network" | "label" | "handle" | "href">;

export type Banner = {
  event: string;
  eyebrow: string;
  title: string;
  text?: string;
  cta: string;
  icon: "youtube" | "arrow";
  href: string;
  photo: string;
  theme: "dark" | "light";
};

/** Banner principal, no topo, com a foto. */
export const hero: Banner = {
  event: "hero_youtube",
  eyebrow: profile.topics.join(" · "),
  title: profile.headline,
  cta: "Assistir no YouTube",
  icon: "youtube",
  href: "https://www.youtube.com/@itallomota1?sub_confirmation=1",
  photo: `${basePath}/itallo-evento.jpg`,
  theme: "dark",
};

/**
 * Banner de vagas, no estilo do topo de vagas.cppem.com.br/carreiras:
 * azul do Grupo Mota, foto da equipe ao fundo e o símbolo do grupo.
 */
export const jobs = {
  event: "vagas_grupo_mota",
  eyebrow: "Carreiras",
  title: "Faça parte do",
  highlight: "nosso time",
  cta: "Ver vagas abertas",
  href: "https://vagas.cppem.com.br/carreiras",
  photo: `${basePath}/grupo-equipe.jpg`,
  symbol: `${basePath}/grupo-simbolo.svg`,
};

/** Assinatura do grupo no rodapé (logo branca com fundo transparente). */
export const group = {
  name: "Grupo Mota",
  logo: `${basePath}/grupo-mota.png`,
  logoWidth: 873,
  logoHeight: 225,
};

/** Cards grandes da página. A ordem aqui é a ordem na página. */
export const socials: SocialLink[] = [
  {
    network: "instagram",
    label: "Instagram",
    handle: "@itallomota1",
    blurb: "Bastidores e conteúdo do dia a dia",
    cta: "Seguir",
    href: "https://www.instagram.com/itallomota1",
  },
  {
    network: "linkedin",
    label: "LinkedIn",
    handle: "in/itallomota1",
    blurb: "Carreira, negócios e conexões profissionais",
    cta: "Conectar",
    href: "https://www.linkedin.com/in/itallomota1",
  },
];

/** Redes que aparecem só como ícones no rodapé. */
export const footerSocials: FooterLink[] = [
  {
    network: "youtube",
    label: "YouTube",
    handle: "@itallomota1",
    href: "https://www.youtube.com/@itallomota1?sub_confirmation=1",
  },
  {
    network: "tiktok",
    label: "TikTok",
    handle: "@itallo.mota1",
    href: "https://www.tiktok.com/@itallo.mota1",
  },
  {
    network: "threads",
    label: "Threads",
    handle: "@itallomota1",
    href: "https://www.threads.com/@itallomota1",
  },
  {
    network: "facebook",
    label: "Facebook",
    handle: "Itallo Mota",
    href: "https://www.facebook.com/profile.php?id=100091955285228",
  },
];
