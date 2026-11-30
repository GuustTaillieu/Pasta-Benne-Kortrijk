export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://pastabenne.be";

export const IS_PREVIEW_DEPLOYMENT =
  process.env.NEXT_PUBLIC_IS_PREVIEW === "true";

export const SITE_NAME = "Pasta Benne";
export const SITE_LOCALE = "nl_BE";
export const SITE_LANGUAGE = "nl-BE";

export const SITE_TITLE_DEFAULT =
  "Pasta Benne Kortrijk | Verse pasta in de Sint-Elisabethwijk";
export const SITE_TITLE_TEMPLATE = "%s | Pasta Benne Kortrijk";

export const SITE_DESCRIPTION =
  "Pasta Benne is de pastabar van Benjamin Reynaert in de Sint-Elisabethwijk in Kortrijk. Kies spirelli, volkoren of glutenvrije pasta met huisgemaakte saus en verse toppings. Ter plaatse eten, afhalen of laten leveren.";

export const SITE_KEYWORDS = [
  "Pasta Benne",
  "Pasta Benne Kortrijk",
  "pastabar Kortrijk",
  "Sint-Elisabethwijk Kortrijk",
  "Burgemeester Danneelstraat 63",
  "pasta afhalen Kortrijk",
  "glutenvrije pasta Kortrijk",
  "Benne's mac & cheese",
  "Benjamin Reynaert",
];

export const ORDER_URL = "https://pasta-benn.unipage.eu/";
export const FACEBOOK_URL =
  "https://www.facebook.com/p/Pasta-Benne-61583971092594/";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Pasta+Benne+Burgemeester+Danneelstraat+63+8500+Kortrijk";
// Tip: zodra Benne zijn korte "Vraag om reviews"-link uit Google Bedrijfsprofiel kopieert
// (bv. https://g.page/r/.../review), kan je die hier invullen zodat klanten meteen het reviewvenster zien.
export const GOOGLE_REVIEW_URL = MAPS_URL;

export const BUSINESS_PHONE = "0468 16 48 16";
export const BUSINESS_PHONE_E164 = "+32468164816";

export const BUSINESS_ADDRESS = {
  streetAddress: "Burgemeester Danneelstraat 63, bus 1",
  addressLocality: "Kortrijk",
  postalCode: "8500",
  addressRegion: "West-Vlaanderen",
  addressCountry: "BE",
  neighborhood: "Sint-Elisabethwijk",
} as const;

export const BUSINESS_GEO = {
  latitude: 50.8279,
  longitude: 3.2747,
} as const;

export const OG_IMAGE_PATH = "/images/pasta-boxes-window.jpg";
export const OG_IMAGE_WIDTH = 1440;
export const OG_IMAGE_HEIGHT = 1918;
