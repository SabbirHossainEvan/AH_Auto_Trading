"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { HashLink } from "@/components/router/Link";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { BrandBadge } from "@/components/common/BrandBadge";
import type { Car } from "@/data/cars";
import { Gauge, Cog, Fuel, ArrowRight, MessageCircle } from "lucide-react";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const { t, lang } = useLanguage();
  const carName = `${car.brand} ${car.model} ${car.year}`;

  const specs: { icon: typeof Gauge; label: string; value: string | null }[] = [
    { icon: Gauge, label: t.carCard.mileage, value: car.mileage },
    { icon: Cog, label: t.carCard.transmission, value: car.transmission },
    { icon: Fuel, label: t.carCard.fuelType, value: car.fuelType },
  ];

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-gray-light bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={car.images[0]}
          alt={`${car.year} ${car.brand} ${car.model} — sample listing`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute start-3 top-3">
          <BrandBadge variant="navy" className="bg-navy/90 backdrop-blur-sm">
            {car.year}
          </BrandBadge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between text-xs text-body">
          <span className="font-semibold uppercase tracking-wide">{car.brand}</span>
        </div>

        <h3 className="text-lg font-bold leading-snug text-ink">{carName}</h3>

        <div className="grid grid-cols-2 gap-2">
          {specs
            .filter((s) => s.value)
            .map((s) => (
              <div key={s.label} className="flex items-center gap-1.5 text-xs text-body">
                <s.icon className="size-3.5 text-brand rtl-flip" aria-hidden />
                <span className="font-semibold">{s.value}</span>
              </div>
            ))}
        </div>

        <div className="mt-1">
          {car.price != null ? (
            <span className="inline-flex items-center rounded-md bg-yellow/15 px-3 py-1 text-sm font-extrabold text-ink">
              {car.price.toLocaleString()} SAR
            </span>
          ) : (
            <BrandBadge variant="soft">{t.carCard.contactForPrice}</BrandBadge>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-gray-light pt-3">
          <HashLink
            to={`cars/${car.slug}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-navy transition-colors hover:text-brand"
          >
            {t.carCard.viewDetails}
            <ArrowRight className="size-4 rtl-flip" aria-hidden />
          </HashLink>
          <button
            type="button"
            onClick={() => openWhatsApp(whatsappMessages.carInquiry(lang, carName))}
            aria-label={t.carCard.whatsappInquiry}
            className="inline-flex size-9 items-center justify-center rounded-md bg-[#25D366] text-white transition hover:brightness-95"
          >
            <MessageCircle className="size-4 rtl-flip" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}
