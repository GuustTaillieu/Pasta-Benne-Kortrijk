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
 * HeroShowcase (Versie 1: strakke hero met zwevende, gebrande pastabox).
 * Opgebouwd zodat Versie 2 (interactieve 3D/scroll-animatie) hier later
 * rechtstreeks kan invallen.
 */
export function HeroShowcase() {
  return (
    <section className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-14 sm:pb-24">
      {/* Subtiele vector-accenten (Tabler MIT) in de achtergrond */}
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
              <h1 className="font-display text-[2.75rem] font-extrabold uppercase leading-[0.94] tracking-tight text-forest sm:text-6xl lg:text-[4.1rem]">
                <span className="block">Verse pasta,</span>
                <span className="block text-terracotta">recht uit de doos.</span>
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
              <div className="relative z-10 w-full max-w-[440px] transition-transform duration-300 hover:-translate-y-1.5">
                <Image
                  src="/images/hero-pasta-box-branded.png"
                  alt="Open gebroken-witte Pasta Benne pastabox gevuld met spirelli, romige Mac & Cheese saus en krokant spek"
                  width={849}
                  height={768}
                  priority
                  sizes="(max-width: 1024px) 92vw, 440px"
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
