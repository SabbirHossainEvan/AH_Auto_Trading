"use client";

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HashLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  onClick?: () => void;
}

/**
 * Hash-based link. Renders a plain <a href="#/path"> that updates
 * window.location.hash. Using a plain anchor (not next/link) ensures the
 * hashchange event fires reliably and there is no client-side route push to a
 * non-existent Next.js route.
 */
export function HashLink({
  to,
  children,
  className,
  "aria-label": ariaLabel,
  onClick,
}: HashLinkProps) {
  const clean = to.replace(/^\/+/, "");
  const href = clean === "" ? "#/" : `#/${clean}`;

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let the default anchor behavior set the hash; just notify external handler.
    if (onClick) onClick();
    // Default behavior already updates location.hash and fires hashchange.
    // We don't preventDefault so the URL bar updates naturally.
    void e;
  };

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={cn("transition-colors", className)}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
