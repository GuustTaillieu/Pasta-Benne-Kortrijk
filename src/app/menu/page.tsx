import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DietaryIconPill, DietaryLegend } from "@/components/DietaryIcons";
import { JsonLdScript } from "@/components/JsonLdScript";
import { ORDER_URL } from "@/constants/seo";
import {
  EXTRAS,
  PASTA_BASES,
  SAUCES,
  TOPPINGS,
  type PastaOption,
  type SauceOption,
} from "@/data/pasta-benne";
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  ROUTES,
} from "@/services/seo";

export const metadata: Metadata = buildMetadata(ROUTES[1]);

const PASTA_SKETCH: Record<
  PastaOption["id"],
  { src: string; width: number; height: number; className: string }
> = {
  spirelli: {
    src: "/images/sketches/spirelli-classic.png",
    width: 620,
    height: 576,
    className:
      "pointer-events-none absolute -bottom-3 -right-2 h-24 w-28 -rotate-6 object-contain opacity-35 select-none",
  },
  volkoren: {
    src: "/images/sketches/spirelli-volkoren.png",
    width: 620,
    height: 576,
    className:
      "pointer-events-none absolute -bottom-3 -right-2 h-24 w-28 -rotate-6 object-contain opacity-35 select-none",
  },
  glutenvrij: {
    src: "/images/sketches/glutenfree-wheat.png",
    width: 505,
    height: 612,
    className:
      "pointer-events-none absolute -bottom-2 -right-2 h-24 w-20 object-contain opacity-[0.16] select-none",
  },
};

function PastaCardWatermark({ id }: { id: PastaOption["id"] }) {
  const sketch = PASTA_SKETCH[id];
  return (
    <Image
      src={sketch.src}
      alt=""
      width={sketch.width}
      height={sketch.height}
      aria-hidden="true"
      className={sketch.className}
    />
  );
}

const SAUCE_SKETCH: Record<
  SauceOption["id"],
  { src: string; width: number; height: number }
> = {
  "mac-and-cheese": {
    src: "/images/sketches/cheese-wedge.png",
    width: 302,
    height: 290,
  },
  bolognese: {
    src: "/images/sketches/tomato-slice.png",
    width: 299,
    height: 296,
  },
  champignonroom: {
    src: "/images/sketches/mushroom-slice.png",
    width: 329,
    height: 284,
  },
  arrabbiata: {
    src: "/images/sketches/chili-slice.png",
    width: 304,
    height: 294,
  },
  curry: {
    src: "/images/sketches/curry-spices.png",
    width: 313,
    height: 335,
  },
  kaassaus: {
    src: "/images/sketches/cheese-wedge.png",
    width: 302,
    height: 290,
  },
};

function SauceCardWatermark({ id }: { id: SauceOption["id"] }) {
  const sketch = SAUCE_SKETCH[id];
  return (
    <Image
      src={sketch.src}
      alt=""
      width={sketch.width}
      height={sketch.height}
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-3 -right-2 h-24 w-24 object-contain opacity-[0.15] select-none"
    />
  );
}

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
              stappen. Altijd rijkelijk gevuld en optioneel afgewerkt met verse
              toppings.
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

        {/* Visuele proevertjes (echte foto's) */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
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

        {/* Stap 1: Pastasoorten */}
        <div className="mt-12">
          <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
            1. Kies je pasta
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {PASTA_BASES.map((base) => (
              <div
                key={base.id}
                className="relative min-h-[150px] overflow-hidden rounded-3xl border border-forest/12 bg-white p-6 shadow-sm"
              >
                <PastaCardWatermark id={base.id} />
                <h3 className="relative font-display text-2xl font-extrabold uppercase tracking-tight text-forest">
                  {base.name}
                </h3>
                <p className="relative mt-2 pr-16 text-sm leading-relaxed text-forest/75">
                  {base.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stap 2: Sauzen */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
              2. Kies je huisgemaakte saus
            </h2>
            <p className="font-hand text-xl font-bold text-terracotta">
              Al onze sauzen worden puur en vegetarisch bereid
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAUCES.map((sauce) => (
              <div
                key={sauce.id}
                className="relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-3xl border border-forest/12 bg-white p-6 shadow-sm"
              >
                <SauceCardWatermark id={sauce.id} />
                <div className="relative">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-forest">
                      {sauce.name}
                    </h3>
                    {sauce.id === "mac-and-cheese" && (
                      <span className="font-hand text-lg font-bold leading-none text-terracotta">
                        Favoriet van Benne
                      </span>
                    )}
                    {sauce.id === "arrabbiata" && (
                      <span className="font-hand text-lg font-bold leading-none text-terracotta">
                        Extra pit
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 pr-16 text-sm leading-relaxed text-forest/75">
                    {sauce.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stap 3: Toppings & Extra's */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-3xl border border-forest/12 bg-cream-deep/75 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
                3. Toppings &amp; afwerking
              </h2>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest/70">
                Optioneel
              </span>
            </div>
            <p className="mt-1 text-sm text-forest/75">
              Maak jouw kom pasta extra rijkelijk met vlees, vis of veggie
              toppings naar keuze.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {TOPPINGS.map((topping) => (
                <li
                  key={topping.name}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-forest/8 bg-white/95 px-4 py-3.5 shadow-[0_2px_8px_-4px_rgba(30,43,37,0.08)]"
                >
                  <span className="text-sm font-bold text-forest">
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
                      className="h-2 w-2 shrink-0 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <p className="text-xs leading-relaxed text-cream/70">
                Voor actuele prijzen, dagverse specials en allergeneninformatie
                kan je meteen doorklikken naar onze bestelpagina.
              </p>
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
              >
                Bekijk actuele prijzen &amp; bestel
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <DietaryLegend
          keys={["meat", "fish", "veggie"]}
          className="mt-6"
        />
      </section>
    </>
  );
}
