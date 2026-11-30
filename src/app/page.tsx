import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Quote,
} from "lucide-react";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { HeroShowcase } from "@/components/HeroShowcase";
import { SauceShowcase } from "@/components/SauceShowcase";
import {
  BUSINESS_ADDRESS,
  FACEBOOK_URL,
  MAPS_URL,
  ORDER_URL,
} from "@/constants/seo";
import { BENNE_QUOTE } from "@/data/pasta-benne";
import { buildMetadata, ROUTES } from "@/services/seo";
import { getSyncedGoogleReviews } from "@/services/google-reviews";
import { getSyncedBusinessInfo } from "@/services/unipage-sync";

export const metadata: Metadata = buildMetadata(ROUTES[0]);

const MARQUEE_ITEMS = [
  "Verse Spirelli",
  "Volkoren & Glutenvrij",
  "Benne's Mac & Cheese",
  "Huisgemaakte sauzen",
  "Ter plaatse eten",
  "Snel afhalen",
  "Levering aan huis",
  "Verse toppings",
];

// Genoeg herhalingen in elk spoor zodat zelfs op brede desktopschermen geen gat ontstaat.
const MARQUEE_TRACK_ITEMS = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

const HOW_IT_WORKS_STEPS = [
  {
    step: "Stap 1",
    optional: false,
    title: "Kies je pasta",
    text: "Klassieke spirelli, volkoren spirelli of glutenvrije pasta.",
  },
  {
    step: "Stap 2",
    optional: false,
    title: "Kies je saus",
    text: "Zes huisgemaakte sauzen, van Mac & Cheese tot pittige Arrabbiata.",
  },
  {
    step: "Stap 3",
    optional: true,
    title: "Werk af met toppings",
    text: "Niet verplicht, wel heel lekker: voeg kip, spek, gehakt, scampi's, zalm, groentjes of extra gruyère toe.",
  },
];

