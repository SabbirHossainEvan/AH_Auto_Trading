"use client";

import { business } from "@/lib/constants";
import { BrandButton } from "./BrandButton";
import { Phone } from "lucide-react";
import type { ReactNode } from "react";

interface CallButtonProps {
  children: ReactNode;
  variant?: "yellow" | "navy" | "outline" | "outlineOnDark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CallButton({
  children,
  variant = "yellow",
  size = "md",
  className,
}: CallButtonProps) {
  return (
    <BrandButton
      asLink
      href={`tel:${business.phone.replace(/\s+/g, "")}`}
      variant={variant}
      size={size}
      className={className}
    >
      <Phone className="size-4 rtl-flip" aria-hidden />
      {children}
    </BrandButton>
  );
}
