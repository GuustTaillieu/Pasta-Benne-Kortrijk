"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import { RECOMMENDATIONS, type RecommendationOption } from "@/data/pasta-benne";
import { DietaryIconPill } from "./DietaryIcons";

function RecommendationDetails({ item }: { item: RecommendationOption }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {item.icons.length === 0 && (
              <span
                className="h-5 w-5 rounded-full border border-forest/15"
                style={{ backgroundColor: item.accentColor }}
                aria-hidden="true"
              />
            )}
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-forest sm:text-3xl">
              {item.title}
            </h3>
          </div>
          {item.icons.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {item.icons.map((iconKey) => (
                <DietaryIconPill key={iconKey} iconKey={iconKey} showLabel />
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 grid gap-2.5 rounded-2xl bg-cream p-4 sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest/55">
              Pasta
            </p>
            <p className="mt-0.5 text-sm font-bold text-forest">{item.pasta}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest/55">
              Saus
            </p>
            <p className="mt-0.5 text-sm font-bold text-forest">{item.sauce}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-forest/55">
              Toppings
            </p>
            <p className="mt-0.5 text-sm font-bold text-forest">
              {item.toppings}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-forest/80 sm:text-base">
          {item.description}
        </p>
      </div>

      <div className="mt-6">
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
        >
          Bestel deze combinatie
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function SauceShowcase() {
  const [selectedId, setSelectedId] = useState<string>(RECOMMENDATIONS[0].id);
  const selected =
    RECOMMENDATIONS.find((item) => item.id === selectedId) ?? RECOMMENDATIONS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Lijst met aanraders (op mobiel klapt de detailkaart direct onder het item open) */}
      <div className="lg:col-span-6 grid gap-3 sm:grid-cols-2 lg:auto-rows-fr">
        {RECOMMENDATIONS.map((item) => {
          const active = item.id === selected.id;
          return (
            <div key={item.id} className="flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-expanded={active}
                className={`flex flex-1 flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-amber bg-amber/12 text-forest shadow-sm ring-1 ring-amber/40"
                    : "border-forest/12 bg-white/85 text-forest hover:border-amber/60 hover:bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {item.icons.length === 0 && (
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: item.accentColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-display text-xl font-bold uppercase leading-tight tracking-tight">
                      {item.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-forest/55 transition-transform lg:hidden ${
                      active ? "rotate-180 text-forest" : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-forest/70">
                    {item.shortNote}
                  </span>
                  {item.icons.length > 0 && (
                    <div className="flex gap-1">
                      {item.icons.map((iconKey) => (
                        <DietaryIconPill key={iconKey} iconKey={iconKey} />
                      ))}
                    </div>
                  )}
                </div>
              </button>

              {/* Mobiel & tablet accordion detailpaneel direct onder geselecteerd item */}
              {active && (
                <div className="mt-2 rounded-2xl border border-amber/40 bg-white p-5 shadow-sm lg:hidden">
                  <RecommendationDetails item={item} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop detailkaart rechts */}
      <div className="hidden lg:flex lg:col-span-6 rounded-3xl border border-forest/12 bg-white p-8 shadow-sm">
        <RecommendationDetails item={selected} />
      </div>
    </div>
  );
}
