import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE,
  BUSINESS_PHONE_E164,
  FACEBOOK_URL,
  MAPS_URL,
  ORDER_URL,
} from "@/constants/seo";
import { GROUPED_HOURS } from "@/data/pasta-benne";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="checkered-strip" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo-mark.png"
                alt="Pasta Benne"
                width={76}
                height={55}
                className="h-14 w-auto"
              />
              <div>
                <p className="font-display text-2xl font-extrabold uppercase tracking-tight">
                  Pasta Benne
                </p>
                <p className="font-hand text-lg text-amber">
                  Good food, good people
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-cream/75">
              Dé pastabar in de {BUSINESS_ADDRESS.neighborhood} in Kortrijk.
              Ter plaatse eten, afhalen of laten leveren — altijd vers bereid
              door Benne.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={ORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-amber px-4 py-2 text-sm font-bold text-forest transition-colors hover:bg-amber-hover"
              >
                Bestel via Unipage
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream transition-colors hover:border-amber hover:text-amber"
              >
                Facebook
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-amber">
              Openingsuren
            </h2>
            <dl className="space-y-2.5 text-sm">
              {GROUPED_HOURS.map((row) => (
                <div
                  key={row.days}
                  className="flex items-start justify-between gap-4 border-b border-cream/10 pb-2"
                >
                  <dt className="font-medium text-cream/90">{row.days}</dt>
                  <dd className="text-right text-cream/75">
                    <span>{row.lunch}</span>
                    {row.dinner && (
                      <>
                        <br />
                        <span>{row.dinner}</span>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-lg font-bold uppercase tracking-wider text-amber">
              Vind ons
            </h2>
            <ul className="space-y-3 text-sm text-cream/80">
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-amber transition-colors"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <span>
                    {BUSINESS_ADDRESS.streetAddress}
                    <br />
                    {BUSINESS_ADDRESS.postalCode}{" "}
                    {BUSINESS_ADDRESS.addressLocality}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_PHONE_E164}`}
                  className="flex items-center gap-2.5 hover:text-amber transition-colors"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_PHONE}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider text-cream/65">
              <Link href="/" className="hover:text-amber">
                Home
              </Link>
              <Link href="/menu" className="hover:text-amber">
                Menu
              </Link>
              <Link href="/over-ons" className="hover:text-amber">
                Over Benne
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center">
          <p>© 2026 Pasta Benne Kortrijk.</p>
          <p>
            Burgemeester Danneelstraat 63, bus 1 · Sint-Elisabethwijk, Kortrijk
          </p>
        </div>
      </div>
    </footer>
  );
}
