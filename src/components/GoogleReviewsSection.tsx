"use client";

import { useState } from "react";
import { IconStar, IconStarFilled } from "@tabler/icons-react";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { GOOGLE_REVIEW_URL, MAPS_URL } from "@/constants/seo";
import type { SyncedGoogleReviews } from "@/services/google-reviews";

export function GoogleReviewsSection({ data }: { data: SyncedGoogleReviews }) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState("");
  const [copied, setCopied] = useState(false);

  const activeStars = hoverRating || rating;
  const formattedRating = data.rating.toFixed(1).replace(".", ",");

  async function handleSubmitToGoogle(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = reviewText.trim();
    if (trimmed && typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(trimmed);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 5000);
      } catch {
        // Klembord niet beschikbaar; opent alsnog Google Maps
      }
    }
    setReviewText("");
    window.open(GOOGLE_REVIEW_URL, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Linkerkolom: Google Maps score & reviews */}
        <div className="lg:col-span-7 flex flex-col justify-between rounded-[2rem] border border-forest/12 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-hand text-2xl font-bold text-terracotta">
                  Bekend in de buurt
                </p>
                <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-forest">
                  Beoordelingen op Google
                </h2>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-cream px-4 py-2.5">
                <span className="font-display text-3xl font-extrabold leading-none text-forest">
                  {formattedRating}
                </span>
                <div>
                  <div
                    className="flex text-amber"
                    aria-label={`${formattedRating} op 5 sterren`}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <IconStarFilled
                        key={n}
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-forest/65">
                    {data.reviewCountLabel}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {data.reviews.map((item, idx) => (
                <div
                  key={`${item.author}-${idx}`}
                  className="flex flex-col justify-between rounded-2xl bg-cream/75 p-4 transition-colors duration-200 hover:bg-cream"
                >
                  <p className="line-clamp-5 text-xs leading-relaxed text-forest/80">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <div className="mt-3">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-terracotta">
                      {item.author}
                    </p>
                    <p className="text-[10px] font-semibold text-forest/55">
                      {item.relativeTime}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10 pt-5">
            <p className="text-xs text-forest/65">
              Alle reviews zijn rechtstreeks terug te vinden op Google Maps.
            </p>
            <a
              href={data.mapsUrl || MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest transition-colors hover:text-terracotta"
            >
              <MapPin className="h-4 w-4 text-terracotta" aria-hidden="true" />
              Bekijk op Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Rechterkolom: Interactieve reviewkaart gekoppeld aan Google Maps */}
        <form
          onSubmit={handleSubmitToGoogle}
          className="lg:col-span-5 flex flex-col justify-between rounded-[2rem] bg-forest p-6 text-cream shadow-md sm:p-8"
        >
          <div>
            <p className="font-hand text-2xl font-bold text-amber">
              Smaakte het?
            </p>
            <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight">
              Laat een review achter
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/75">
              Kies je score en schrijf eventueel een kort berichtje. We zetten
              je tekst meteen klaar om te plakken op Google Maps.
            </p>

            {/* 5-sterren kiezer */}
            <div className="mt-5">
              <span className="text-xs font-bold uppercase tracking-wider text-cream/65">
                Jouw score ({rating}/5)
              </span>
              <div
                className="mt-2 flex items-center gap-1.5"
                role="radiogroup"
                aria-label="Kies een score van 1 tot 5 sterren"
              >
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= activeStars;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`${star} op 5 sterren`}
                      aria-checked={rating === star}
                      role="radio"
                      className="rounded-lg p-1 transition-transform duration-150 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber"
                    >
                      {filled ? (
                        <IconStarFilled
                          className="h-7 w-7 text-amber transition-colors duration-150"
                          aria-hidden="true"
                        />
                      ) : (
                        <IconStar
                          className="h-7 w-7 text-cream/35 transition-colors duration-150"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="review-note" className="sr-only">
                Jouw korte review
              </label>
              <textarea
                id="review-note"
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Bv. Super lekkere Mac & Cheese en heel vriendelijke bediening!"
                className="w-full resize-none rounded-2xl border border-cream/15 bg-forest-soft px-4 py-3 text-sm text-cream placeholder:text-cream/45 transition-colors focus:border-amber focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {copied && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-amber">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                Tekst gekopieerd! Plak hem meteen in het Google reviewvenster.
              </p>
            )}
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest transition-colors duration-200 hover:bg-amber-hover"
            >
              Plaats op Google Maps
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
