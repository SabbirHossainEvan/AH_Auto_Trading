"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { motion } from "framer-motion";
import { Phone, Tag, Car } from "lucide-react";

export function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    {
      icon: Phone,
      title: t.howItWorks.step1Title,
      desc: t.howItWorks.step1Desc,
      num: "1",
    },
    {
      icon: Tag,
      title: t.howItWorks.step2Title,
      desc: t.howItWorks.step2Desc,
      num: "2",
    },
    {
      icon: Car,
      title: t.howItWorks.step3Title,
      desc: t.howItWorks.step3Desc,
      num: "3",
    },
  ];

  return (
    <section className="bg-soft py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow={t.howItWorks.heading}
          title={t.howItWorks.heading}
          subtitle={t.howItWorks.subheading}
          className="mb-10 lg:mb-14"
        />
        <div className="relative grid gap-8 md:grid-cols-3 md:gap-6">
          {/* Connecting line (desktop) */}
          <div
            className="absolute start-0 end-0 top-7 hidden h-0.5 bg-gray-light md:block"
            aria-hidden
          />
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative flex flex-col items-center gap-3 text-center"
            >
              <div className="relative z-10 flex size-14 items-center justify-center rounded-full bg-navy text-white shadow-lg">
                <step.icon className="size-6 rtl-flip" aria-hidden />
                <span className="absolute -end-1 -top-1 flex size-6 items-center justify-center rounded-full bg-yellow text-xs font-extrabold text-navy">
                  {step.num}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
              <p className="max-w-xs text-sm leading-relaxed text-body">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
