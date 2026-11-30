import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { DietaryIconPill, DietaryLegend } from "@/components/DietaryIcons";
import { JsonLdScript } from "@/components/JsonLdScript";
import { ORDER_URL } from "@/constants/seo";
import {
  EXTRAS,
  PASTA_BASES,
  SAUCES,
  TOPPINGS,
} from "@/data/pasta-benne";
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  ROUTES,
} from "@/services/seo";

export const metadata: Metadata = buildMetadata(ROUTES[1]);

export default function MenuPage() {
  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Menu & Sauzen", path: "/menu" },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-forest/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-hand text-2xl font-bold text-terracotta sm:text-3xl">
              Vers bereid in Kortrijk
            </p>
            <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-forest sm:text-6xl">
              Menu &amp; sauzen
            </h1>
            <p className="text-base leading-relaxed text-forest/75 sm:text-lg">
              Bij Pasta Benne stel je zelf je pastabox samen in 3 eenvoudige
              stappen. Altijd rijkelijk gevuld en afgewerkt met vers geraspte
              kaas of jouw favoriete toppings.
            </p>
          </div>

          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber px-7 py-4 text-base font-extrabold text-forest shadow-sm transition-all hover:-translate-y-0.5 hover:bg-amber-hover"
          >
            Actuele prijzen &amp; bestellen
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        {/* Visuele proevertjes (echte foto's) + Iconen-legende */}
        <div className="mt-8 space-y-6">

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-forest/10 shadow-sm">
              <Image
                src="/images/pasta-boxes-overhead.jpg"
                alt="Verschillende geopende pastaboxen van Pasta Benne met scampi, kaas en spek"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-forest/10 shadow-sm">
              <Image
                src="/images/pasta-chicken-spread.jpg"
                alt="Gekruide kipreepjes en verse pastabakjes bij Pasta Benne"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stap 1: Pastasoorten */}
        <div className="mt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
              1. Kies je pasta
            </h2>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {PASTA_BASES.map((base) => (
              <div
                key={base.id}
                className="rounded-3xl border border-forest/12 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-forest">
                    {base.name}
                  </h3>
                  <div className="flex gap-1">
                    {base.icons.map((iconKey) => (
                      <DietaryIconPill key={iconKey} iconKey={iconKey} />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-forest/75">
                  {base.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stap 2: Sauzen */}
        <div className="mt-14">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
            2. Kies je huisgemaakte saus
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAUCES.map((sauce) => (
              <div
                key={sauce.id}
                className="flex flex-col justify-between rounded-3xl border border-forest/12 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ backgroundColor: sauce.accentColor }}
                      aria-hidden="true"
                    />
                    <div className="flex gap-1.5">
                      {sauce.icons.map((iconKey) => (
                        <DietaryIconPill key={iconKey} iconKey={iconKey} />
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-forest">
                    {sauce.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/75">
                    {sauce.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-forest/10 pt-3 text-xs font-semibold text-forest/65">
                  Tip: lekker met {sauce.pairingTip.toLowerCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stap 3: Toppings & Extra's */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-forest/12 bg-cream-deep/75 p-6 sm:p-8">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
              3. Toppings &amp; afwerking
            </h2>
            <p className="mt-1 text-sm text-forest/75">
              Maak jouw kom pasta extra rijkelijk met vlees, vis of veggie
              toppings.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {TOPPINGS.map((topping) => (
                <li
                  key={topping.name}
                  className="flex items-center justify-between rounded-2xl bg-white/90 px-4 py-3 text-sm font-bold text-forest"
                >
                  <span className="flex items-center gap-2">
                    {topping.name}
                  </span>
                  <DietaryIconPill iconKey={topping.icon} />
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-forest p-6 text-cream sm:p-8">
            <div>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-amber">
                Salades, desserts &amp; dranken
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                Naast pasta&apos;s kan je bij Pasta Benne ook terecht voor
                frisse salades, desserts, koude dranken en saus per liter.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {EXTRAS.map((extra) => (
                  <li key={extra} className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-cream/15 bg-forest-soft p-4">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-cream/80">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                  aria-hidden="true"
                />
                Voor actuele prijzen, dagverse specials en allergeneninformatie
                kan je meteen doorklikken naar onze bestelpagina.
              </p>
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
              >
                Bekijk actuele prijzen &amp; bestel
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <DietaryLegend className="mt-4" />
      </section>
    </>
  );
}
