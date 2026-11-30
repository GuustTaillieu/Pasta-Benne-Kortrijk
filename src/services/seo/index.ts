import type { Metadata } from "next";
import {
  IS_PREVIEW_DEPLOYMENT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TITLE_DEFAULT,
  SITE_TITLE_TEMPLATE,
  SITE_URL,
} from "@/constants/seo";
import type { RouteDescriptor } from "@/types/seo";
import {
  buildBreadcrumbJsonLd,
  buildRestaurantJsonLd,
  buildWebSiteJsonLd,
  canonicalUrl,
} from "./structured-data";

export {
  buildBreadcrumbJsonLd,
  buildRestaurantJsonLd,
  buildWebSiteJsonLd,
  canonicalUrl,
};

export const ROUTES: RouteDescriptor[] = [
  {
    path: "/",
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION,
    indexable: true,
  },
  {
    path: "/menu",
    title: "Menu & Sauzen",
    description:
      "Bekijk de pastasoorten (spirelli, volkoren, glutenvrij), huisgemaakte sauzen zoals Benne's Mac & Cheese en verse toppings van Pasta Benne in Kortrijk.",
    indexable: true,
  },
  {
    path: "/over-ons",
    title: "Over Benne",
    description:
      "Maak kennis met Benjamin 'Benne' Reynaert achter Pasta Benne in de Sint-Elisabethwijk in Kortrijk. Van Benne's Broodjes naar verse pasta met een babbel.",
    indexable: true,
  },
];

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE_DEFAULT,
    template: SITE_TITLE_TEMPLATE,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Benjamin Reynaert" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: canonicalUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: canonicalUrl("/"),
    siteName: SITE_NAME,
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE_PATH,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: "Pasta Benne in Kortrijk: vers bereide pastaboxen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE_DEFAULT,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
  robots: {
    index: !IS_PREVIEW_DEPLOYMENT,
    follow: !IS_PREVIEW_DEPLOYMENT,
    googleBot: {
      index: !IS_PREVIEW_DEPLOYMENT,
      follow: !IS_PREVIEW_DEPLOYMENT,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function buildMetadata(route: RouteDescriptor): Metadata {
  const url = canonicalUrl(route.path);
  const image = route.ogImage || OG_IMAGE_PATH;
  const fullTitle =
    route.path === "/" ? route.title : `${route.title} | ${SITE_NAME}`;

  return {
    title: route.path === "/" ? { absolute: route.title } : route.title,
    description: route.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description: route.description,
      images: [
        {
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: route.description,
      images: [image],
    },
  };
}
