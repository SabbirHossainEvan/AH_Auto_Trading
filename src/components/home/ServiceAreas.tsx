"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BrandBadge } from "@/components/common/BrandBadge";
import { business } from "@/lib/constants";
import { motion } from "framer-motion";
import { MapPin, CheckCircle2 } from "lucide-react";

export function ServiceAreas() {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.serviceAreas.heading}
          title={t.serviceAreas.heading}
          subtitle={t.serviceAreas.subheading}
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {business.serviceAreas.map((city, i) => (
            <motion.div
              key={city}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative flex flex-col items-start gap-3 overflow-hidden rounded-lg border border-gray-light bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-navy" aria-hidden />
              <span className="mt-2 flex size-12 items-center justify-center rounded-full bg-navy text-white">
                <MapPin className="size-6 rtl-flip" aria-hidden />
              </span>
              <h3 className="text-xl font-extrabold text-ink">{city}</h3>
              <p className="text-sm text-body">{t.serviceAreas.subtitle}</p>
              <BrandBadge variant="yellowTint" className="mt-1">
                <CheckCircle2 className="size-3.5" aria-hidden />
                {t.serviceAreas.servingBadge}
              </BrandBadge>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
