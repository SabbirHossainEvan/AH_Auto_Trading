"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HashLink } from "@/components/router/Link";
import { BrandButton } from "@/components/common/BrandButton";
import { motion } from "framer-motion";
import {
  Handshake,
  Wallet,
  Zap,
  Truck,
  MapPin,
  ArrowRight,
} from "lucide-react";

export function WhyChooseUs() {
  const { t } = useLanguage();

  const benefits = [
    { icon: Handshake, title: t.whyChooseUs.directBuyerTitle, desc: t.whyChooseUs.directBuyerDesc },
    { icon: Wallet, title: t.whyChooseUs.quickPaymentTitle, desc: t.whyChooseUs.quickPaymentDesc },
    { icon: Zap, title: t.whyChooseUs.fastServiceTitle, desc: t.whyChooseUs.fastServiceDesc },
    { icon: Truck, title: t.whyChooseUs.freeTowingTitle, desc: t.whyChooseUs.freeTowingDesc },
    { icon: MapPin, title: t.whyChooseUs.localServiceTitle, desc: t.whyChooseUs.localServiceDesc },
  ];

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white lg:py-24">
      <div className="hero-dot-pattern absolute inset-0 opacity-50" aria-hidden />
      <Container className="relative">
        <SectionHeading
          eyebrow={t.whyChooseUs.heading}
          title={t.whyChooseUs.heading}
          subtitle={t.whyChooseUs.subheading}
          onDark
          className="mb-10 lg:mb-14"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-yellow/15 text-yellow">
                <b.icon className="size-6 rtl-flip" aria-hidden />
              </span>
              <h3 className="text-lg font-semibold text-white">{b.title}</h3>
              <p className="text-sm leading-relaxed text-white/70">{b.desc}</p>
            </motion.div>
          ))}

          {/* CTA mini-card (6th cell) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: benefits.length * 0.08 }}
            className="flex flex-col justify-center gap-3 rounded-lg border-2 border-yellow bg-yellow/10 p-6"
          >
            <h3 className="text-lg font-bold text-yellow">{t.whyChooseUs.ctaCardTitle}</h3>
            <p className="text-sm text-white/80">{t.whyChooseUs.ctaCardDesc}</p>
            <HashLink to="sell-your-car" className="mt-2 w-full">
              <BrandButton variant="yellow" size="md" className="w-full">
                {t.whyChooseUs.ctaCardButton}
                <ArrowRight className="size-4 rtl-flip" aria-hidden />
              </BrandButton>
            </HashLink>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
