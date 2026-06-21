import { cn } from "@/lib/utils";
import DualProductBridge from "@/components/Landing/DualProductBridge";

type SplitPaneProps = {
  id?: string;
  className?: string;
  minHeight?: string;
  budgetContent: React.ReactNode;
  debtContent: React.ReactNode;
  bridge?: "floating" | "ribbon" | "none";
  footerContent?: React.ReactNode;
};

const SplitPane = ({
  id,
  className,
  minHeight = "min-h-0",
  budgetContent,
  debtContent,
  bridge = "ribbon",
  footerContent,
}: SplitPaneProps) => {
  return (
    <section id={id} className={cn("relative overflow-hidden bg-landing-unified", className)}>
      <div className="pointer-events-none absolute inset-0 bg-landing-mesh" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(0_0%_100%/0.9),transparent_55%)]" aria-hidden />

      {bridge === "ribbon" && (
        <div className="relative z-10 px-6 pb-2 pt-12 sm:px-10 lg:px-12 lg:pt-16">
          <DualProductBridge variant="ribbon" />
        </div>
      )}

      <div className={cn("relative z-0 grid lg:grid-cols-2", minHeight)}>
        <div className="relative px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
          <div className="pointer-events-none absolute inset-0 bg-budget-tint" aria-hidden />
          <div className="pointer-events-none absolute -left-20 top-1/4 h-48 w-48 rounded-full bg-budget-accent/10 blur-3xl" aria-hidden />
          <div className="relative">{budgetContent}</div>
        </div>

        {bridge === "floating" && (
          <div className="relative z-20 col-span-full px-6 py-2 lg:hidden">
            <DualProductBridge variant="floating" />
          </div>
        )}

        <div className="relative px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
          <div className="pointer-events-none absolute inset-0 bg-debt-tint" aria-hidden />
          <div className="pointer-events-none absolute -right-20 bottom-1/4 h-48 w-48 rounded-full bg-primary/10 blur-3xl" aria-hidden />
          <div className="relative">{debtContent}</div>
        </div>
      </div>

      {bridge === "floating" && (
        <div className="pointer-events-none absolute left-1/2 top-[46%] z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <DualProductBridge variant="floating" />
        </div>
      )}

      <div
        className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border/50 to-transparent lg:block"
        aria-hidden
      />

      {footerContent && (
        <div className="relative z-10 border-t border-border/40 bg-gradient-to-b from-background/50 to-background/90 px-6 py-12 backdrop-blur-md sm:px-10">
          {footerContent}
        </div>
      )}
    </section>
  );
};

export default SplitPane;
