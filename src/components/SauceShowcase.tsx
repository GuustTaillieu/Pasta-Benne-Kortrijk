"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import { SAUCES } from "@/data/pasta-benne";
import { DietaryIconPill } from "./DietaryIcons";

export function SauceShowcase() {
  const [selectedId, setSelectedId] = useState(SAUCES[0].id);
  const selected = SAUCES.find((s) => s.id === selectedId) ?? SAUCES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
      {/* Compacte sauskeuze links (geen dubbele beschrijving) */}
      <div className="lg:col-span-6 grid gap-3 sm:grid-cols-2">
        {SAUCES.map((sauce) => {
          const active = sauce.id === selected.id;
          return (
            <button
              key={sauce.id}
              type="button"
              onClick={() => setSelectedId(sauce.id)}
              className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-forest bg-forest text-cream shadow-md -translate-y-0.5"
                  : "border-forest/12 bg-white/80 text-forest hover:border-amber hover:bg-white"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white/30"
                  style={{ backgroundColor: sauce.accentColor }}
                  aria-hidden="true"
                />
                <span className="font-display text-xl font-bold uppercase tracking-tight">
                  {sauce.name}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-xs font-medium ${
                    active ? "text-cream/75" : "text-forest/65"
                  }`}
                >
                  {sauce.dietaryNote}
                </span>
                <div className="flex gap-1">
                  {sauce.icons.map((iconKey) => (
                    <DietaryIconPill key={iconKey} iconKey={iconKey} />
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Uitgelichte sauskaart rechts met nuttige info & tip */}
      <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-forest/12 bg-white p-6 shadow-sm sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
              Huisgemaakte saus
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selected.icons.map((iconKey) => (
                <DietaryIconPill key={iconKey} iconKey={iconKey} showLabel />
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

          <div className="mt-6 grid gap-3 rounded-2xl bg-cream p-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest/60">
                Samenstelling
              </p>
              <p className="mt-0.5 text-sm font-bold text-forest">
                {selected.dietaryNote}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest/60">
                Tip van Benne
              </p>
              <p className="mt-0.5 text-sm font-bold text-forest">
                Lekker met {selected.pairingTip.toLowerCase()}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-2">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-extrabold text-forest transition-colors hover:bg-amber-hover"
          >
            Bestel deze pasta online
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
