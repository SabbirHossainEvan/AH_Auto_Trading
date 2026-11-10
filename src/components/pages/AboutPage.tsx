"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BrandButton } from "@/components/common/BrandButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";
import { HashLink } from "@/components/router/Link";
import { business } from "@/lib/constants";
import { motion } from "framer-motion";
import { Car, Wrench, Package, ShieldCheck, ArrowRight, MapPin } from "lucide-react";

const ABOUT_HERO = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/96efea58590d.jpg";

export function AboutPage() {
  const { t } = useLanguage();

  const services = [
    { icon: Car, title: t.about.buyDamagedTitle, desc: t.about.buyDamagedDesc },
    { icon: Wrench, title: t.about.repairedTitle, desc: t.about.repairedDesc },
    { icon: Package, title: t.about.sparePartsTitle, desc: t.about.sparePartsDesc },
  ];

  return (
    <>
      {/* Hero band */}
      <section className="relative overflow-hidden bg-navy py-16 text-white lg:py-24">
        <div className="hero-dot-pattern absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-md bg-yellow/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-yellow">
              {t.nav.about}
            </span>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.about.heroTitle}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t.about.heroSubtitle}
            </p>
            <span className="inline-flex w-fit items-center gap-2 rounded-md bg-yellow px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-navy sm:text-sm">
              <ShieldCheck className="size-4" aria-hidden />
              {t.hero.trustBadge}
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative order-first lg:order-last"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border-2 border-yellow/60 shadow-2xl shadow-black/40">
              <Image
                src={ABOUT_HERO}
                alt="Afnan Hossain Auto Trading — repaired car for sale"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Overview */}
      <section className="bg-white py-16 lg:py-24">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow={t.about.overviewTitle}
            title={t.about.overviewTitle}
            align="start"
            className="mb-6"
          />
          <p className="text-base leading-relaxed text-body sm:text-lg">{t.about.overviewBody}</p>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-soft py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t.about.servicesTitle}
            title={t.about.servicesTitle}
            className="mb-10 lg:mb-14"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col gap-3 rounded-lg border border-gray-light bg-white p-6 shadow-sm"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-yellow/15 text-brand">
                  <s.icon className="size-6 rtl-flip" aria-hidden />
                </span>
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="text-sm leading-relaxed text-body">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Positioning statement */}
      <section className="bg-navy py-16 text-white lg:py-20">
        <Container className="max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <ShieldCheck className="size-12 text-yellow" aria-hidden />
            <h2 className="text-2xl font-extrabold tracking-tight text-yellow sm:text-3xl lg:text-4xl">
              {t.about.positioningTitle}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t.about.positioningBody}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Areas we serve */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={t.about.areasTitle}
            title={t.about.areasTitle}
            align="start"
            className="mb-6"
          />
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-body sm:text-lg">
            {t.about.areasBody}
          </p>
          <div className="flex flex-wrap gap-3">
            {business.serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-2 rounded-md border border-gray-light bg-soft px-4 py-2 text-sm font-semibold text-ink"
              >
                <MapPin className="size-4 text-brand rtl-flip" aria-hidden />
                {area}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy py-16 text-white lg:py-24">
        <div
          className="diagonal-yellow-stripe absolute inset-y-0 start-0 w-1/4 opacity-70"
          aria-hidden
        />
        <Container className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.about.ctaTitle}
            </h2>
            <p className="max-w-2xl text-base text-white/80 sm:text-lg">{t.about.ctaDescription}</p>
            <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <HashLink to="sell-your-car" className="w-full sm:w-auto">
                <BrandButton variant="yellow" size="lg" className="w-full sm:w-auto">
                  {t.about.ctaButton}
                  <ArrowRight className="size-4 rtl-flip" aria-hidden />
                </BrandButton>
              </HashLink>
              <WhatsAppButton variant="outlineOnDark" size="lg" className="w-full sm:w-auto">
                {t.common.whatsapp}
              </WhatsAppButton>
              <CallButton variant="outline" size="lg" className="w-full sm:w-auto">
                {t.common.callNow}
              </CallButton>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
