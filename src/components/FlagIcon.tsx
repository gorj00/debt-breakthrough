import { cn } from "@/lib/utils";

export type FlagCountry = "gb" | "cz";

type FlagIconProps = {
  country: FlagCountry;
  className?: string;
  title?: string;
};

/** Small flag for language UI — SVG avoids broken regional-indicator emoji on Windows. */
export function FlagIcon({ country, className, title }: FlagIconProps) {
  return (
    <span
      className={cn(
        "inline-flex h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px] border border-black/10 shadow-sm",
        className,
      )}
      aria-hidden={title ? undefined : true}
      title={title}
    >
      {country === "cz" ? <CzechFlagSvg /> : <GbFlagSvg />}
    </span>
  );
}

function CzechFlagSvg() {
  return (
    <svg viewBox="0 0 30 20" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="30" height="10" fill="#fff" />
      <rect y="10" width="30" height="10" fill="#d7141a" />
      <path d="M0 0 L15 10 L0 20 Z" fill="#11457e" />
    </svg>
  );
}

function GbFlagSvg() {
  return (
    <svg viewBox="0 0 60 40" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 L60 40 M60 0 L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0 V40 M0 20 H60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0 V40 M0 20 H60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
