"use client";

import Image from "next/image";
import { useState } from "react";
import { IconStarFilled } from "@tabler/icons-react";
import { Printer, RotateCcw, Upload } from "lucide-react";

export function ReviewPosterClient() {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  function handleQrUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setQrDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="min-h-screen bg-stone-200 py-8 px-4 print:bg-transparent print:p-0">
      {/* Werkbalk enkel zichtbaar op scherm, verdwijnt bij afdrukken / PDF */}
      <div className="mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest/15 bg-white p-4 shadow-sm print:hidden">
        <div>
          <p className="font-display text-xl font-extrabold uppercase tracking-tight text-forest">
            A4 Review Poster (Printklaar)
          </p>
          <p className="text-xs text-forest/70">
            Voeg optioneel je Google QR-afbeelding in of druk leeg af en plak hem
            in het middenkader.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-forest/20 bg-cream px-4 py-2 text-xs font-bold text-forest hover:border-forest">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            QR-code plaatsen
            <input
              type="file"
              accept="image/*"
              onChange={handleQrUpload}
              className="sr-only"
            />
          </label>

          {qrDataUrl && (
            <button
              type="button"
              onClick={() => setQrDataUrl(null)}
              className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 px-3 py-2 text-xs font-semibold text-forest/75 hover:text-forest"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Leegmaken
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2 text-xs font-extrabold text-forest shadow-sm hover:bg-amber-hover"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print / Opslaan als A4 PDF
          </button>
        </div>
      </div>

      {/* Exact A4-formaat blad (210mm x 297mm) */}
      <div className="relative mx-auto flex h-[297mm] w-[210mm] flex-col justify-between overflow-hidden bg-cream text-forest shadow-2xl print:h-[297mm] print:w-[210mm] print:shadow-none">
        {/* Rode blokjesrand bovenaan */}
        <div className="checkered-strip h-[18px] w-full shrink-0" />

        {/* Decoratieve vintage inkt-illustraties in de hoeken */}
        <Image
          src="/images/sketches/tomato-slice.png"
          alt=""
          width={299}
          height={296}
          className="pointer-events-none absolute -left-8 top-24 h-36 w-36 -rotate-12 opacity-15"
        />
        <Image
          src="/images/sketches/spirelli-classic.png"
          alt=""
          width={620}
          height={576}
          className="pointer-events-none absolute -right-6 top-28 h-40 w-44 rotate-12 opacity-35"
        />
        <Image
          src="/images/sketches/mushroom-slice.png"
          alt=""
          width={329}
          height={284}
          className="pointer-events-none absolute -left-4 bottom-24 h-36 w-40 rotate-6 opacity-15"
        />
        <Image
          src="/images/sketches/basil-garlic.png"
          alt=""
          width={301}
          height={272}
          className="pointer-events-none absolute -right-4 bottom-24 h-36 w-40 -rotate-12 opacity-15"
        />

        {/* Hoofdinhoud van de A4-poster */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-between px-14 py-10 text-center">
          {/* Logo & handgeschreven begroeting */}
          <div className="flex flex-col items-center">
            <Image
              src="/images/logo-mark.png"
              alt="Pasta Benne"
              width={274}
              height={199}
              className="h-28 w-auto"
              priority
            />
            <p className="mt-4 font-hand text-4xl font-bold text-terracotta">
              Good food, good people
            </p>
          </div>

          {/* Grote titel + 5 sterren */}
          <div className="space-y-3">
            <h1 className="font-display text-[4.5rem] font-extrabold uppercase leading-[0.88] tracking-tight text-forest">
              Smaakte het?
              <span className="block text-terracotta">Laat een review!</span>
            </h1>

            <div className="flex justify-center gap-2 pt-1 text-amber">
              {[1, 2, 3, 4, 5].map((n) => (
                <IconStarFilled
                  key={n}
                  className="h-9 w-9"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          {/* Vrij middenvak voor de Google QR-code (90mm x 90mm) */}
          <div className="relative flex flex-col items-center">
            <span className="mb-2.5 rounded-full bg-forest px-5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-cream">
              Scan de QR-code
            </span>

            <div className="relative flex h-[86mm] w-[86mm] items-center justify-center rounded-[1.75rem] border-[3px] border-forest bg-white p-5 shadow-md">
              {qrDataUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={qrDataUrl}
                  alt="Google Review QR-code"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-2xl border-2 border-dashed border-forest/20 print:border-transparent" />
              )}
            </div>

            <p className="mt-3 font-hand text-3xl font-bold text-forest">
              Elke ster helpt enorm. Merci!
            </p>
          </div>

          {/* Adresbalk onderaan */}
          <div className="space-y-1">
            <p className="font-display text-2xl font-extrabold uppercase tracking-wider text-forest">
              Pasta Benne · Kortrijk
            </p>
            <p className="text-sm font-semibold tracking-wide text-forest/70">
              Burgemeester Danneelstraat 63, Sint-Elisabethwijk
            </p>
          </div>
        </div>

        {/* Rode blokjesrand onderaan */}
        <div className="checkered-strip h-[18px] w-full shrink-0" />
      </div>
    </div>
  );
}
