"use client";

import { useSyncExternalStore } from "react";
import { OPENING_SCHEDULE, type DaySchedule } from "@/data/pasta-benne";

interface OpenStatus {
  isOpen: boolean;
  headline: string;
  subline: string;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function getBrusselsNow(): { dayIndex: number; minutes: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Brussels",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);

  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    dayIndex: map[weekdayStr] ?? 1,
    minutes: hour * 60 + minute,
  };
}

function computeStatus(schedule: DaySchedule[]): OpenStatus {
  const { dayIndex, minutes } = getBrusselsNow();
  const today = schedule.find((d) => d.dayIndex === dayIndex);

  if (today) {
    for (const slot of today.slots) {
      const start = toMinutes(slot.start);
      const end = toMinutes(slot.end);
      if (minutes >= start && minutes < end) {
        return {
          isOpen: true,
          headline: "Open",
          subline: `Sluit om ${slot.end}`,
        };
      }
    }

    const upcomingToday = today.slots.find(
      (slot) => minutes < toMinutes(slot.start),
    );
    if (upcomingToday) {
      return {
        isOpen: false,
        headline: "Gesloten",
        subline: `Opent om ${upcomingToday.start}`,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextDay = schedule.find((d) => d.dayIndex === nextIdx);
    if (nextDay && nextDay.slots.length > 0) {
      const dayLabel = offset === 1 ? "Morgen" : nextDay.label;
      return {
        isOpen: false,
        headline: "Gesloten",
        subline: `${dayLabel} om ${nextDay.slots[0].start}`,
      };
    }
  }

  return {
    isOpen: false,
    headline: "Open",
    subline: "Ma tot vr 11:30",
  };
}

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
}

export function OpenStatusBadge({
  schedule = OPENING_SCHEDULE,
}: {
  schedule?: DaySchedule[];
}) {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      const s = computeStatus(schedule);
      return `${s.isOpen ? "open" : "closed"}|${s.headline}|${s.subline}`;
    },
    () => "pending||",
  );

  const [state, headline, subline] = raw.split("|");
  const isReady = state !== "pending";
  const isOpen = state === "open";

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none transition-opacity duration-200 ${
        isReady ? "opacity-100" : "opacity-0"
      }`}
      aria-label={isReady ? `${headline}: ${subline}` : "Openingsuren"}
    >
      {/* Ophangpunt & koordje van het Italiaans deurbordje */}
      <span
        className="h-2.5 w-2.5 rounded-full border-2 border-forest bg-amber shadow-xs"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 80 22"
        className="-mt-0.5 h-5 w-16 text-forest/65"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M40 1L10 21M40 1L70 21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {/* Het Italiaanse bordje */}
      <div className="-mt-1 rotate-[2.5deg] rounded-2xl border-2 border-forest bg-cream px-4 py-2.5 text-center shadow-[0_12px_24px_-10px_rgba(30,43,37,0.35)]">
        <div
          className="mx-auto mb-1.5 flex h-1 w-12 overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <span className="flex-1 bg-emerald-700" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-terracotta" />
        </div>

        <p
          className={`font-display text-2xl font-extrabold uppercase leading-none tracking-wider ${
            isOpen ? "text-emerald-800" : "text-terracotta"
          }`}
        >
          {headline || "Open"}
        </p>
        <p className="mt-1 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-forest/75">
          {subline || "Kortrijk"}
        </p>
      </div>
    </div>
  );
}
