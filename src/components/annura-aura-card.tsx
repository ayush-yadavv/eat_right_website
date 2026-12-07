import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface AnnuraAuraCardProps extends React.ComponentProps<typeof Card> {
  glowType?: "sage" | "error" | "none";
  doubleBezel?: boolean;
  shellClassName?: string;
}

export function AnnuraAuraCard({
  children,
  glowType = "none",
  doubleBezel = false,
  shellClassName,
  className,
  ...props
}: AnnuraAuraCardProps) {
  const innerCard = (
    <Card
      className={cn(
        "border border-border/85 bg-surface p-6 shadow-none",
        doubleBezel
          ? "rounded-[calc(2rem-0.375rem)] sm:rounded-[calc(2rem-0.5rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
          : "rounded-2xl shadow-xs",
        glowType !== "none" && `shadow-aura-${glowType}`,
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );

  if (!doubleBezel) {
    return innerCard;
  }

  return (
    <div
      className={cn(
        "rounded-[2rem] bg-foreground/[0.03] dark:bg-white/[0.035] p-1.5 sm:p-2 ring-1 ring-border/45",
        shellClassName
      )}
    >
      {innerCard}
    </div>
  );
}
