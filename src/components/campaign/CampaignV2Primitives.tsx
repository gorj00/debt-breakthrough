import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function CampaignShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {children}
    </div>
  );
}

export function CampaignContent({ children }: { children: ReactNode }) {
  return (
    <main className="py-14 md:py-20">
      <div className="container mx-auto px-4 flex justify-center">
        <div className="max-w-[804px] w-full space-y-14 md:space-y-16">{children}</div>
      </div>
    </main>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 border-t border-border pt-12 first:border-t-0 first:pt-0", className)}
    >
      {children}
    </section>
  );
}

export function SectionCard({
  children,
  className,
  accent,
}: {
  children: ReactNode;
  className?: string;
  accent?: "default" | "muted" | "accent" | "blue" | "green";
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-6 md:p-8",
        accent === "muted" && "border-border bg-muted/30",
        accent === "accent" && "border-primary/15 bg-primary/[0.03]",
        accent === "blue" && "border-blue-100 bg-blue-50/50",
        accent === "green" && "border-primary/20 bg-primary/[0.06]",
        accent === "default" && "border-border bg-card",
        !accent && "border-border bg-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  icon: Icon,
  accent,
}: {
  children: ReactNode;
  icon?: LucideIcon;
  accent?: "blue" | "green";
}) {
  const iconClass =
    accent === "blue"
      ? "text-blue-600"
      : accent === "green"
        ? "text-primary"
        : "text-primary";
  return (
    <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
      {Icon ? <Icon className={cn("h-3.5 w-3.5", iconClass)} strokeWidth={2} /> : null}
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const sizes = {
    h1: "text-4xl sm:text-5xl md:text-[3.25rem] font-semibold tracking-tight leading-[1.08]",
    h2: "text-2xl md:text-3xl font-semibold tracking-tight leading-tight",
    h3: "text-lg md:text-xl font-semibold tracking-tight",
  };
  return <Tag className={cn("text-foreground", sizes[Tag], className)}>{children}</Tag>;
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-base md:text-lg text-muted-foreground leading-relaxed", className)}>
      {children}
    </p>
  );
}

export function BrowserMockup({
  src,
  alt,
  caption,
  label,
}: {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}) {
  return (
    <div className="space-y-3">
      {label ? (
        <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </p>
      ) : null}
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
          </div>
          <div className="flex-1 rounded bg-background px-2 py-0.5 text-center text-[10px] text-muted-foreground">
            owino.app
          </div>
        </div>
        <img src={src} alt={alt} className="w-full h-auto block" />
      </div>
      <p className="text-center text-sm text-muted-foreground">{caption}</p>
    </div>
  );
}

export function CheckRow({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 text-sm md:text-base text-foreground">
      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
    </li>
  );
}

export function NoteBox({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground", className)}>
      {children}
    </div>
  );
}

export function StatHighlight({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-1">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="text-xl md:text-2xl font-semibold text-foreground">{value}</p>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

export function DividerTitle({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="h-px flex-1 bg-border" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground shrink-0">
        {children}
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
