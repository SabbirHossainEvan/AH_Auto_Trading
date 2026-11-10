"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HashLink } from "@/components/router/Link";
import { CarCard } from "@/components/cars/CarCard";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";
import { BrandBadge } from "@/components/common/BrandBadge";
import { getCarBySlug, cars } from "@/data/cars";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Gauge,
  Cog,
  Fuel,
  Calendar,
  Tag,
  MessageCircle,
  Car,
} from "lucide-react";

interface CarDetailPageProps {
  slug?: string;
}

export function CarDetailPage({ slug }: CarDetailPageProps) {
  const { t, lang } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  const car = slug ? getCarBySlug(slug) : undefined;

  // Reset image index when the slug (car) changes — derived-state pattern.
  const [lastSlug, setLastSlug] = useState(slug);
  if (slug !== lastSlug) {
    setLastSlug(slug);
    setActiveImage(0);
  }

  if (!car) {
    return (
      <section className="bg-white py-20">
        <Container className="flex flex-col items-center gap-4 text-center">
          <Car className="size-12 text-body" aria-hidden />
          <h1 className="text-2xl font-bold text-ink">{t.carsPage.emptyState}</h1>
          <HashLink
            to="cars"
            className="inline-flex items-center gap-1.5 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-2"
          >
            <ArrowLeft className="size-4 rtl-flip" aria-hidden />
            {t.carDetail.back}
          </HashLink>
        </Container>
      </section>
    );
  }

  const carName = `${car.brand} ${car.model} ${car.year}`;
  const related = cars.filter((c) => c.slug !== car.slug).slice(0, 3);

  const specs = [
    { icon: Gauge, label: t.carDetail.mileage, value: car.mileage },
    { icon: Cog, label: t.carDetail.transmission, value: car.transmission },
    { icon: Fuel, label: t.carDetail.fuelType, value: car.fuelType },
    { icon: Calendar, label: t.carDetail.year, value: String(car.year) },
  ].filter((s) => s.value);

  return (
    <>
      <section className="bg-navy py-8 text-white">
        <Container>
          <HashLink
            to="cars"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-yellow"
          >
            <ArrowLeft className="size-4 rtl-flip" aria-hidden />
            {t.carDetail.back}
          </HashLink>
        </Container>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-3"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-gray-light bg-soft">
                <Image
                  src={car.images[activeImage]}
                  alt={`${carName} — view ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {car.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {car.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      aria-label={`View image ${i + 1}`}
                      className={`relative aspect-[4/3] overflow-hidden rounded-md border-2 transition-colors ${
                        i === activeImage ? "border-brand" : "border-gray-light hover:border-navy"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${carName} thumbnail ${i + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col gap-5"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wide text-brand">
                  {car.brand}
                </span>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {carName}
                </h1>
              </div>

              <div>
                {car.price != null ? (
                  <span className="inline-flex items-center gap-2 rounded-md bg-yellow/15 px-4 py-2 text-lg font-extrabold text-ink">
                    <Tag className="size-4 rtl-flip" aria-hidden />
                    {car.price.toLocaleString()} SAR
                  </span>
                ) : (
                  <BrandBadge variant="soft" className="text-sm">
                    {t.carDetail.contactForPrice}
                  </BrandBadge>
                )}
              </div>

              {/* Specs */}
              <div className="rounded-lg border border-gray-light bg-soft p-5">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink">
                  {t.carDetail.specsTitle}
                </h2>
                <dl className="grid gap-3 sm:grid-cols-2">
                  {specs.map((s) => (
                    <div key={s.label} className="flex items-center gap-2.5">
                      <span className="flex size-9 items-center justify-center rounded-md bg-white text-brand">
                        <s.icon className="size-4 rtl-flip" aria-hidden />
                      </span>
                      <div className="flex flex-col">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-body">
                          {s.label}
                        </dt>
                        <dd className="text-sm font-bold text-ink">{s.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Description */}
              <div>
                <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-ink">
                  {t.carDetail.descriptionTitle}
                </h2>
                <p className="text-sm leading-relaxed text-body">{car.description}</p>
              </div>

              {/* CTAs */}
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                  message={whatsappMessages.carInquiry(lang, carName)}
                >
                  <MessageCircle className="size-4 rtl-flip" aria-hidden />
                  {t.carDetail.whatsappInquiry}
                </WhatsAppButton>
                <CallButton variant="yellow" size="lg" className="w-full sm:w-auto">
                  {t.carDetail.callNow}
                </CallButton>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="bg-soft py-12 lg:py-16">
        <Container>
          <SectionHeading
            eyebrow={t.carDetail.relatedTitle}
            title={t.carDetail.relatedTitle}
            align="start"
            className="mb-8"
          />
          {related.length === 0 ? (
            <p className="text-body">{t.carDetail.relatedEmpty}</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c, i) => (
                <motion.div
                  key={c.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <CarCard car={c} />
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
