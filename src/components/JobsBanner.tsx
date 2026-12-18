import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import { jobs } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

/** Banner de vagas com a identidade do Grupo Mota (azul, dourado, foto da equipe). */
export function JobsBanner() {
  return (
    <TrackedLink
      href={jobs.href}
      event={jobs.event}
      aria-label={`${jobs.title} ${jobs.highlight}: ${jobs.cta}`}
      className="group relative isolate block overflow-hidden rounded-3xl bg-[#081b40] shadow-[0_18px_40px_-14px_rgba(0,0,0,.85)] ring-1 ring-white/10 transition duration-200 hover:ring-[#fbbf2a]/50 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <Image
        src={jobs.photo}
        alt=""
        fill
        sizes="(min-width: 768px) 1000px, 100vw"
        className="-z-20 object-cover opacity-25 transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050f2b]/85 via-[#050f2b]/80 to-[#050f2b]" />
      {/* Símbolo do grupo em vetor (SVG): nítido em qualquer tela. */}
      <Image
        src={jobs.symbol}
        alt=""
        width={3000}
        height={3000}
        unoptimized
        className="pointer-events-none absolute right-4 top-1/2 -z-10 h-[72%] w-auto -translate-y-1/2 opacity-[0.13] sm:right-8 md:right-14 md:h-[78%]"
      />

      <div className="flex min-h-[240px] flex-col justify-center p-6 sm:min-h-[280px] sm:p-9 md:min-h-[320px] md:p-12">
        <p className="font-poppins text-[11px] font-medium uppercase tracking-[0.25em] text-[#fcd34d]">
          {jobs.eyebrow}
        </p>
        <p className="mt-3 font-poppins text-[32px] font-semibold leading-[1.05] text-white sm:text-[44px] md:text-[56px]">
          {jobs.title} <span className="text-[#fbbf2a]">{jobs.highlight}</span>
        </p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#fcd34d] to-[#f0a818] px-5 py-3 font-poppins text-sm font-semibold text-[#1a1408] shadow-[0_8px_22px_-8px_rgba(251,191,42,.8)] transition group-hover:brightness-110">
          {jobs.cta}
          <FaArrowRight aria-hidden className="size-3" />
        </span>
      </div>
    </TrackedLink>
  );
}
