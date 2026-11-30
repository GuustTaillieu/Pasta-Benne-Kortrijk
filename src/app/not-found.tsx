import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-hand text-3xl font-bold text-terracotta">Oeps...</p>
      <h1 className="mt-2 font-display text-6xl font-extrabold uppercase tracking-tight text-forest">
        Deze pagina is al opgegeten
      </h1>
      <p className="mt-4 text-base text-forest/75">
        De pagina die je zoekt bestaat niet (meer). Geen zorgen, verse pasta is
        maar één klik weg.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3 text-sm font-bold text-forest hover:border-forest"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Terug naar Home
        </Link>
        <a
          href={ORDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-extrabold text-forest hover:bg-amber-hover"
        >
          Bestel je pasta
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
