import {
  BUSINESS_ADDRESS,
  BUSINESS_GEO,
  BUSINESS_PHONE_E164,
  FACEBOOK_URL,
  OG_IMAGE_PATH,
  ORDER_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/constants/seo";
import type { SyncedBusinessInfo } from "@/services/unipage-sync";
import type { BreadcrumbItem, JsonLd } from "@/types/seo";

const DAY_NAMES: Record<number, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export function buildWebSiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: canonicalUrl("/"),
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "nl-BE",
  };
}

export function buildRestaurantJsonLd(info?: SyncedBusinessInfo): JsonLd {
  const openingHoursSpecification = info
    ? info.schedule.flatMap((day) =>
        day.slots.map((slot) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: DAY_NAMES[day.dayIndex],
          opens: slot.start,
          closes: slot.end,
        })),
      )
    : [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
          opens: "11:30",
          closes: "13:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
          opens: "17:30",
          closes: "21:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Thursday", "Friday"],
          opens: "11:30",
          closes: "13:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Thursday", "Friday"],
          opens: "17:30",
          closes: "21:30",
        },
      ];

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: canonicalUrl("/"),
    image: [
      canonicalUrl(OG_IMAGE_PATH),
      canonicalUrl("/images/benne-counter-smile.jpg"),
      canonicalUrl("/images/pasta-boxes-overhead.jpg"),
    ],
    logo: canonicalUrl("/images/logo-mark.png"),
    telephone: info?.phoneE164 ?? BUSINESS_PHONE_E164,
    priceRange: "€",
    servesCuisine: ["Pasta", "Belgische pastabar", "Comfort food"],
    acceptsReservations: "False",
    hasMenu: canonicalUrl("/menu"),
    sameAs: [FACEBOOK_URL, ORDER_URL],
    founder: {
      "@type": "Person",
      name: "Benjamin Reynaert",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: info?.streetAddress ?? BUSINESS_ADDRESS.streetAddress,
      addressLocality: info?.city ?? BUSINESS_ADDRESS.addressLocality,
      postalCode: info?.postalCode ?? BUSINESS_ADDRESS.postalCode,
      addressRegion: BUSINESS_ADDRESS.addressRegion,
      addressCountry: BUSINESS_ADDRESS.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_GEO.latitude,
      longitude: BUSINESS_GEO.longitude,
    },
    openingHoursSpecification,
    potentialAction: {
      "@type": "OrderAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: ORDER_URL,
        inLanguage: "nl-BE",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      deliveryMethod: [
        "http://purl.org/goodrelations/v1#DeliveryModePickUp",
        "http://purl.org/goodrelations/v1#DeliveryModeOwnFleet",
      ],
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}
