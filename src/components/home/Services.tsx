"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HashLink } from "@/components/router/Link";
import { motion } from "framer-motion";
import { Car, Wrench, Package, ArrowRight } from "lucide-react";

const IMG_BASE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt";

interface ServiceItem {
  title: string;
  description: string;
  image: string;
  icon: typeof Car;
  to?: string;
  alt: string;
}

export function Services() {
  const { t } = useLanguage();

  const items: ServiceItem[] = [
    {
      title: t.services.buyDamagedTitle,
      description: t.services.buyDamagedDesc,
      image: `${IMG_BASE}/60a588680d9a.jpg`,
      icon: Car,
      to: "sell-your-car",
      alt: "Damaged car being evaluated for direct purchase",
    },
    {
      title: t.services.repairedTitle,
      description: t.services.repairedDesc,
      image: `${IMG_BASE}/96efea58590d.jpg`,
      icon: Wrench,
      alt: "Repaired car ready for sale in the Eastern Province",
    },
    {
      title: t.services.sparePartsTitle,
      description: t.services.sparePartsDesc,
      image: `${IMG_BASE}/317119315a13.jpg`,
      icon: Package,
      alt: "Used auto spare parts inventory",
    },
  ];

  return (
    <section className="bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.services.heading}
          title={t.services.heading}
          subtitle={t.services.subheading}
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-lg border border-gray-light bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-yellow/15 text-brand">
                  <item.icon className="size-5 rtl-flip" aria-hidden />
                </span>
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-body">{item.description}</p>
                {item.to && (
                  <HashLink
                    to={item.to}
                    className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-brand transition-colors hover:text-yellow"
                  >
                    {t.services.learnMore}
                    <ArrowRight className="size-4 rtl-flip" aria-hidden />
                  </HashLink>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
