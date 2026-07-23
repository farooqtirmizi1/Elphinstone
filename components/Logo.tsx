import { site } from "@/lib/site";

type Props = {
  className?: string;
  /** Render light marks/text for dark backgrounds. */
  variant?: "dark" | "light";
  showWordmark?: boolean;
};

/**
 * Elphinstone monogram: two ascending columns inside a rounded shield —
 * heritage stability meeting upward growth.
 */
export default function Logo({
  className = "",
  variant = "dark",
  showWordmark = true,
}: Props) {
  const wordColor = variant === "light" ? "#FAF7F1" : "#0C2434";
  const subColor = variant === "light" ? "rgba(250,247,241,0.65)" : "#4A5A64";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={site.name}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1.25"
          y="1.25"
          width="37.5"
          height="37.5"
          rx="10"
          fill={variant === "light" ? "rgba(250,247,241,0.08)" : "#0C2434"}
          stroke={variant === "light" ? "rgba(250,247,241,0.35)" : "#0C2434"}
          strokeWidth="1.5"
        />
        {/* Ascending columns */}
        <rect x="11" y="22" width="4.4" height="9" rx="1.4" fill="#17A2AE" />
        <rect x="17.8" y="16" width="4.4" height="15" rx="1.4" fill="#3BBAC4" />
        <rect x="24.6" y="10" width="4.4" height="21" rx="1.4" fill="#C6A15B" />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-serif text-[1.35rem] font-600 tracking-tight"
            style={{ color: wordColor }}
          >
            Elphinstone
          </span>
          <span
            className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em]"
            style={{ color: subColor }}
          >
            Retirement Services
          </span>
        </span>
      )}
    </span>
  );
}
