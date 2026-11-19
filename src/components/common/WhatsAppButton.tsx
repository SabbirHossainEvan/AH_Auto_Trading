"use client";

import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { useLanguage } from "@/i18n/useLanguage";
import { BrandButton } from "./BrandButton";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

interface WhatsAppButtonProps {
  message?: string;
  children: ReactNode;
  variant?: "whatsapp" | "navy" | "outline" | "outlineOnDark" | "yellow";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** If true, use a generic service-inquiry message regardless of context. */
  generic?: boolean;
}

export function WhatsAppButton({
  message,
  children,
  variant = "whatsapp",
  size = "md",
  className,
  generic,
}: WhatsAppButtonProps) {
  const { lang } = useLanguage();
  const finalMessage =
    message ?? (generic ? whatsappMessages.general(lang) : whatsappMessages.general(lang));

  return (
    <BrandButton
      variant={variant}
      size={size}
      className={className}
      onClick={() => openWhatsApp(finalMessage)}
    >
      <MessageCircle className="size-4 rtl-flip" aria-hidden />
      {children}
    </BrandButton>
  );
}
