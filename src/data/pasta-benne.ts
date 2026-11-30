export interface TimeSlot {
  start: string; // HH:mm
  end: string; // HH:mm
}

export interface DaySchedule {
  dayIndex: number; // 0 = Sunday ... 6 = Saturday
  label: string;
  shortLabel: string;
  slots: TimeSlot[];
}

export const OPENING_SCHEDULE: DaySchedule[] = [
  {
    dayIndex: 1,
    label: "Maandag",
    shortLabel: "Ma",
    slots: [
      { start: "11:30", end: "13:30" },
      { start: "17:30", end: "21:00" },
    ],
  },
  {
    dayIndex: 2,
    label: "Dinsdag",
    shortLabel: "Di",
    slots: [
      { start: "11:30", end: "13:30" },
      { start: "17:30", end: "21:00" },
    ],
  },
  {
    dayIndex: 3,
    label: "Woensdag",
    shortLabel: "Wo",
    slots: [
      { start: "11:30", end: "13:30" },
      { start: "17:30", end: "21:00" },
    ],
  },
  {
    dayIndex: 4,
    label: "Donderdag",
    shortLabel: "Do",
    slots: [
      { start: "11:30", end: "13:30" },
      { start: "17:30", end: "21:30" },
    ],
  },
  {
    dayIndex: 5,
    label: "Vrijdag",
    shortLabel: "Vr",
    slots: [
      { start: "11:30", end: "13:30" },
      { start: "17:30", end: "21:30" },
    ],
  },
  {
    dayIndex: 6,
    label: "Zaterdag",
    shortLabel: "Za",
    slots: [],
  },
  {
    dayIndex: 0,
    label: "Zondag",
    shortLabel: "Zo",
    slots: [],
  },
];

export type DietaryIconKey =
  | "meat"
  | "fish"
  | "veggie"
  | "spicy"
  | "glutenfree"
  | "favorite";

export interface PastaOption {
  id: "spirelli" | "volkoren" | "glutenvrij";
  name: string;
  subtitle: string;
}

export interface SauceOption {
  id:
    | "mac-and-cheese"
    | "bolognese"
    | "champignonroom"
    | "arrabbiata"
    | "curry"
    | "kaassaus";
  name: string;
  description: string;
  icons: DietaryIconKey[];
}

export interface RecommendationOption {
  id: string;
  title: string;
  shortNote: string;
  description: string;
  sauce: string;
  toppings: string;
  icons: DietaryIconKey[];
}

export interface ToppingOption {
  name: string;
  icon: "meat" | "fish" | "veggie";
}

export const PASTA_BASES: PastaOption[] = [
  {
    id: "spirelli",
    name: "Klassieke Spirelli",
    subtitle: "Beetgare spirelli die elke saus moeiteloos vasthoudt.",
  },
  {
    id: "volkoren",
    name: "Volkoren Spirelli",
    subtitle: "Extra vezels en een volle smaak, heerlijk bij elke saus.",
  },
  {
    id: "glutenvrij",
    name: "Glutenvrije Pasta",
    subtitle: "Apart bereid zodat ook wie glutenvrij eet zorgeloos kan meegenieten.",
  },
];

export const SAUCES: SauceOption[] = [
  {
    id: "mac-and-cheese",
    name: "Benne's Mac & Cheese",
    description:
      "De huisspecialiteit van Benne: smeuïge kaassaus met zijn eigen kruidenmix.",
    icons: ["favorite", "veggie"],
  },
  {
    id: "bolognese",
    name: "Bolognese",
    description:
      "Traag gegaarde, rijk gekruide tomatensaus met Italiaanse kruiden.",
    icons: ["veggie"],
  },
  {
    id: "champignonroom",
    name: "Champignonroomsaus",
    description:
      "Zachte, volle roomsaus met verse champignons voor pure comfort.",
    icons: ["veggie"],
  },
  {
    id: "arrabbiata",
    name: "Arrabbiata",
    description:
      "Pittige tomatensaus met look en chili voor wie houdt van een stevige kick.",
    icons: ["spicy", "veggie"],
  },
  {
    id: "curry",
    name: "Currysaus",
    description: "Zacht gekruide, romige currysaus met een warme toets.",
    icons: ["veggie"],
  },
  {
    id: "kaassaus",
    name: "Klassieke Kaassaus",
    description: "Pure, smeuïge kaassaus die bij bijna elke topping past.",
    icons: ["veggie"],
  },
];

