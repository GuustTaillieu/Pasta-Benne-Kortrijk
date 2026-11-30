"use client";

import { useSyncExternalStore } from "react";
import { OPENING_SCHEDULE } from "@/data/pasta-benne";

interface OpenStatus {
  isOpen: boolean;
  label: string;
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

function computeStatus(): OpenStatus {
  const { dayIndex, minutes } = getBrusselsNow();
  const today = OPENING_SCHEDULE.find((d) => d.dayIndex === dayIndex);

  if (today) {
    for (const slot of today.slots) {
      const start = toMinutes(slot.start);
      const end = toMinutes(slot.end);
      if (minutes >= start && minutes < end) {
        return {
          isOpen: true,
          label: `Nu open tot ${slot.end}`,
        };
      }
    }

    const upcomingToday = today.slots.find(
      (slot) => minutes < toMinutes(slot.start),
    );
    if (upcomingToday) {
      return {
        isOpen: false,
        label: `Opent straks om ${upcomingToday.start}`,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextDay = OPENING_SCHEDULE.find((d) => d.dayIndex === nextIdx);
    if (nextDay && nextDay.slots.length > 0) {
      const dayLabel = offset === 1 ? "morgen" : nextDay.label.toLowerCase();
      return {
        isOpen: false,
        label: `Gesloten · ${dayLabel} open om ${nextDay.slots[0].start}`,
      };
    }
  }

  return {
    isOpen: false,
    label: "Ma tot vr · 11:30 - 13:30 & 17:30+",
  };
}

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 60_000);
  return () => window.clearInterval(id);
}

function getSnapshot(): string {
  const { isOpen, label } = computeStatus();
  return `${isOpen ? "open" : "closed"}|${label}`;
}

function getServerSnapshot(): string {
  return "ssr|Ma tot vr · 11:30 - 13:30 & 17:30+";
}

export function OpenStatusBadge({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [state, label] = raw.split("|");

  const baseClasses =
    variant === "dark"
      ? "bg-forest-soft/90 text-cream border-cream/15"
      : "bg-white/85 text-forest border-forest/15";

  const dotClass =
    state === "open"
      ? "bg-emerald-500"
      : state === "closed"
        ? "bg-terracotta"
        : "bg-amber";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide ${baseClasses}`}
    >
      <span
        className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
