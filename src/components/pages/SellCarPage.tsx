"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SellCarForm } from "@/components/forms/SellCarForm";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";
import { business } from "@/lib/constants";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Clock, ShieldCheck, User } from "lucide-react";

export function SellCarPage() {
  const { t, lang } = useLanguage();

  const steps = [
    { num: "1", title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc },
    { num: "2", title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc },
    { num: "3", title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-14 text-white lg:py-20">
        <div className="hero-dot-pattern absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-md bg-yellow px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-navy sm:text-sm">
              <ShieldCheck className="size-4" aria-hidden />
              {t.hero.trustBadge}
            </span>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.sellCar.heroTitle}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t.sellCar.heroSubtitle}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* How it works compact */}
      <section className="bg-soft py-12 lg:py-16">
        <Container>
          <SectionHeading
            eyebrow={t.sellCar.howTitle}
            title={t.sellCar.howTitle}
            className="mb-8"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col gap-2 rounded-lg border border-gray-light bg-white p-6 text-center"
              >
                <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-yellow">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-ink">{step.title}</h3>
                <p className="text-sm text-body">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Form + side panel */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-2 rounded-lg border border-gray-light bg-white p-6 shadow-sm sm:p-8"
            >
              <SellCarForm />
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col gap-5 rounded-lg border border-gray-light bg-soft p-6 sm:p-8"
            >
              <h2 className="text-lg font-bold text-ink">{t.sellCar.sidePanelTitle}</h2>
              <p className="text-sm text-body">{t.sellCar.sidePanelDesc}</p>

              <div className="flex flex-col gap-3 border-t border-gray-light pt-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-navy text-white">
                    <User className="size-5" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wide text-body">
                      {t.contact.contactPersonLabel}
                    </span>
                    <span className="text-sm font-bold text-ink">{business.contactPerson}</span>
                  </div>
                </div>

                <a
                  href={`tel:${business.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 text-sm text-body transition hover:text-brand"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-navy text-white">
                    <Phone className="size-5 rtl-flip" aria-hidden />
                  </span>
                  <span className="font-semibold text-ink">{business.phone}</span>
                </a>

                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-yellow text-navy">
                    <Clock className="size-5 rtl-flip" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold uppercase tracking-wide text-body">
                      {t.contact.availabilityLabel}
                    </span>
                    <span className="text-sm font-bold text-ink">
                      {business.availabilityClaim}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3">
                <WhatsAppButton variant="whatsapp" size="md" className="w-full">
                  <MessageCircle className="size-4 rtl-flip" aria-hidden />
                  {t.sellCar.preferChat}
                </WhatsAppButton>
                <CallButton variant="yellow" size="md" className="w-full">
                  {t.common.callNow}
                </CallButton>
              </div>

              <p className="flex items-start gap-1.5 text-xs leading-relaxed text-body">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden />
                {t.sellCar.privacyNote}
              </p>
            </motion.aside>
          </div>
        </Container>
      </section>
    </>
  );
}
