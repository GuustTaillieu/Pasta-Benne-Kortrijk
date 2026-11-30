/**
 * Geïnspireerd op de witte & oranje lijntekeningen op het raam van Pasta Benne.
 */
export function PastaBoxDecalSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Vork */}
      <path
        d="M84 22L108 106M84 22C80 23 78 27 80 32L102 108M104 106L114 140M108 106L117 137M112 105L120 134M100 108L110 142"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Geopende kartonnen pastabox */}
      <path
        d="M52 126L146 138L192 98L98 88L52 126Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M52 126L78 198L142 214L146 138"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M142 214L196 178L192 98"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Uitgeklapte flappen */}
      <path
        d="M52 126L22 102L58 84L98 88"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M146 138L182 154L224 116L192 98"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M98 88L116 56L176 62L192 98"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Spirelli krullen in de doos */}
      <path
        d="M78 118C88 104 102 104 110 116C118 128 134 126 142 114C150 102 166 104 174 114"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M92 128C104 116 118 118 128 128C138 138 152 134 160 122"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
