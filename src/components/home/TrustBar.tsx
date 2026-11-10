"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { Handshake, Wallet, Zap, Truck } from "lucide-react";

export function TrustBar() {
  const { t } = useLanguage();

  const items = [
    { icon: Handshake, label: t.trustBar.directBuyer },
    { icon: Wallet, label: t.trustBar.quickPayment },
    { icon: Zap, label: t.trustBar.fastService },
    { icon: Truck, label: t.trustBar.freeTowing },
  ];

  return (
    <section className="bg-soft py-6" aria-label="Key benefits">
      <Container>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className={`flex items-center gap-3 ${
                i < items.length - 1 ? "lg:border-e lg:border-gray-light lg:pe-4" : ""
              }`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                <Icon className="size-5 rtl-flip" aria-hidden />
              </span>
              <span className="text-sm font-bold text-ink sm:text-base">{label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
