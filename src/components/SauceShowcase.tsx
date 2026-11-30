"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import { RECOMMENDATIONS, type RecommendationOption } from "@/data/pasta-benne";
import { DietaryIconPill } from "./DietaryIcons";

function RecommendationBody({
  item,
  compact = false,
}: {
  item: RecommendationOption;
  compact?: boolean;
}) {
  return (
    <>
      <div
        className={`grid gap-2.5 rounded-2xl bg-cream p-4 sm:grid-cols-2 ${compact ? "mt-3" : "mt-4"
          }`}
      >
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-forest/55">
            Saus
          </p>
          <p className="mt-0.5 text-sm font-bold text-forest">{item.sauce}</p>
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-forest/55">
            Aanbevolen toppings
          </p>
          <p className="mt-0.5 text-sm font-bold text-forest">
            {item.toppings}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-forest/80 sm:text-base">
        {item.description}
      </p>

      <div className={compact ? "mt-4" : "mt-6"}>
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest transition-colors duration-200 hover:bg-amber-hover"
        >
          Bestel deze combinatie
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}

export function SauceShowcase() {
  const [selectedId, setSelectedId] = useState<string>(RECOMMENDATIONS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>();

  const selected =
    RECOMMENDATIONS.find((item) => item.id === selectedId) ?? RECOMMENDATIONS[0];

  function handleSelect(id: string) {
    setSelectedId(id);
    setMobileOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Lijst met aanraders: één uitklappende kaart op mobiel, selector op desktop */}
      <div className="lg:col-span-6 grid gap-3 sm:grid-cols-2 lg:auto-rows-fr">
        {RECOMMENDATIONS.map((item) => {
          const activeDesktop = item.id === selected.id;
          const activeMobile = item.id === mobileOpenId;

          return (
            <div
              key={item.id}
              className={`flex flex-col rounded-2xl border transition-all duration-300 ${activeMobile || activeDesktop
                ? activeDesktop
                  ? "border-amber bg-white shadow-sm ring-1 ring-amber/40 lg:bg-amber/12"
                  : "border-forest/12 bg-white/85"
                : "border-forest/12 bg-white/85 hover:border-amber/60 hover:bg-white"
                } ${activeMobile
                  ? "border-amber bg-white shadow-sm ring-1 ring-amber/40"
                  : "max-lg:border-forest/12 max-lg:bg-white/85 max-lg:ring-0"
                }`}
            >
              <button
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-expanded={activeMobile}
                className="flex flex-1 flex-col justify-between p-4 text-left"
              >
                <div className="flex w-full items-start justify-between gap-2">
                  <span className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-forest">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`mt-0.5 h-4 w-4 shrink-0 text-forest/55 transition-transform duration-300 lg:hidden ${activeMobile ? "rotate-180 text-forest" : ""
                      }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-3 flex flex-col items-start gap-2">
                  <span className="text-xs font-medium text-forest/70">
                    {item.shortNote}
                  </span>
                  {item.icons.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.icons.map((iconKey) => (
                        <DietaryIconPill key={iconKey} iconKey={iconKey} />
                      ))}
                    </div>
                  )}
                </div>
              </button>

              {/* Mobiel & tablet: vloeiende uitklap binnen DEZELFDE kaart (geen dubbele titel) */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${activeMobile
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
                  }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-forest/10 px-4 pb-4">
                    <RecommendationBody item={item} compact />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop detailkaart rechts met vloeiende overgang */}
      <div className="hidden lg:flex lg:col-span-6 rounded-3xl border border-forest/12 bg-white p-8 shadow-sm">
        <div
          key={selected.id}
          className="flex w-full flex-col justify-between animate-[fadeSlideIn_240ms_ease-out]"
        >
          <div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
                {selected.title}
              </h3>
              {selected.icons.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selected.icons.map((iconKey) => (
                    <DietaryIconPill
                      key={iconKey}
                      iconKey={iconKey}
                      showLabel
                    />
                  ))}
                </div>
              )}
            </div>

            <RecommendationBody item={selected} />
          </div>
        </div>
      </div>
    </div>
  );
}
