/**
 * Strakke vector-illustratie van een spirelli/fusilli, gebaseerd op het
 * silhouet in het Pasta Benne logo.
 */
export function SpirelliSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 48"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 10c6 0 9 7 13 14 4 7 7 14 13 14 2 0 4-1 5-3-4-2-7-8-10-14C29 14 25 6 17 6c-3 0-5 2-5 4Z" />
      <path d="M31 10c6 0 9 7 13 14 4 7 7 14 13 14 2 0 4-1 5-3-4-2-7-8-10-14C48 14 44 6 36 6c-3 0-5 2-5 4Z" />
      <path d="M50 10c6 0 9 7 13 14 4 7 7 14 13 14 2 0 4-1 5-3-4-2-7-8-10-14C67 14 63 6 55 6c-3 0-5 2-5 4Z" />
      <path d="M69 10c6 0 9 7 13 14 4 7 7 14 13 14 2 0 4-1 5-3-4-2-7-8-10-14C86 14 82 6 74 6c-3 0-5 2-5 4Z" />
      <path d="M88 10c6 0 9 7 13 14 3 5 6 10 10 12 2-2 3-5 1-8-4-7-7-14-14-18-3-2-7-2-10 0Z" />
      <path
        d="M8 29c4 5 8 9 13 9 3 0 5-2 6-4-4-2-7-6-10-11-2-3-5-5-8-4-3 1-3 6-1 10Z"
        opacity="0.7"
      />
    </svg>
  );
}
