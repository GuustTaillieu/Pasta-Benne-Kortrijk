import Image from "next/image";
import Link from "next/link";
import {
  IconBowl,
  IconCheese,
  IconLeaf,
  IconPepper,
  IconToolsKitchen2,
  IconWheat,
} from "@tabler/icons-react";
import { ArrowUpRight, Utensils } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import { OpenStatusBadge } from "./OpenStatusBadge";

/**
 * HeroShowcase (Versie 1: strakke hero met zwevende pastabox).
 * Opgebouwd zodat Versie 2 (interactieve 3D/scroll-animatie) hier later
 * rechtstreeks kan invallen.
 */
export function HeroShowcase() {
  return (
    <section className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-14 sm:pb-24">
      {/* Subtiele professionele vector-accenten (Tabler MIT) in de achtergrond */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden text-forest/[0.055]"
      >
        <IconToolsKitchen2
          className="absolute -left-6 top-10 h-32 w-32 -rotate-12"
          stroke={1.2}
        />
        <IconLeaf
          className="hidden lg:block absolute left-[44%] top-8 h-20 w-20 rotate-12 text-amber/20"
          stroke={1.3}
        />
        <IconCheese
          className="hidden lg:block absolute right-8 top-12 h-28 w-28 rotate-12"
          stroke={1.2}
        />
        <IconPepper
          className="hidden md:block absolute right-14 bottom-12 h-24 w-24 -rotate-12 text-terracotta/15"
          stroke={1.2}
        />
        <IconWheat
          className="hidden lg:block absolute left-10 bottom-8 h-24 w-24 rotate-12"
          stroke={1.2}
        />
        <IconBowl
          className="hidden md:block absolute left-[48%] bottom-6 h-20 w-20 -rotate-6"
          stroke={1.2}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Linkerkolom: Typografie & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <OpenStatusBadge />
            </div>

            <div className="space-y-2">
              <p className="font-hand text-2xl font-bold text-terracotta sm:text-3xl">
                Pastabar van Benne · Kortrijk
              </p>
              <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-forest sm:text-7xl">
                Verse pasta,{" "}
                <span className="text-terracotta">recht uit</span>{" "}
                <span className="block">de doos.</span>
              </h1>
            </div>

            <p className="max-w-lg text-base leading-relaxed text-forest/80 sm:text-lg">
              Kies je pasta, huisgemaakte saus en verse toppings. Ter plaatse
              eten, afhalen of laten leveren.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber px-7 py-4 text-base font-extrabold text-forest shadow-[0_10px_25px_-8px_rgba(242,148,29,0.7)] transition-all hover:-translate-y-0.5 hover:bg-amber-hover"
              >
                Bestel je pasta
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border-2 border-forest/20 bg-white/65 px-6 py-3.5 text-base font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Bekijk de sauzen
              </Link>
            </div>
          </div>

          {/* Rechterkolom: Vrijstaande pastabox met groot woordmerk erachter */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto flex max-w-lg flex-col items-center">
              {/* Groot display-woordmerk zichtbaar achter de zwevende doos */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-2 flex flex-col items-center leading-[0.82] select-none"
              >
                <span className="font-display text-[5.5rem] font-extrabold uppercase tracking-tighter text-amber/30 sm:text-[7.5rem]">
                  PASTA
                </span>
                <span className="font-display text-[5.5rem] font-extrabold uppercase tracking-tighter text-forest/12 sm:text-[7.5rem]">
                  BENNE
                </span>
              </div>

              {/* Vrijstaande pastabox zonder kader */}
              <div className="relative z-10 mt-6 w-full max-w-[440px] transition-transform duration-300 hover:-translate-y-1.5">
                <Image
                  src="/images/hero-pasta-box-cutout.png"
                  alt="Open gebroken-witte pastabox gevuld met spirelli in Benne's Mac & Cheese saus met krokant spek"
                  width={849}
                  height={768}
                  priority
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className="h-auto w-full drop-shadow-[0_24px_26px_rgba(30,43,37,0.22)]"
                />
              </div>

              {/* Handgeschreven accent onder/naast de box */}
              <div className="relative z-20 -mt-3 flex items-center gap-3">
                <span className="-rotate-2 rounded-full border-2 border-forest bg-amber px-4 py-1.5 font-hand text-xl font-bold text-forest shadow-sm">
                  Spirelli · Volkoren · Glutenvrij
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
