"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HashLink } from "@/components/router/Link";
import { CarCard } from "@/components/cars/CarCard";
import { cars } from "@/data/cars";
import { motion } from "framer-motion";
import { Car, ArrowRight } from "lucide-react";

export function FeaturedCars() {
  const { t } = useLanguage();
  const featured = cars.slice(0, 3);

  return (
    <section className="bg-soft py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.featuredCars.heading}
          title={t.featuredCars.heading}
          subtitle={t.featuredCars.subheading}
          align="start"
          className="mb-8 lg:mb-12"
          action={
            <HashLink
              to="cars"
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-navy px-4 py-2 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {t.featuredCars.viewAll}
              <ArrowRight className="size-4 rtl-flip" aria-hidden />
            </HashLink>
          }
        />

        {featured.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-gray-light bg-white p-12 text-center">
            <Car className="size-10 text-body" aria-hidden />
            <p className="text-body">{t.carsPage.emptyState}</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((car, i) => (
              <motion.div
                key={car.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
