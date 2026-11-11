"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HashLink } from "@/components/router/Link";
import { business } from "@/lib/constants";
import { motion } from "framer-motion";
import { Car, ArrowRight, ClipboardCheck, MapPin } from "lucide-react";

const SERVICE_IMAGE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/790ee2015f0b.jpg";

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
      image: SERVICE_IMAGE,
      icon: Car,
      to: "sell-your-car",
      alt: "Damaged car being evaluated for direct purchase",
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
        <div className="grid justify-items-center">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-gray-light bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 w-full overflow-hidden sm:h-72">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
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

        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-lg border border-gray-light bg-soft p-5">
            <Car className="mb-3 size-6 text-brand" aria-hidden />
            <h3 className="font-bold text-ink">{t.services.buyDamagedTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{t.services.buyDamagedDesc}</p>
          </article>
          <article className="rounded-lg border border-gray-light bg-soft p-5">
            <ClipboardCheck className="mb-3 size-6 text-brand" aria-hidden />
            <h3 className="font-bold text-ink">{t.howItWorks.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{t.howItWorks.subheading}</p>
          </article>
          <article className="rounded-lg border border-gray-light bg-soft p-5 sm:col-span-2 lg:col-span-1">
            <MapPin className="mb-3 size-6 text-brand" aria-hidden />
            <h3 className="font-bold text-ink">{t.serviceAreas.heading}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">
              {business.serviceAreas.join(" · ")}
            </p>
          </article>
        </div>
      </Container>
    </section>
  );
}
