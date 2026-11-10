import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "yellow" | "navy" | "outline" | "outlineOnDark" | "whatsapp" | "yellowOutline";
type Size = "sm" | "md" | "lg";

interface BrandButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  /** Render as a link instead — pass href */
  asLink?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-base",
};

const variantClasses: Record<Variant, string> = {
  yellow:
    "bg-yellow text-navy hover:bg-yellow-light shadow-sm",
  navy: "bg-navy text-white hover:bg-navy-2 shadow-sm",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white bg-transparent",
  outlineOnDark:
    "border-2 border-white/80 text-white hover:bg-white hover:text-navy bg-transparent",
  yellowOutline:
    "border-2 border-yellow text-yellow hover:bg-yellow hover:text-navy bg-transparent",
  whatsapp:
    "bg-[#25D366] text-white hover:brightness-95 shadow-sm",
};

export function BrandButton({
  variant = "yellow",
  size = "md",
  className,
  children,
  asLink,
  href,
  target,
  rel,
  ...props
}: BrandButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-wide transition-all duration-200 active:scale-[0.98] whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60",
    sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (asLink && href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
