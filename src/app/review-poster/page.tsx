import type { Metadata } from "next";
import { ReviewPosterClient } from "@/components/ReviewPosterClient";

export const metadata: Metadata = {
  title: "A4 Review Poster",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ReviewPosterPage() {
  return <ReviewPosterClient />;
}
