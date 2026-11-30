import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Sparkles, Utensils } from "lucide-react";
import { BUSINESS_ADDRESS, MAPS_URL, ORDER_URL } from "@/constants/seo";
import { OpenStatusBadge } from "./OpenStatusBadge";
import { PastaBoxDecalSvg } from "./PastaBoxDecalSvg";

/**
 * HeroShowcase (Versie 1 — strakke, snelle hero).
 * Bewust losgekoppeld zodat een latere interactieve 3D/scroll-hero
 * (Versie 2) hier naadloos kan invallen.
 */
export function HeroShowcase() {
  return (
    <section className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Subtiele raamsticker-lijntekening op de achtergrond */}
      <PastaBoxDecalSvg className="pointer-events-none absolute -right-12 top-6 hidden h-80 w-80 text-amber/15 lg:block" />
      <PastaBoxDecalSvg className="pointer-events-none absolute -left-16 bottom-2 hidden h-64 w-64 -rotate-12 text-forest/6 lg:block" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Linkerkolom: Typografie & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <OpenStatusBadge />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-cream-deep px-3.5 py-1.5 text-xs font-semibold text-forest/85 transition-colors hover:bg-amber/20"
              >
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                {BUSINESS_ADDRESS.neighborhood}, Kortrijk
              </a>
            </div>

            <div className="space-y-2">
              <p className="font-hand text-2xl font-bold text-terracotta sm:text-3xl">
                Pastabar van Benne · Sinds 2025
              </p>
              <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.94] tracking-tight text-forest sm:text-7xl">
                Verse pasta,{" "}
                <span className="relative inline-block text-terracotta">
                  recht uit
                </span>{" "}
                <span className="block">de doos.</span>
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-forest/80 sm:text-lg">
              Kies jouw pasta (spirelli, volkoren of{" "}
              <strong className="font-semibold text-forest">glutenvrij</strong>),
              kies een huisgemaakte saus — zoals{" "}
              <strong className="font-semibold text-forest">
                Benne&apos;s Mac &amp; Cheese
              </strong>{" "}
              — en werk af met verse toppings. Ter plaatse eten, afhalen of
              laten leveren.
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
                className="inline-flex items-center gap-2 rounded-full border-2 border-forest/20 bg-white/60 px-6 py-3.5 text-base font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Bekijk de sauzen
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-semibold uppercase tracking-wider text-forest/65">
              <span>• Ter plaatse eten</span>
              <span>• Snel afhalen</span>
              <span>• Levering via Unipage &amp; Deliveroo</span>
            </div>
          </div>

          {/* Rechterkolom: Broken-white pastabox showcase met display-accent */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Groot editorial woordmerk achter de box */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 inset-x-0 flex justify-center select-none"
              >
                <span className="font-display text-7xl font-extrabold uppercase tracking-tighter text-forest/7 sm:text-8xl">
                  PASTA BENNE
                </span>
              </div>

              {/* Oranje cirkel-halo als knipoog naar het ronde logo */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber/22 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-forest/10 bg-[#f6ebd7] p-3 shadow-xl transition-transform duration-300 hover:-translate-y-1">
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#faf4e8]">
                  <Image
                    src="/images/hero-pasta-box.jpg"
                    alt="Open witte pastabox gevuld met spirelli in Benne's romige Mac & Cheese saus met krokant spek en gruyère"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />

                  {/* Subtiele badge op de witte box-zone */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 rounded-2xl border border-forest/10 bg-cream/92 px-4 py-3 backdrop-blur-sm">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                        Hardloper van de zaak
                      </p>
                      <p className="font-display text-lg font-extrabold uppercase tracking-tight text-forest">
                        Benne&apos;s Mac &amp; Cheese
                      </p>
                    </div>
                    <a
                      href={ORDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-forest px-3.5 py-2 text-xs font-bold text-cream transition-colors hover:bg-terracotta"
                    >
                      Bestel
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Handgeschreven sticker-accent */}
              <div className="absolute -bottom-3 -left-2 hidden rotate-[-4deg] rounded-2xl border-2 border-forest bg-amber px-4 py-2 shadow-md sm:flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-forest" aria-hidden="true" />
                <span className="font-hand text-xl font-bold text-forest">
                  Ook glutenvrij &amp; volkoren!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
