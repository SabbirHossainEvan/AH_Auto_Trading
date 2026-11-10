import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BrandBadgeProps {
  children: ReactNode;
  variant?: "yellow" | "navy" | "soft" | "yellowTint" | "white";
  className?: string;
}

/** Small pill badge used across the UI. */
export function BrandBadge({ children, variant = "soft", className }: BrandBadgeProps) {
  const variantClasses: Record<NonNullable<BrandBadgeProps["variant"]>, string> = {
    yellow: "bg-yellow text-navy",
    navy: "bg-navy text-white",
    soft: "bg-soft text-body",
    yellowTint: "bg-yellow/15 text-ink",
    white: "bg-white text-navy",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
