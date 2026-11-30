import { cacheLife } from "next/cache";
import {
  BUSINESS_ADDRESS,
  BUSINESS_PHONE,
  ORDER_URL,
} from "@/constants/seo";
import {
  OPENING_SCHEDULE,
  type DaySchedule,
  type TimeSlot,
} from "@/data/pasta-benne";

export interface GroupedHoursRow {
  days: string;
  lunch: string;
  dinner: string | null;
  closed: boolean;
}

export interface SyncedBusinessInfo {
  schedule: DaySchedule[];
  groupedHours: GroupedHoursRow[];
  streetAddress: string;
  postalCode: string;
  city: string;
  phone: string;
  phoneE164: string;
}

const DAY_MAP: Record<string, { dayIndex: number; label: string; shortLabel: string }> = {
  MON: { dayIndex: 1, label: "Maandag", shortLabel: "Ma" },
  TUE: { dayIndex: 2, label: "Dinsdag", shortLabel: "Di" },
  WED: { dayIndex: 3, label: "Woensdag", shortLabel: "Wo" },
  THU: { dayIndex: 4, label: "Donderdag", shortLabel: "Do" },
  FRI: { dayIndex: 5, label: "Vrijdag", shortLabel: "Vr" },
  SAT: { dayIndex: 6, label: "Zaterdag", shortLabel: "Za" },
  SUN: { dayIndex: 0, label: "Zondag", shortLabel: "Zo" },
};

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function formatBelgianPhone(raw: string): { display: string; e164: string } {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("0")) {
    return {
      display: `${digits.slice(0, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`,
      e164: `+32${digits.slice(1)}`,
    };
  }
  return {
    display: raw.trim() || BUSINESS_PHONE,
    e164: digits ? `+${digits}` : "+32468164816",
  };
}

export function groupOpeningSchedule(schedule: DaySchedule[]): GroupedHoursRow[] {
  const ordered = [1, 2, 3, 4, 5, 6, 0]
    .map((idx) => schedule.find((d) => d.dayIndex === idx))
    .filter((d): d is DaySchedule => Boolean(d));

  const groups: Array<{ days: DaySchedule[]; key: string; slots: TimeSlot[] }> = [];

  for (const day of ordered) {
    const key =
      day.slots.length === 0
        ? "CLOSED"
        : day.slots.map((s) => `${s.start}-${s.end}`).join("|");
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.days.push(day);
    } else {
      groups.push({ days: [day], key, slots: day.slots });
    }
  }

  return groups.map((group) => {
    const first = group.days[0];
    const last = group.days[group.days.length - 1];
    let dayLabel = first.label;
    if (group.days.length === 2) {
      dayLabel = `${first.label} & ${last.label.toLowerCase()}`;
    } else if (group.days.length > 2) {
      dayLabel = `${first.label} tot ${last.label.toLowerCase()}`;
    }

    if (group.slots.length === 0) {
      return {
        days: dayLabel,
        lunch: "Gesloten",
        dinner: null,
        closed: true,
      };
    }

    const firstSlot = `${group.slots[0].start} - ${group.slots[0].end}`;
    const secondSlot =
      group.slots.length > 1
        ? `${group.slots[1].start} - ${group.slots[1].end}`
        : null;

    return {
      days: dayLabel,
      lunch: firstSlot,
      dinner: secondSlot,
      closed: false,
    };
  });
}

const FALLBACK_INFO: SyncedBusinessInfo = {
  schedule: OPENING_SCHEDULE,
  groupedHours: groupOpeningSchedule(OPENING_SCHEDULE),
  streetAddress: BUSINESS_ADDRESS.streetAddress,
  postalCode: BUSINESS_ADDRESS.postalCode,
  city: BUSINESS_ADDRESS.addressLocality,
  phone: BUSINESS_PHONE,
  phoneE164: "+32468164816",
};

interface UniPageHourEntry {
  day?: string;
  is_open_today?: boolean;
  available_order_periods?: Array<{ start?: string; end?: string }>;
}

/**
 * Haalt wekelijks automatisch de openingsuren, het adres en het telefoonnummer
 * op van het bestelplatform. Valt bij een netwerkfout terug op de lokale waarden.
 */
export async function getSyncedBusinessInfo(): Promise<SyncedBusinessInfo> {
  "use cache";
  cacheLife("weeks");

  try {
    const res = await fetch(ORDER_URL, {
      signal: AbortSignal.timeout(4000),
      headers: { Accept: "text/html" },
    });
    if (!res.ok) return FALLBACK_INFO;

    const html = await res.text();
    const match = html.match(/data-page="([^"]+)"/);
    if (!match?.[1]) return FALLBACK_INFO;

    const parsed = JSON.parse(decodeHtmlEntities(match[1])) as {
      props?: {
        menu?: {
          business?: {
            address_1?: string;
            postcode?: string;
            city?: string;
            phone?: string;
            openingHours?: UniPageHourEntry[];
          };
        };
      };
    };

    const biz = parsed.props?.menu?.business;
    if (!biz) return FALLBACK_INFO;

    const parsedSchedule: DaySchedule[] = [];
    if (Array.isArray(biz.openingHours) && biz.openingHours.length > 0) {
      for (const entry of biz.openingHours) {
        const meta = entry.day ? DAY_MAP[entry.day] : undefined;
        if (!meta) continue;
        const slots: TimeSlot[] =
          entry.is_open_today && Array.isArray(entry.available_order_periods)
            ? entry.available_order_periods
                .filter(
                  (p): p is { start: string; end: string } =>
                    Boolean(p.start && p.end),
                )
                .map((p) => ({ start: p.start, end: p.end }))
            : [];
        parsedSchedule.push({ ...meta, slots });
      }
    }

    const schedule =
      parsedSchedule.length === 7 ? parsedSchedule : OPENING_SCHEDULE;
    const phone = formatBelgianPhone(biz.phone || BUSINESS_PHONE);

    return {
      schedule,
      groupedHours: groupOpeningSchedule(schedule),
      streetAddress: biz.address_1?.trim() || BUSINESS_ADDRESS.streetAddress,
      postalCode: biz.postcode?.trim() || BUSINESS_ADDRESS.postalCode,
      city: biz.city?.trim() || BUSINESS_ADDRESS.addressLocality,
      phone: phone.display,
      phoneE164: phone.e164,
    };
  } catch {
    return FALLBACK_INFO;
  }
}