export default async function HomePage() {
  const [info, reviewsData] = await Promise.all([
    getSyncedBusinessInfo(),
    getSyncedGoogleReviews(),
  ]);

  return (
    <>
      <HeroShowcase />

      {/* Naadloos doorlopende band zonder gaten op brede schermen */}
      <div className="overflow-hidden border-y border-forest bg-forest py-3.5 text-cream">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((track) => (
            <div
              key={track}
              aria-hidden={track === 1}
              className="flex shrink-0 items-center gap-8 pr-8 whitespace-nowrap"
            >
              {MARQUEE_TRACK_ITEMS.map((item, idx) => (
                <span
                  key={`${track}-${idx}-${item}`}
                  className="flex items-center gap-8 font-display text-lg font-bold uppercase tracking-wider"
                >
                  <span>{item}</span>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-amber"
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Zo werkt 't + Aanraders van Benne */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-hand text-2xl font-bold text-terracotta">
              Simpel, snel &amp; boordevol smaak
            </p>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-forest sm:text-5xl">
              Jouw pastabox in 3 stappen
            </h2>
            <p className="text-base text-forest/75 sm:text-lg">
              Onze sauzen worden puur geserveerd en jij kiest zelf je pasta en
              eventuele toppings. Inspiratie nodig? Bekijk Benne&apos;s aanraders
              hieronder.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex shrink-0 items-center justify-center w-max gap-2 rounded-full border border-forest/20 bg-white px-5 py-3 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
          >
            Volledige menukaart
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className={`rounded-3xl border p-6 ${item.optional
                ? "border-dashed border-forest/25 bg-cream-deep/45"
                : "border-forest/10 bg-cream-deep/65"
                }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-extrabold uppercase tracking-widest text-terracotta">
                  {item.step}
                </span>
                {item.optional && (
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-forest/70">
                    Optioneel
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-forest">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest/75">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-4">
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-forest sm:text-3xl">
            Aanraders van Benne
          </h3>
          <SauceShowcase />
        </div>
      </section>

      {/* Persoonlijke sectie: Benne lachend achter de toog */}
      <section className="bg-forest text-cream">
        <div className="checkered-strip" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border-2 border-amber/40 bg-forest-soft shadow-2xl">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/benne-counter-smile.jpg"
                    alt="Benjamin 'Benne' Reynaert lachend achter de toog van Pasta Benne"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="border-t border-cream/10 bg-forest/95 px-5 py-4">
                  <p className="font-display text-xl font-bold uppercase tracking-tight text-amber">
                    Benjamin &ldquo;Benne&rdquo; Reynaert
                  </p>
                  <p className="text-xs text-cream/70">Zaakvoerder Pasta Benne</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="font-hand text-3xl font-bold text-amber">
                Een bekend gezicht in Sint-Elisabeth
              </p>
              <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-5xl">
                Goed eten begint bij een fijn praatje.
              </h2>
              <p className="text-base leading-relaxed text-cream/80 sm:text-lg">
                Wie vroeger aanschoof bij <em>Benne&apos;s Broodjes</em> herkent
                het gevoel meteen: een warm onthaal, stevige porties en geen
                poespas. Sinds december 2025 staat Benne opnieuw klaar in de
                Burgemeester Danneelstraat, nu helemaal gefocust op verse
                pasta&apos;s met meer tijd voor de mensen aan de toog.
              </p>

              <blockquote className="relative rounded-3xl border border-amber/30 bg-forest-soft/80 p-6 sm:p-7">
                <Quote
                  className="h-7 w-7 text-amber/70"
                  aria-hidden="true"
                />
                <p className="mt-2 font-hand text-2xl leading-snug text-cream sm:text-3xl">
                  &ldquo;{BENNE_QUOTE.dialect}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-semibold uppercase tracking-widest text-amber">
                  {BENNE_QUOTE.attribution}
                </footer>
              </blockquote>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/over-ons"
                  className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber"
                >
                  Lees het verhaal van Benne
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-bold text-cream transition-colors hover:border-amber hover:text-amber"
                >
                  Direct bestellen
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sfeer & Afterwork sectie */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-sm">
            <div className="relative aspect-[16/11] w-full">
              <Image
                src="/images/pasta-boxes-window.jpg"
                alt="Vers bereide pastaboxen van Pasta Benne bij het raam"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-terracotta">
                Ter plaatse of afhalen
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
                Spring binnen op nr. 63
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/75 sm:text-base">
                Zin om snel iets op te pikken tijdens de middagpauze of &apos;s
                avonds rustig een kom pasta te eten? Binnen wachten enkele
                gezellige zitplaatsen, warm licht en de geur van verse saus.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl border border-forest/10 bg-cream-deep p-6 sm:p-8">
            <div>
              <p className="font-hand text-2xl font-bold text-terracotta">
                Same pasta, different vibes
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
                Af en toe: Afterwork
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/75">
                Naast de vaste pastadagen organiseert Pasta Benne af en toe
                speciale edities in de buurt met pasta, pinsa en drankjes. Volg
                de Facebookpagina voor alle nieuwtjes en acties.
              </p>
            </div>

            <div className="my-5 overflow-hidden rounded-2xl border border-forest/12 bg-white shadow-sm">
              <Image
                src="/images/afterwork-poster.jpg"
                alt="Poster van Pasta Benne Afterwork Friday in Kortrijk"
                width={516}
                height={387}
                className="h-auto w-full object-cover"
              />
            </div>

            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-cream transition-colors hover:bg-terracotta"
            >
              Volg updates op Facebook
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Google Reviews & Score achterlaten */}
      <GoogleReviewsSection data={reviewsData} />

      {/* Praktische info & Openingsuren (gesynchroniseerd) */}
      <section className="border-t border-forest/10 bg-cream-deep/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 rounded-[2rem] border border-forest/10 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-hand text-2xl font-bold text-terracotta">
                Tot binnenkort!
              </p>
              <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-forest">
                Openingsuren &amp; adres
              </h2>
              <p className="text-sm leading-relaxed text-forest/75 sm:text-base">
                Je vindt Pasta Benne in de{" "}
                <strong>{BUSINESS_ADDRESS.neighborhood}</strong> in {info.city},
                vlak naast het tankstation in de Burgemeester Danneelstraat.
              </p>

              <div className="space-y-3 pt-1 text-sm">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-cream/60 p-3.5 transition-colors hover:border-amber"
                >
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-forest">{info.streetAddress}</p>
                    <p className="text-forest/75">
                      {info.postalCode} {info.city} · Open in Google Maps →
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${info.phoneE164}`}
                  className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-cream/60 p-3.5 transition-colors hover:border-amber"
                >
                  <Phone
                    className="h-5 w-5 shrink-0 text-terracotta"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-forest">{info.phone}</p>
                    <p className="text-forest/75">
                      Bel gerust bij vragen of voor grote bestellingen
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-6 rounded-3xl bg-cream p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-forest">
                  <Clock className="h-5 w-5 text-amber" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                    Wanneer staat de saus op &apos;t vuur?
                  </h3>
                </div>

                <dl className="mt-5 divide-y divide-forest/10">
                  {info.groupedHours.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                    >
                      <dt className="font-bold text-forest">{row.days}</dt>
                      <dd className="text-sm font-semibold text-forest/80 sm:text-right">
                        {row.dinner ? (
                          <span>
                            {row.lunch}{" "}
                            <span className="mx-1.5 text-amber">·</span>{" "}
                            {row.dinner}
                          </span>
                        ) : (
                          <span
                            className={row.closed ? "text-terracotta" : ""}
                          >
                            {row.lunch}
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col gap-3 border-t border-forest/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-forest/70">
                  Online bestellen kan altijd voor afhaal of levering.
                </p>
                <a
                  href={ORDER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest shadow-sm transition-colors hover:bg-amber-hover"
                >
                  Online bestellen
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
