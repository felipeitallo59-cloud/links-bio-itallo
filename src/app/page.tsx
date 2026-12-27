import Image from "next/image";
import { JobsBanner } from "@/components/JobsBanner";
import { JsonLd } from "@/components/JsonLd";
import { NetworkIcon } from "@/components/NetworkIcon";
import { PhotoBanner } from "@/components/PhotoBanner";
import { SocialCard } from "@/components/SocialCard";
import { TrackedLink } from "@/components/TrackedLink";
import {
  footerSocials,
  group,
  hero,
  profile,
  socials,
} from "@/data/links";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd />
      {/* Cabeçalho preto com a assinatura, como no modelo de referência */}
      <header className="bg-black px-4 pb-1 pt-2.5 text-center">
        <h1 className="font-signature text-[34px] leading-none text-white sm:text-[38px]">
          {profile.name}
        </h1>
      </header>

      <main className="flex-1 bg-[linear-gradient(0deg,#5f5951_0%,#2a2723_38%,#090807_72%,#000_100%)] px-4 pb-14 pt-6 sm:px-6 sm:pt-10">
        <div className="mx-auto grid w-full max-w-[440px] gap-4 md:max-w-[1000px] md:grid-cols-2 md:gap-5">
          <div className="rise md:col-span-2">
            <PhotoBanner banner={hero} preload />
          </div>

          {socials.map((link, i) => (
            <div
              key={link.network}
              className="rise"
              style={{ animationDelay: `${80 + i * 60}ms` }}
            >
              <SocialCard link={link} />
            </div>
          ))}

          <div
            className="rise md:col-span-2"
            style={{ animationDelay: `${80 + socials.length * 60}ms` }}
          >
            <JobsBanner />
          </div>
        </div>
      </main>

      <footer className="bg-black px-4 pb-8 pt-10 text-center">
        {/* Texto em HTML puro: é o que buscadores e IAs leem para saber quem é a pessoa. */}
        <section aria-labelledby="sobre" className="mx-auto mb-9 max-w-[440px]">
          <h2 id="sobre" className="text-sm font-bold text-white/80">
            {`Sobre ${profile.name}`}
          </h2>
          <p className="mt-2 text-pretty text-[13px] leading-relaxed text-white/55">
            {profile.about}
          </p>
        </section>
        <nav aria-label="Outras redes" className="flex justify-center gap-4">
          {footerSocials.map((link) => (
            <TrackedLink
              key={link.network}
              href={link.href}
              event={`footer_${link.network}`}
              aria-label={`${link.label}: ${link.handle}`}
              title={link.label}
              className="grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white hover:text-black active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <NetworkIcon network={link.network} className="size-5" />
            </TrackedLink>
          ))}
        </nav>
        <Image
          src={group.logo}
          alt={`${group.name}: educação, tecnologia, inovação`}
          width={group.logoWidth}
          height={group.logoHeight}
          sizes="230px"
          className="mx-auto mt-10 h-auto w-[230px]"
        />
        <p className="mt-5 text-xs text-white/45">
          © {group.name} · Todos os direitos reservados
        </p>
      </footer>
    </div>
  );
}
