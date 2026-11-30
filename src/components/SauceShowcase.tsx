"use client";

import { useState } from "react";
import { ArrowUpRight, Flame, Sparkles } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import { SAUCES, TOPPINGS } from "@/data/pasta-benne";

export function SauceShowcase() {
  const [selectedId, setSelectedId] = useState(SAUCES[0].id);
  const selected = SAUCES.find((s) => s.id === selectedId) ?? SAUCES[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Sauzen selector */}
      <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
        {SAUCES.map((sauce) => {
          const active = sauce.id === selected.id;
          return (
            <button
              key={sauce.id}
              type="button"
              onClick={() => setSelectedId(sauce.id)}
              className={`group text-left rounded-2xl border p-4 transition-all ${
                active
                  ? "border-forest bg-forest text-cream shadow-md -translate-y-0.5"
                  : "border-forest/12 bg-white/75 text-forest hover:border-amber hover:bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white/40"
                    style={{ backgroundColor: sauce.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="font-display text-xl font-bold uppercase tracking-tight">
                    {sauce.name}
                  </span>
                </div>
                {sauce.badge && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                      active
                        ? "bg-amber text-forest"
                        : "bg-amber/20 text-forest"
                    }`}
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Top
                  </span>
                )}
              </div>
              <p
                className={`mt-2 text-sm leading-snug ${
                  active ? "text-cream/80" : "text-forest/70"
                }`}
              >
                {sauce.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Geselecteerde saus detailkaart */}
      <div className="lg:col-span-5 rounded-3xl border border-forest/12 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Stap 2 · Huisgemaakte saus
          </span>
          <div className="flex flex-wrap gap-1.5">
            {selected.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-cream-deep px-2.5 py-1 text-[11px] font-semibold text-forest"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <span
            className="h-6 w-6 rounded-full border-2 border-forest/15"
            style={{ backgroundColor: selected.accentColor }}
            aria-hidden="true"
          />
          <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-forest">
            {selected.name}
          </h3>
        </div>

        <p className="mt-3 text-base leading-relaxed text-forest/80">
          {selected.description}
        </p>

        <div className="mt-6 border-t border-forest/10 pt-5">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest/70">
            <Flame className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            Werk af met jouw favoriete toppings
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TOPPINGS.map((topping) => (
              <span
                key={topping.name}
                className="rounded-full border border-forest/12 bg-cream px-3 py-1 text-xs font-semibold text-forest/85"
              >
                {topping.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
          >
            Stel jouw pasta samen op Unipage
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
