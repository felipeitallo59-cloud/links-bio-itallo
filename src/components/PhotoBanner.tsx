import Image from "next/image";
import { FaArrowRight, FaYoutube } from "react-icons/fa6";
import type { Banner } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

const icons = { youtube: FaYoutube, arrow: FaArrowRight };

const themes = {
  /** Fundo preto com detalhes dourados. */
  dark: {
    card: "bg-[#0d0c0b] ring-[#c9a86a]/40 hover:ring-[#c9a86a]/80",
    fade: "from-black/50",
    eyebrow: "text-[#d8b878]",
    title: "text-white",
    text: "text-white/80",
  },
  /** Fundo creme, como os banners claros do modelo de referência. */
  light: {
    card: "bg-[linear-gradient(120deg,#f7f1e6_0%,#efe4cf_100%)] ring-[#c9a86a]/60 hover:ring-[#a8823f]",
    fade: "from-[#3a2a10]/25",
    eyebrow: "text-[#9a7330]",
    title: "text-[#1d1608]",
    text: "text-[#4a3d28]",
  },
};

/** Banner com foto à direita, texto e botão à esquerda. */
export function PhotoBanner({
  banner,
  preload = false,
}: {
  banner: Banner;
  preload?: boolean;
}) {
  const t = themes[banner.theme];
  const Icon = icons[banner.icon];

  return (
    <TrackedLink
      href={banner.href}
      event={banner.event}
      aria-label={`${banner.title} ${banner.cta}`}
      className={`group relative block h-[240px] overflow-hidden rounded-3xl shadow-[0_18px_40px_-14px_rgba(0,0,0,.85)] ring-1 transition duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[280px] md:h-[320px] ${t.card}`}
    >
      <div className="absolute inset-y-0 right-0 w-[60%] md:w-[46%] [mask-image:linear-gradient(to_right,transparent_0%,black_40%)]">
        <Image
          src={banner.photo}
          alt=""
          fill
          preload={preload}
          sizes="(min-width: 768px) 460px, 60vw"
          className="object-cover object-[center_15%] transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div
        className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${t.fade}`}
      />

      <div className="relative flex h-full max-w-[64%] flex-col justify-center p-5 sm:max-w-[58%] sm:p-8">
        <p
          className={`text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs ${t.eyebrow}`}
        >
          {banner.eyebrow}
        </p>
        <p
          className={`mt-2.5 text-pretty text-[23px] font-extrabold leading-[1.08] tracking-tight sm:text-[32px] ${t.title}`}
        >
          {banner.title}
        </p>
        {banner.text && (
          <p
            className={`mt-2 text-pretty text-[13px] leading-snug sm:text-[15px] ${t.text}`}
          >
            {banner.text}
          </p>
        )}
        <span className="mt-4 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#f0d391] to-[#c9a35b] px-3.5 py-2 text-[11.5px] font-extrabold uppercase tracking-wide text-[#1a1408] shadow-[0_6px_18px_-6px_rgba(201,163,91,.8)] transition group-hover:brightness-110 sm:text-sm">
          {banner.icon === "youtube" && <Icon aria-hidden className="size-4" />}
          {banner.cta}
          {banner.icon === "arrow" && <Icon aria-hidden className="size-3" />}
        </span>
      </div>
    </TrackedLink>
  );
}
