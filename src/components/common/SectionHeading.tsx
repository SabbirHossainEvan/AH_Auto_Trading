import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  /** On dark backgrounds, use light text */
  onDark?: boolean;
  className?: string;
  /** Render an extra node at the end (e.g. "View All" link) */
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  onDark = false,
  className,
  action,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-start",
        action && "sm:flex-row sm:items-end sm:justify-between sm:text-start",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", align === "center" && !action && "items-center")}>
        {eyebrow && (
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.18em]",
              onDark ? "text-yellow" : "text-brand",
            )}
          >
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "font-extrabold tracking-tight text-2xl sm:text-3xl lg:text-4xl leading-tight",
            onDark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "text-sm sm:text-base max-w-2xl",
              onDark ? "text-white/70" : "text-body",
              align === "center" && !action && "mx-auto",
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
