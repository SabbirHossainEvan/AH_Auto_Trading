"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  /** Compact pill style. */
  variant?: "pill" | "minimal";
}

export function LanguageSwitcher({
  className,
  variant = "pill",
}: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  if (variant === "minimal") {
    return (
      <button
        type="button"
        onClick={() => setLang(lang === "en" ? "ar" : "en")}
        className={cn(
          "inline-flex h-9 items-center gap-1 rounded-md border border-white/20 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10",
          className,
        )}
        aria-label="Toggle language"
      >
        {lang === "en" ? "AR" : "EN"}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-white/20 bg-white/5 p-0.5 text-xs font-bold",
        className,
      )}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={cn(
          "rounded-full px-3 py-1 transition-colors",
          lang === "en"
            ? "bg-yellow text-navy"
            : "text-white/70 hover:text-white",
        )}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ar")}
        className={cn(
          "rounded-full px-3 py-1 transition-colors",
          lang === "ar"
            ? "bg-yellow text-navy"
            : "text-white/70 hover:text-white",
        )}
        aria-pressed={lang === "ar"}
      >
        AR
      </button>
    </div>
  );
}
