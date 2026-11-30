import {
  IconFish,
  IconFlame,
  IconLeaf,
  IconMeat,
  IconStar,
  IconWheatOff,
} from "@tabler/icons-react";
import type { DietaryIconKey } from "@/data/pasta-benne";
import cn from "@/services/cn";

const ICON_META: Record<
  DietaryIconKey,
  {
    label: string;
    bgClass: string;
    textClass: string;
    Icon: typeof IconMeat;
  }
> = {
  favorite: {
    label: "Favoriet van Benne",
    bgClass: "border border-forest/15 bg-amber/20",
    textClass: "text-forest",
    Icon: IconStar,
  },
  meat: {
    label: "Vlees",
    bgClass: "border border-forest/15 bg-cream",
    textClass: "text-forest",
    Icon: IconMeat,
  },
  fish: {
    label: "Vis & schaaldieren",
    bgClass: "border border-forest/15 bg-cream",
    textClass: "text-forest",
    Icon: IconFish,
  },
  veggie: {
    label: "Vegetarisch",
    bgClass: "border border-forest/15 bg-cream",
    textClass: "text-forest",
    Icon: IconLeaf,
  },
  spicy: {
    label: "Pikant",
    bgClass: "border border-terracotta/25 bg-terracotta/10",
    textClass: "text-terracotta",
    Icon: IconFlame,
  },
  glutenfree: {
    label: "Glutenvrij",
    bgClass: "border border-forest/15 bg-cream",
    textClass: "text-forest",
    Icon: IconWheatOff,
  },
};

export function DietaryIconPill({
  iconKey,
  showLabel = false,
}: {
  iconKey: DietaryIconKey;
  showLabel?: boolean;
}) {
  const { label, bgClass, textClass, Icon } = ICON_META[iconKey];

  return (
    <span
      title={label}
      aria-label={label}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${bgClass} ${textClass}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" stroke={1.9} aria-hidden="true" />
      {showLabel && <span>{label}</span>}
    </span>
  );
}

export function DietaryLegend({
  keys,
  className,
}: {
  keys?: DietaryIconKey[];
  className?: string;
}) {
  const items = keys ?? (Object.keys(ICON_META) as DietaryIconKey[]);

  return (
    <div
      aria-label="Legende symbolen"
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-2xl border border-forest/10 bg-white/80 px-4 py-3",
        className,
      )}
    >
      <span className="mr-1 text-xs font-bold uppercase tracking-wider text-forest/65">
        Legende:
      </span>
      {items.map((key) => (
        <DietaryIconPill key={key} iconKey={key} showLabel />
      ))}
    </div>
  );
}