export const RECOMMENDATIONS: RecommendationOption[] = [
  {
    id: "rec-mac-cheese",
    title: "Benne's Mac & Cheese Deluxe",
    shortNote: "Met spekblokjes & gruyère",
    description:
      "De vaste publiekslieveling van de zaak. De romige Mac & Cheese saus gecombineerd met krokante spekblokjes en extra gruyèrekaas is comfort food op z'n best.",
    sauce: "Benne's Mac & Cheese",
    toppings: "Spekblokjes & extra gruyère",
    icons: ["favorite", "meat"],
  },
  {
    id: "rec-arrabbiata-scampi",
    title: "Pittige Arrabbiata Scampi",
    shortNote: "Met scampi's",
    description:
      "Houd je van pit? De look en chili van de Arrabbiata saus tillen malse scampi's meteen naar een hoger niveau.",
    sauce: "Arrabbiata",
    toppings: "Scampi's",
    icons: ["spicy", "fish"],
  },
  {
    id: "rec-curry-kip",
    title: "Romige Curry Kip",
    shortNote: "Met gekruide kipreepjes",
    description:
      "Een echte klassieker in West-Vlaamse pastabars: zachte currysaus met sappige kipreepjes en een laagje kaas.",
    sauce: "Currysaus",
    toppings: "Kipreepjes & gruyère",
    icons: ["meat"],
  },
  {
    id: "rec-bolognese",
    title: "Bolognese Traditioneel",
    shortNote: "Met gehakt & kaas",
    description:
      "De tijdloze topper voor jong en oud. Extra lekker wanneer je hem afwerkt met gekruid gehakt en vers geraspte gruyère.",
    sauce: "Bolognese",
    toppings: "Gekruid gehakt & gruyère",
    icons: ["meat"],
  },
  {
    id: "rec-champignon-kip",
    title: "Champignonroom met Kip",
    shortNote: "Met kipreepjes",
    description:
      "Zacht, vol en hartig: onze champignonroomsaus met gebakken kipreepjes is ideaal als stevige lunch of avondmaal.",
    sauce: "Champignonroomsaus",
    toppings: "Kipreepjes",
    icons: ["meat"],
  },
  {
    id: "rec-veggie-kaas",
    title: "Veggie Kaas & Groentjes",
    shortNote: "Met gegrilde groentjes",
    description:
      "Liever zonder vlees of vis? Kies voor smeuïge kaassaus afgewerkt met gegrilde groentjes en vers geraspte gruyère.",
    sauce: "Klassieke Kaassaus",
    toppings: "Gegrilde groentjes & gruyère",
    icons: ["veggie"],
  },
];

export const TOPPINGS: ToppingOption[] = [
  { name: "Kipreepjes", icon: "meat" },
  { name: "Krokante spekblokjes", icon: "meat" },
  { name: "Gekruid gehakt", icon: "meat" },
  { name: "Scampi's", icon: "fish" },
  { name: "Verse zalm", icon: "fish" },
  { name: "Gegrilde groentjes", icon: "veggie" },
  { name: "Extra gruyèrekaas", icon: "veggie" },
];

export const EXTRAS = [
  "Verse salades (Caesar, Italiaans, Zalm-Garnaal)",
  "Frisdranken, bieren & wijnen",
  "Huisgemaakte desserts & saus per liter",
];

// West-Vlaamse quote: pas gerust aan zodra Benne zijn eigen zin doorgeeft.
export const BENNE_QUOTE = {
  dialect:
    "Geen chichi, gewoon nen goeien bak pasta mee veel saus en e klapke an den toog.",
  attribution: "Benne",
};

export const STORY_MILESTONES = [
  {
    period: "De beginjaren",
    title: "Benne's Broodjes in Sint-Elisabeth",
    text: "Jarenlang stond heel Kortrijk aan te schuiven aan de Burgemeester Danneelstraat voor de rijkelijk belegde broodjes van Benne.",
  },
  {
    period: "Mei 2024",
    title: "Even gas terugnemen",
    text: "Na jaren van vroege uren en lange dagen koos Benjamin bewust voor een pauze om na te denken over een concept dat beter bij hem paste.",
  },
  {
    period: "1 december 2025",
    title: "Heropening als Pasta Benne",
    text: "Met een vernieuwd, warm interieur en een overzichtelijk menu heropende Benne zijn zaak als pastabar: minder drukte achter de schermen, meer tijd voor de mensen aan de toog.",
  },
];
