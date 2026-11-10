"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { motion } from "framer-motion";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy py-16 lg:py-24">
      {/* Faded "SELL" watermark */}
      <span
        className="pointer-events-none absolute -end-4 top-1/2 -translate-y-1/2 select-none text-[12rem] font-extrabold leading-none text-white/[0.04] sm:text-[18rem]"
        aria-hidden
      >
        SELL
      </span>
      {/* Diagonal yellow stripe accent on start side */}
      <div
        className="diagonal-yellow-stripe absolute inset-y-0 start-0 w-1/4 opacity-70"
        aria-hidden
      />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.ctaBanner.headline}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t.ctaBanner.description}
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppButton variant="whatsapp" size="lg" className="w-full sm:w-auto">
              {t.ctaBanner.whatsapp}
            </WhatsAppButton>
            <CallButton variant="yellow" size="lg" className="w-full sm:w-auto">
              {t.ctaBanner.callNow}
            </CallButton>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
