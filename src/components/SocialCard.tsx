import { FaArrowRight } from "react-icons/fa6";
import type { Network, SocialLink } from "@/data/links";
import { NetworkIcon } from "./NetworkIcon";
import { TrackedLink } from "./TrackedLink";

/** Fundo de cada card, nas cores da rede (escurecidas para o texto branco ler bem). */
const backgrounds: Record<Network, string> = {
  youtube: "linear-gradient(135deg, #e0002b 0%, #8a001c 60%, #4a000f 100%)",
  instagram:
    "linear-gradient(135deg, #f58529 0%, #dd2a7b 40%, #8134af 75%, #4f3bb0 100%)",
  linkedin: "linear-gradient(135deg, #0a66c2 0%, #074a8e 55%, #042a52 100%)",
  tiktok:
    "radial-gradient(120% 140% at 100% 0%, rgba(37,244,238,.28) 0%, transparent 45%), radial-gradient(120% 140% at 100% 100%, rgba(254,44,85,.32) 0%, transparent 50%), #0b0b0d",
  threads: "linear-gradient(135deg, #3a3a3c 0%, #1c1c1e 55%, #0a0a0a 100%)",
  facebook: "linear-gradient(135deg, #1877f2 0%, #0f55b8 55%, #082f6b 100%)",
};

/** Cor do texto do botão, combinando com a rede. */
const ctaText: Record<Network, string> = {
  youtube: "#c4001f",
  instagram: "#b5246d",
  linkedin: "#0a66c2",
  tiktok: "#0b0b0d",
  threads: "#0a0a0a",
  facebook: "#1458c9",
};

export function SocialCard({ link }: { link: SocialLink }) {
  return (
    <TrackedLink
      href={link.href}
      event={link.network}
      aria-label={`${link.label}: ${link.handle}. ${link.cta}`}
      className="group relative flex min-h-[118px] overflow-hidden rounded-2xl p-5 text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,.7)] ring-1 ring-white/10 transition duration-200 hover:-translate-y-0.5 hover:ring-white/30 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      style={{ background: backgrounds[link.network] }}
    >
      {/* Ícone grande ao fundo, no lugar da "foto" dos banners */}
      <NetworkIcon
        network={link.network}
        className="pointer-events-none absolute -right-5 top-1/2 size-36 -translate-y-1/2 rotate-[-8deg] text-white/[0.12] transition duration-300 group-hover:rotate-0 group-hover:text-white/[0.18]"
      />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-white/15 ring-1 ring-white/20 backdrop-blur-sm">
            <NetworkIcon network={link.network} className="size-[18px]" />
          </span>
          <div className="leading-tight">
            <p className="text-[17px] font-extrabold tracking-tight">
              {link.label}
            </p>
            <p className="text-[13px] font-medium text-white/75">
              {link.handle}
            </p>
          </div>
        </div>

        <p className="mt-3 max-w-[78%] text-pretty text-[14px] leading-snug text-white/90">
          {link.blurb}
        </p>

        <span
          className="mt-3.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-extrabold uppercase tracking-wide shadow-sm transition group-hover:gap-2.5"
          style={{ color: ctaText[link.network] }}
        >
          {link.cta}
          <FaArrowRight aria-hidden className="size-3" />
        </span>
      </div>
    </TrackedLink>
  );
}
