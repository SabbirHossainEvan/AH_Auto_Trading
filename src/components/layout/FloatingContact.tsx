"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import { business, } from "@/lib/constants";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { Phone, MessageCircle } from "lucide-react";

export function FloatingContact() {
  const { lang, t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 150);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div
      className="fixed bottom-6 end-4 z-40 flex flex-col items-center gap-3"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-hidden={!mounted}
    >
      {/* WhatsApp button (top) */}
      <button
        type="button"
        onClick={() => openWhatsApp(whatsappMessages.general(lang))}
        aria-label={t.common.whatsapp}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all duration-300 hover:brightness-95 focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <MessageCircle className="size-7" aria-hidden />
      </button>
      {/* Call button (bottom) */}
      <a
        href={`tel:${business.phone.replace(/\s+/g, "")}`}
        aria-label={t.common.callNow}
        className={`flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg shadow-black/20 transition-all duration-300 hover:bg-navy-2 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        <Phone className="size-6 rtl-flip" aria-hidden />
      </a>
    </div>
  );
}
