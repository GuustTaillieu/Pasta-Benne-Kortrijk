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
    slots: [{ start: "11:30", end: "21:00" }],
  },
  {
    dayIndex: 2,
    label: "Dinsdag",
    shortLabel: "Di",
    slots: [{ start: "11:30", end: "21:00" }],
  },
  {
    dayIndex: 3,
    label: "Woensdag",
    shortLabel: "Wo",
    slots: [{ start: "11:30", end: "21:00" }],
  },
  {
    dayIndex: 4,
    label: "Donderdag",
    shortLabel: "Do",
    slots: [{ start: "11:30", end: "21:30" }],
  },
  {
    dayIndex: 5,
    label: "Vrijdag",
    shortLabel: "Vr",
    slots: [{ start: "11:30", end: "21:30" }],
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
    hours: "11:30 tot 21:00",
    closed: false,
  },
  {
    days: "Donderdag & vrijdag",
    hours: "11:30 tot 21:30",
    closed: false,
  },
  {
    days: "Zaterdag & zondag",
    hours: "Gesloten",
    closed: true,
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
  id: string;
  name: string;
  subtitle: string;
  icons: DietaryIconKey[];
}

export interface SauceOption {
  id: string;
  name: string;
  description: string;
  accentColor: string;
  icons: DietaryIconKey[];
  dietaryNote: string;
  pairingTip: string;
}

export interface ToppingOption {
  name: string;
  icon: "meat" | "fish" | "veggie";
}

export const PASTA_BASES: PastaOption[] = [
  {
    id: "spirelli",
    name: "Klassieke Spirelli",
    subtitle: "Al dente gedraaide spirelli die elke saus goed vasthoudt.",
    icons: ["favorite"],
  },
  {
    id: "volkoren",
    name: "Volkoren Spirelli",
    subtitle: "Extra vezels en een volle beet, past bij elke saus.",
    icons: ["veggie"],
  },
  {
    id: "glutenvrij",
    name: "Glutenvrije Pasta",
    subtitle: "Apart bereid zodat ook wie glutenvrij eet mee kan genieten.",
    icons: ["glutenfree"],
  },
];

export const SAUCES: SauceOption[] = [
  {
    id: "mac-and-cheese",
    name: "Benne's Mac & Cheese",
    description:
      "De huisspecialiteit van Benne: romige kaassaus met krokante spekjes en kruiden.",
    accentColor: "#F2941D",
    icons: ["favorite", "meat"],
    dietaryNote: "Met spek en kaas",
    pairingTip: "Extra gruyère of extra spekblokjes",
  },
  {
    id: "bolognese",
    name: "Bolognese",
    description:
      "Traag gegaarde, rijk gevulde tomatensaus met mals gehakt en Italiaanse kruiden.",
    accentColor: "#D9462B",
    icons: ["meat"],
    dietaryNote: "Met runds- en varkensgehakt",
    pairingTip: "Vers geraspte gruyère",
  },
  {
    id: "champignonroom",
    name: "Champignonroomsaus",
    description:
      "Zachte, volle roomsaus met verse champignons voor pure comfort.",
    accentColor: "#B68D5E",
    icons: ["veggie"],
    dietaryNote: "Vegetarisch",
    pairingTip: "Kipreepjes of gegrilde groentjes",
  },
  {
    id: "arrabbiata",
    name: "Arrabbiata",
    description:
      "Pittige tomatensaus met look en chili voor wie houdt van een stevige kick.",
    accentColor: "#C8321F",
    icons: ["veggie", "spicy"],
    dietaryNote: "Vegetarisch en pikant",
    pairingTip: "Scampi's of kipreepjes",
  },
  {
    id: "curry",
    name: "Currysaus",
    description:
      "Zacht gekruide, romige currysaus met een warme toets.",
    accentColor: "#E5A01A",
    icons: ["veggie"],
    dietaryNote: "Vegetarisch",
    pairingTip: "Kipreepjes of scampi's",
  },
  {
    id: "kaassaus",
    name: "Klassieke Kaassaus",
    description:
      "Pure, smeuïge kaassaus afgewerkt met vers geraspte gruyère.",
    accentColor: "#E8B638",
    icons: ["veggie"],
    dietaryNote: "Vegetarisch en kindvriendelijk",
    pairingTip: "Spekblokjes of ham",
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
  attribution: "~ Benne",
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
