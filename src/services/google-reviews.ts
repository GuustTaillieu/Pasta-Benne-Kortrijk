import { cacheLife } from "next/cache";
import { MAPS_URL } from "@/constants/seo";

export interface GoogleReviewItem {
  author: string;
  relativeTime: string;
  text: string;
  rating: number;
}

export interface SyncedGoogleReviews {
  rating: number;
  reviewCountLabel: string;
  mapsUrl: string;
  isLiveSynced: boolean;
  reviews: GoogleReviewItem[];
}

const FALLBACK_REVIEWS: SyncedGoogleReviews = {
  rating: 4.9,
  reviewCountLabel: "200+ Google reviews",
  mapsUrl: MAPS_URL,
  isLiveSynced: false,
  reviews: [
    {
      author: "Gewaardeerd om porties",
      relativeTime: "Google Maps",
      text: "Royale bekers pasta met lekkere saus tot helemaal onderaan. Altijd vriendelijk ontvangen door Benne.",
      rating: 5,
    },
    {
      author: "Gewaardeerd om smaak",
      relativeTime: "Google Maps",
      text: "De Mac & Cheese, scampi en gekruide kip vallen telkens weer in de smaak en zijn vlot klaar.",
      rating: 5,
    },
    {
      author: "Gewaardeerd om sfeer",
      relativeTime: "Google Maps",
      text: "Een gezellige buurtzaak in Sint-Elisabeth waar je altijd buiten wandelt met een glimlach.",
      rating: 5,
    },
  ],
};

interface PlacesApiReview {
  rating?: number;
  publishTime?: string;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
}

/**
 * Haalt wekelijks de 3 meest recente 5-sterren Google reviews op via Google Places API (New)
 * zodra GOOGLE_PLACES_API_KEY en GOOGLE_PLACE_ID zijn ingesteld.
 */
export async function getSyncedGoogleReviews(): Promise<SyncedGoogleReviews> {
  "use cache";
  cacheLife("weeks");

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) {
    return FALLBACK_REVIEWS;
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=nl`,
      {
        signal: AbortSignal.timeout(4000),
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
        },
      },
    );
    if (!res.ok) return FALLBACK_REVIEWS;

    const data = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: PlacesApiReview[];
    };

    const fiveStar = (data.reviews ?? [])
      .filter((r) => r.rating === 5 && Boolean(r.text?.text?.trim()))
      .sort((a, b) =>
        (b.publishTime ?? "").localeCompare(a.publishTime ?? ""),
      )
      .slice(0, 3)
      .map((r) => ({
        author: r.authorAttribution?.displayName?.trim() || "Google klant",
        relativeTime: r.relativePublishTimeDescription?.trim() || "Recent",
        text: r.text!.text!.trim(),
        rating: 5,
      }));

    if (fiveStar.length === 0) return FALLBACK_REVIEWS;

    return {
      rating: data.rating ?? 4.9,
      reviewCountLabel: data.userRatingCount
        ? `${data.userRatingCount} Google reviews`
        : "200+ Google reviews",
      mapsUrl: data.googleMapsUri || MAPS_URL,
      isLiveSynced: true,
      reviews: fiveStar,
    };
  } catch {
    return FALLBACK_REVIEWS;
  }
}
