import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake, MapPin, Quote, Sparkles } from "lucide-react";
import { JsonLdScript } from "@/components/JsonLdScript";
import {
  BUSINESS_ADDRESS,
  MAPS_URL,
  ORDER_URL,
} from "@/constants/seo";
import { BENNE_QUOTE, STORY_MILESTONES } from "@/data/pasta-benne";
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  ROUTES,
} from "@/services/seo";

export const metadata: Metadata = buildMetadata(ROUTES[2]);

export default function OverOnsPage() {
  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Over Benne", path: "/over-ons" },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-hand text-2xl font-bold text-terracotta sm:text-3xl">
              Het gezicht achter de pastabar
            </p>
            <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-forest sm:text-6xl">
              Van broodjeszaak naar Pasta Benne.
            </h1>
            <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
              In de {BUSINESS_ADDRESS.neighborhood} in Kortrijk kent bijna
              iedereen Benjamin &ldquo;Benne&rdquo; Reynaert nog van{" "}
              <em>Benne&apos;s Broodjes</em>. De zaak draaide op volle toeren,
              maar na jaren van vroege ochtenden en eindeloze shiften koos Benne
              bewust voor een frisse start.
            </p>
            <p className="text-base leading-relaxed text-forest/80 sm:text-lg">
              Op 1 december 2025 gingen de deuren aan de{" "}
              <strong>{BUSINESS_ADDRESS.streetAddress}</strong> opnieuw open —
              dit keer als <strong>Pasta Benne</strong>. Een efficiënter
              concept met één doel: elke dag topkwaliteit pasta serveren én weer
              tijd hebben voor een echt klapke met de klanten.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
              >
                Bestel bij Benne
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3.5 text-sm font-bold text-forest transition-colors hover:border-forest"
              >
                Bekijk het menu
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-md sm:translate-y-4">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/benne-storefront.jpg"
                    alt="Benne voor de gevel van Pasta Benne"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-between gap-4">
                <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-md">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/benne-night.jpg"
                      alt="Pasta Benne bij avond in Kortrijk"
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="rounded-3xl bg-forest p-5 text-cream">
                  <HeartHandshake
                    className="h-6 w-6 text-amber"
                    aria-hidden="true"
                  />
                  <p className="mt-2 font-display text-xl font-bold uppercase tracking-tight">
                    Kleinschalig &amp; persoonlijk
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-cream/75">
                    Binnen is het knus en gezellig — schuif aan voor een snelle
                    lunch of haal je box warm af voor thuis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tijdlijn */}
      <section className="border-y border-forest/10 bg-cream-deep/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="font-hand text-2xl font-bold text-terracotta">
              Het parcours
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-forest">
              Hoe het allemaal begon
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STORY_MILESTONES.map((step) => (
              <div
                key={step.period}
                className="rounded-3xl border border-forest/10 bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-amber/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-forest">
                  {step.period}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold uppercase tracking-tight text-forest">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/75">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote + Locatie */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-8 rounded-[2rem] bg-forest p-8 text-cream sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-4">
            <Quote className="h-8 w-8 text-amber" aria-hidden="true" />
            <p className="font-hand text-3xl leading-snug text-cream sm:text-4xl">
              &ldquo;{BENNE_QUOTE.dialect}&rdquo;
            </p>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber">
              — {BENNE_QUOTE.attribution}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-5 py-3.5 text-sm font-bold text-cream transition-colors hover:border-amber hover:text-amber"
            >
              <MapPin className="h-4 w-4 text-amber" aria-hidden="true" />
              Route naar nr. 63
            </a>
            <a
              href={ORDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Bestel via Unipage
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
