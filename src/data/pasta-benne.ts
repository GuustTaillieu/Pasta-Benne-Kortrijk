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
    days: "Maandag – Woensdag",
    lunch: "11:30 – 13:30",
    dinner: "17:30 – 21:00",
  },
  {
    days: "Donderdag & Vrijdag",
    lunch: "11:30 – 13:30",
    dinner: "17:30 – 21:30",
  },
  {
    days: "Zaterdag & Zondag",
    lunch: "Gesloten",
    dinner: null,
  },
] as const;

export interface PastaOption {
  id: string;
  name: string;
  subtitle: string;
  tag?: string;
}

export interface SauceOption {
  id: string;
  name: string;
  description: string;
  accentColor: string;
  badge?: string;
  tags: string[];
}

export interface ToppingOption {
  name: string;
  category: "Vlees" | "Vis" | "Veggie & Extra";
}

export const PASTA_BASES: PastaOption[] = [
  {
    id: "spirelli",
    name: "Klassieke Spirelli",
    subtitle: "Al dente gedraaide spirelli die elke saus perfect vasthoudt.",
    tag: "Meest gekozen",
  },
  {
    id: "volkoren",
    name: "Volkoren Spirelli",
    subtitle: "Extra vezels en volle smaak, even smeuïg met elke saus.",
    tag: "Vezelrijk",
  },
  {
    id: "glutenvrij",
    name: "Glutenvrije Pasta",
    subtitle: "Speciaal apart bereid zodat iedereen mee kan genieten.",
    tag: "Glutenvrij",
  },
];

export const SAUCES: SauceOption[] = [
  {
    id: "mac-and-cheese",
    name: "Benne's Mac & Cheese",
    description:
      "Dé huisspecialiteit van Benne: rijke kaassaus met krokante spekjes en een geheime kruidenmix.",
    accentColor: "#F2941D",
    badge: "Benne's Favoriet",
    tags: ["Huisgemaakt", "Signature"],
  },
  {
    id: "bolognese",
    name: "Bolognese",
    description:
      "Traag gegaarde, rijk gevulde tomatensaus met mals gehakt en Italiaanse kruiden.",
    accentColor: "#D9462B",
    tags: ["Klassieker", "Huisgemaakt"],
  },
  {
    id: "champignonroom",
    name: "Champignonroomsaus",
    description:
      "Zachte, volle roomsaus met verse champignons — comfort food op z'n best.",
    accentColor: "#B68D5E",
    tags: ["Veggie", "Romig"],
  },
  {
    id: "arrabbiata",
    name: "Arrabbiata",
    description:
      "Pittige tomatensaus met look en chili voor wie houdt van een stevige kick.",
    accentColor: "#C8321F",
    tags: ["Veggie", "Pikant"],
  },
  {
    id: "curry",
    name: "Currysaus",
    description:
      "Zacht gekruide, romige currysaus — topcombinatie met kip of scampi.",
    accentColor: "#E5A01A",
    tags: ["Huisgemaakt"],
  },
  {
    id: "kaassaus",
    name: "Klassieke Kaassaus",
    description:
      "Pure, smeuïge kaassaus afgewerkt met vers geraspte gruyère.",
    accentColor: "#E8B638",
    tags: ["Veggie", "Kindvriendelijk"],
  },
];

export const TOPPINGS: ToppingOption[] = [
  { name: "Kipreepjes", category: "Vlees" },
  { name: "Krokante spekblokjes", category: "Vlees" },
  { name: "Gekruid gehakt", category: "Vlees" },
  { name: "Scampi's", category: "Vis" },
  { name: "Verse zalm", category: "Vis" },
  { name: "Gegrilde groentjes", category: "Veggie & Extra" },
  { name: "Extra gruyèrekaas", category: "Veggie & Extra" },
];

export const EXTRAS = [
  "Verse salades",
  "Frisdranken & koude dranken",
  "Extra kaas of topping naar keuze",
];

// West-Vlaamse quote placeholder — vervang dit makkelijk zodra Benne zijn eigen zin doorgeeft!
export const BENNE_QUOTE = {
  dialect:
    "Geen chichi, gewoon nen goeien bak pasta mee veel saus en e klapke an den toog.",
  attribution: "Benne — Sint-Elisabethwijk, Kortrijk",
};

export const STORY_MILESTONES = [
  {
    period: "De beginjaren",
    title: "Benne's Broodjes in de Sint-Elisabethwijk",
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
    text: "Met een vernieuwd, warm interieur en een helder menu heropende Benne zijn zaak als pastabar — minder drukte achter de schermen, meer tijd voor de mensen voor de toog.",
  },
];
