import { cn } from "@/lib/utils";

type HeroVisualProps = {
  src: string;
  alt: string;
  accent: "budget" | "debt";
  badgeLabel: string;
  badgeValue: string;
  className?: string;
  align?: "left" | "right";
};

const accentStyles = {
  budget: {
    ring: "from-budget-accent/30 via-budget-accent/5 to-transparent",
    badgeBorder: "border-budget-accent/25",
    badgeValue: "text-budget-accent",
    glow: "bg-budget-accent/20",
  },
  debt: {
    ring: "from-primary/30 via-primary/5 to-transparent",
    badgeBorder: "border-primary/25",
    badgeValue: "text-primary",
    glow: "bg-primary/20",
  },
};

const HeroVisual = ({ src, alt, accent, badgeLabel, badgeValue, className, align = "left" }: HeroVisualProps) => {
  const styles = accentStyles[accent];
  const badgePosition = align === "right" ? "-left-2 sm:-left-4" : "-right-2 sm:-right-4";

  return (
    <div className={cn("relative max-w-sm", align === "right" && "ml-auto", className)}>
      <div
        className={cn(
          "pointer-events-none absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br opacity-70 blur-xl",
          styles.glow,
        )}
        aria-hidden
      />
      <div
        className={cn(
          "pointer-events-none absolute -inset-px rounded-[1.35rem] bg-gradient-to-br",
          styles.ring,
        )}
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-[1.25rem] border border-white/60 bg-card/40 p-1 shadow-[0_24px_60px_-20px_hsl(220_13%_18%/0.35)] backdrop-blur-sm ring-1 ring-border/30">
        <img src={src} alt={alt} className="aspect-[4/3] w-full rounded-[1rem] object-cover" />
      </div>
      <div
        className={cn(
          "absolute -bottom-3 rounded-2xl border bg-card/95 px-4 py-2.5 shadow-elegant backdrop-blur-md",
          badgePosition,
          styles.badgeBorder,
        )}
      >
        <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{badgeLabel}</div>
        <div className={cn("text-lg font-bold", styles.badgeValue)}>{badgeValue}</div>
      </div>
    </div>
  );
};

export default HeroVisual;
