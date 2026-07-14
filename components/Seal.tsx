import { useId } from "react";
import { BRAND } from "@/lib/site";

// The "verified" stamp — encodes the curation story into the UI (spec §5).
// Purely decorative; the claim it makes is stated in text elsewhere.
export function Seal({
  className,
  text,
  solid = true,
}: {
  className?: string;
  text?: string;
  solid?: boolean;
}) {
  const pathId = useId();
  const label = text ?? `VERIFIED · ${BRAND} STANDARD · VERIFIED ·`;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {solid && (
        <circle cx="50" cy="50" r="48.5" fill="var(--color-paper)" />
      )}
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
      />
      <circle
        cx="50"
        cy="50"
        r="30"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.35"
      />
      <defs>
        <path
          id={pathId}
          d="M50,50 m-38.5,0 a38.5,38.5 0 1,1 77,0 a38.5,38.5 0 1,1 -77,0"
        />
      </defs>
      <text
        fill="currentColor"
        fontSize="8"
        fontWeight="600"
        letterSpacing="1.7"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <textPath href={`#${pathId}`}>{label}</textPath>
      </text>
      <text
        x="50"
        y="57.5"
        textAnchor="middle"
        fontSize="21"
        fill="currentColor"
      >
        ✱
      </text>
    </svg>
  );
}
