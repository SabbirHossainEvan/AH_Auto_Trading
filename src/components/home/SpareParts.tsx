"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HashLink } from "@/components/router/Link";
import { PartCard } from "@/components/parts/PartCard";
import { parts } from "@/data/parts";
import { motion } from "framer-motion";
import { Package, ArrowRight } from "lucide-react";

export function SpareParts() {
  const { t } = useLanguage();
  const showcase = parts.slice(0, 4);

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.partsShowcase.heading}
          title={t.partsShowcase.heading}
          subtitle={t.partsShowcase.subheading}
          align="start"
          className="mb-8 lg:mb-12"
          action={
            <HashLink
              to="spare-parts"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-navy px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {t.partsShowcase.viewAll}
              <ArrowRight className="size-4 rtl-flip" aria-hidden />
            </HashLink>
          }
        />

        {showcase.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-gray-light bg-soft p-12 text-center">
            <Package className="size-10 text-body" aria-hidden />
            <p className="text-body">{t.partsPage.emptyState}</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {showcase.map((part, i) => (
              <motion.div
                key={part.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <PartCard part={part} />
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
