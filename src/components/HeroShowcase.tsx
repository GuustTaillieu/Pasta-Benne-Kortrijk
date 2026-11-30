import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Utensils } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import type { DaySchedule } from "@/data/pasta-benne";
import { OpenStatusBadge } from "./OpenStatusBadge";
import { SpirelliSvg } from "./SpirelliSvg";

/**
 * HeroShowcase (Versie 1: ruime hero met zwevende pastabox en inkt-illustraties).
 * Op desktop hangt het Italiaanse Open-bordje aan het logo in de navigatie.
 */
export function HeroShowcase({ schedule }: { schedule?: DaySchedule[] }) {
  return (
    <section className="relative overflow-hidden bg-cream pt-10 pb-16 sm:pt-14 sm:pb-20 lg:flex lg:min-h-[calc(80vh-4.75rem)] lg:items-center lg:py-20">
      {/* Subtiele handgetekende inkt-illustraties in de achtergrond */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <Image
          src="/images/sketches/tomato-slice.png"
          alt=""
          width={299}
          height={296}
          className="absolute -left-10 bottom-8 h-32 w-32 -rotate-12 opacity-[0.075] sm:h-40 sm:w-40"
        />
        <Image
          src="/images/sketches/basil-garlic.png"
          alt=""
          width={301}
          height={272}
          className="hidden lg:block absolute left-[43%] top-10 h-28 w-28 rotate-12 opacity-[0.08]"
        />
        <Image
          src="/images/sketches/mushroom-slice.png"
          alt=""
          width={329}
          height={284}
          className="hidden md:block absolute right-8 top-12 h-32 w-36 rotate-12 opacity-[0.075]"
        />
        <Image
          src="/images/sketches/chili-slice.png"
          alt=""
          width={304}
          height={294}
          className="hidden md:block absolute right-12 bottom-10 h-28 w-28 -rotate-12 opacity-[0.08]"
        />
        <SpirelliSvg className="hidden lg:block absolute left-[45%] bottom-10 h-14 w-32 -rotate-6 text-forest/[0.06]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Linkerkolom: Typografie & CTA */}
          <div className="lg:col-span-6 space-y-6">
            {/* Compacte pill enkel op mobiel/tablet; desktop heeft het hangend bordje aan het logo */}
            <div className="lg:hidden">
              <OpenStatusBadge variant="pill" schedule={schedule} />
            </div>

            <div className="space-y-2.5">
              <p className="font-hand text-2xl font-bold text-terracotta sm:text-3xl">
                Pastabar van Benne · Kortrijk
              </p>
              <h1 className="font-display text-[2.75rem] font-extrabold uppercase leading-[0.94] tracking-tight text-forest sm:text-6xl lg:text-[4.3rem]">
                <span className="block">Verse pasta,</span>
                <span className="block text-terracotta">
                  recht uit de doos.
                </span>
              </h1>
            </div>

            <p className="max-w-lg text-base leading-relaxed text-forest/80 sm:text-lg">
              Kies je pasta, huisgemaakte saus en verse toppings. Ter plaatse
              eten, afhalen of laten leveren.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-7 py-4 text-base font-extrabold text-forest shadow-[0_10px_25px_-8px_rgba(242,148,29,0.7)] transition-all hover:-translate-y-0.5 hover:bg-amber-hover sm:w-auto"
              >
                Bestel je pasta
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <Link
                href="/menu"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-forest/20 bg-white/65 px-6 py-3.5 text-base font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream sm:w-auto"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Bekijk het menu
              </Link>
            </div>
          </div>

          {/* Rechterkolom: Vrijstaande pastabox met Pasta Benne logo */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto flex max-w-md flex-col items-center lg:max-w-lg">
              <div className="relative z-10 w-full max-w-[460px] transition-transform duration-300 hover:-translate-y-1.5">
                <Image
                  src="/images/hero-pasta-box-branded.png"
                  alt="Open gebroken-witte Pasta Benne pastabox gevuld met spirelli, romige Mac & Cheese saus en krokant spek"
                  width={849}
                  height={768}
                  priority
                  sizes="(max-width: 1024px) 92vw, 460px"
                  className="h-auto w-full drop-shadow-[0_24px_26px_rgba(30,43,37,0.22)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
