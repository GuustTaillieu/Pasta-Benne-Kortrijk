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

export const GROUPED_HOURS = [
  {
    days: "Maandag tot woensdag",
    lunch: "11:30 - 13:30",
    dinner: "17:30 - 21:00",
  },
  {
    days: "Donderdag & vrijdag",
    lunch: "11:30 - 13:30",
    dinner: "17:30 - 21:30",
  },
  {
    days: "Zaterdag & zondag",
    lunch: "Gesloten",
    dinner: null,
  },
] as const;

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
  id: string;
  name: string;
  description: string;
  accentColor: string;
  icons: DietaryIconKey[];
}

export interface RecommendationOption {
  id: string;
  title: string;
  shortNote: string;
  description: string;
  pasta: string;
  sauce: string;
  toppings: string;
  accentColor: string;
  icons: DietaryIconKey[];
}

export interface ToppingOption {
  name: string;
  category: string;
  icon: "meat" | "fish" | "veggie";
}

export const PASTA_BASES: PastaOption[] = [
  {
    id: "spirelli",
    name: "Klassieke Spirelli",
    subtitle: "Al dente gedraaide spirelli die elke saus goed vasthoudt.",
  },
  {
    id: "volkoren",
    name: "Volkoren Spirelli",
    subtitle: "Extra vezels en een volle beet, past bij elke saus.",
  },
  {
    id: "glutenvrij",
    name: "Glutenvrije Pasta",
    subtitle: "Apart bereid zodat ook wie glutenvrij eet mee kan genieten.",
  },
];

export const SAUCES: SauceOption[] = [
  {
    id: "mac-and-cheese",
    name: "Benne's Mac & Cheese",
    description:
      "De huisspecialiteit van Benne: smeuïge kaassaus met zijn eigen kruidenmix.",
    accentColor: "#F2941D",
    icons: ["favorite"],
  },
  {
    id: "bolognese",
    name: "Bolognese",
    description:
      "Klassieke, traag gegaarde tomatensaus met Italiaanse kruiden.",
    accentColor: "#D9462B",
    icons: [],
  },
  {
    id: "champignonroom",
    name: "Champignonroomsaus",
    description:
      "Zachte, volle roomsaus met verse champignons voor pure comfort.",
    accentColor: "#B68D5E",
    icons: [],
  },
  {
    id: "arrabbiata",
    name: "Arrabbiata",
    description:
      "Pittige tomatensaus met look en chili voor wie houdt van een stevige kick.",
    accentColor: "#C8321F",
    icons: ["spicy"],
  },
  {
    id: "curry",
    name: "Currysaus",
    description: "Zacht gekruide, romige currysaus met een warme toets.",
    accentColor: "#E5A01A",
    icons: [],
  },
  {
    id: "kaassaus",
    name: "Klassieke Kaassaus",
    description: "Pure, smeuïge kaassaus die bij bijna elke topping past.",
    accentColor: "#E8B638",
    icons: [],
  },
];

export const RECOMMENDATIONS: RecommendationOption[] = [
  {
    id: "rec-mac-cheese",
    title: "Benne's Mac & Cheese Deluxe",
    shortNote: "Met spekblokjes & gruyère",
    description:
      "De vaste publiekslieveling van de zaak. De romige Mac & Cheese saus gecombineerd met krokante spekblokjes en extra gruyèrekaas is comfort food op z'n best.",
    pasta: "Klassieke Spirelli",
    sauce: "Benne's Mac & Cheese",
    toppings: "Spekblokjes + extra gruyère",
    accentColor: "#F2941D",
    icons: ["favorite", "meat"],
  },
  {
    id: "rec-arrabbiata-scampi",
    title: "Pittige Arrabbiata Scampi",
    shortNote: "Met scampi's",
    description:
      "Houd je van pit? De look en chili van de Arrabbiata saus tillen malse scampi's meteen naar een hoger niveau.",
    pasta: "Klassieke Spirelli",
    sauce: "Arrabbiata",
    toppings: "Scampi's",
    accentColor: "#C8321F",
    icons: ["spicy", "fish"],
  },
  {
    id: "rec-curry-kip",
    title: "Romige Curry Kip",
    shortNote: "Met gekruide kipreepjes",
    description:
      "Een echte klassieker in West-Vlaamse pastabars: zachte currysaus met sappige kipreepjes en een laagje kaas.",
    pasta: "Klassieke Spirelli",
    sauce: "Currysaus",
    toppings: "Kipreepjes + gruyère",
    accentColor: "#E5A01A",
    icons: ["meat"],
  },
  {
    id: "rec-bolognese",
    title: "Bolognese Traditioneel",
    shortNote: "Met gehakt & kaas",
    description:
      "De tijdloze topper voor jong en oud. Extra lekker wanneer je hem afwerkt met gekruid gehakt en vers geraspte gruyère.",
    pasta: "Klassieke of Volkoren Spirelli",
    sauce: "Bolognese",
    toppings: "Gekruid gehakt + gruyère",
    accentColor: "#D9462B",
    icons: ["meat"],
  },
  {
    id: "rec-champignon-kip",
    title: "Champignonroom met Kip",
    shortNote: "Met kipreepjes",
    description:
      "Zacht, vol en hartig: onze champignonroomsaus met gebakken kipreepjes is ideaal als stevige lunch of avondmaal.",
    pasta: "Klassieke Spirelli",
    sauce: "Champignonroomsaus",
    toppings: "Kipreepjes",
    accentColor: "#B68D5E",
    icons: ["meat"],
  },
  {
    id: "rec-veggie-kaas",
    title: "Veggie Kaas & Groentjes",
    shortNote: "Met gegrilde groentjes",
    description:
      "Liever zonder vlees of vis? Kies voor smeuïge kaassaus op volkoren of glutenvrije pasta, afgewerkt met gegrilde groentjes.",
    pasta: "Volkoren of Glutenvrij",
    sauce: "Klassieke Kaassaus",
    toppings: "Gegrilde groentjes + gruyère",
    accentColor: "#E8B638",
    icons: ["veggie"],
  },
];

export const TOPPINGS: ToppingOption[] = [
  { name: "Kipreepjes", category: "Vlees", icon: "meat" },
  { name: "Krokante spekblokjes", category: "Vlees", icon: "meat" },
  { name: "Gekruid gehakt", category: "Vlees", icon: "meat" },
  { name: "Scampi's", category: "Vis", icon: "fish" },
  { name: "Verse zalm", category: "Vis", icon: "fish" },
  { name: "Gegrilde groentjes", category: "Veggie", icon: "veggie" },
  { name: "Extra gruyèrekaas", category: "Kaas", icon: "veggie" },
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
    text: "Na jaren van vroege uren en lange dagen koos Benjamin bewust voor een pauze om na te denken over een concept dat beter klopte.",
  },
  {
    period: "1 december 2025",
    title: "Heropening als Pasta Benne",
    text: "Met een vernieuwd, warm interieur en een helder menu heropende Benne zijn zaak als pastabar: minder drukte achter de schermen, meer tijd voor de mensen voor de toog.",
  },
];
