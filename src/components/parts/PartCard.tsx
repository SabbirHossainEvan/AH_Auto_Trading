"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { BrandBadge } from "@/components/common/BrandBadge";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import type { Part } from "@/data/parts";
import { MessageCircle } from "lucide-react";

interface PartCardProps {
  part: Part;
}

export function PartCard({ part }: PartCardProps) {
  const { t, lang } = useLanguage();
  const categoryLabel = t.categories[part.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-gray-light bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={part.image}
          alt={`${part.name} — sample spare part listing`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute start-3 top-3">
          <BrandBadge variant="yellowTint">{categoryLabel}</BrandBadge>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-bold leading-snug text-ink">{part.name}</h3>

        {part.compatibleVehicle && (
          <p className="text-xs text-body">
            <span className="font-semibold">{t.partsPage.compatibleVehicle}: </span>
            {part.compatibleVehicle}
          </p>
        )}
        {part.condition && (
          <p className="text-xs text-body">
            <span className="font-semibold">{t.partsPage.condition}: </span>
            {part.condition}
          </p>
        )}

        <div className="mt-1">
          {part.price != null ? (
            <span className="inline-flex items-center rounded-md bg-yellow/15 px-3 py-1 text-sm font-extrabold text-ink">
              {part.price.toLocaleString()} SAR
            </span>
          ) : (
            <BrandBadge variant="soft">{t.partCard.contactForPrice}</BrandBadge>
          )}
        </div>

        <button
          type="button"
          onClick={() => openWhatsApp(whatsappMessages.partInquiry(lang, part.name))}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-2"
        >
          <MessageCircle className="size-4 rtl-flip" aria-hidden />
          {t.partCard.inquiryButton}
        </button>
      </div>
    </article>
  );
}
