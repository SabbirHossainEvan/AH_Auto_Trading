"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { BrandButton } from "@/components/common/BrandButton";
import { HashLink } from "@/components/router/Link";
import { business } from "@/lib/constants";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { motion } from "framer-motion";
import { MessageCircle, MapPin, Clock, ShieldCheck } from "lucide-react";

const HERO_IMAGE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/790ee2015f0b.jpg";

export function Hero() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Subtle dot pattern */}
      <div className="hero-dot-pattern absolute inset-0" aria-hidden />
      {/* Faint yellow diagonal accent on the start side */}
      <div
        className="diagonal-yellow-stripe absolute inset-y-0 start-0 w-1/3 opacity-60"
        aria-hidden
      />

      <Container className="relative grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-24">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col gap-5"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-md bg-yellow/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-yellow">
            <span className="inline-block size-2 rounded-full bg-yellow" aria-hidden />
            {t.hero.eyebrow}
          </span>

          <h1 className="max-w-[14ch] text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>

          <p className="text-xl font-bold text-yellow sm:text-2xl">{t.hero.subheadline}</p>

          <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t.hero.supporting}
          </p>

          {/* Trust badge */}
          <span className="inline-flex w-fit items-center gap-2 rounded-md bg-yellow px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-navy sm:text-sm">
            <ShieldCheck className="size-4" aria-hidden />
            {t.hero.trustBadge}
          </span>

          {/* CTAs */}
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <HashLink to="sell-your-car" className="w-full sm:w-auto">
              <BrandButton variant="yellow" size="lg" className="w-full sm:w-auto">
                {t.hero.sellCta}
              </BrandButton>
            </HashLink>
            <HashLink to="contact" className="w-full sm:w-auto">
              <BrandButton variant="outlineOnDark" size="lg" className="w-full sm:w-auto">
                {t.hero.contactCta}
              </BrandButton>
            </HashLink>
          </div>

          {/* WhatsApp + availability + service areas */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <button
              type="button"
              onClick={() => openWhatsApp(whatsappMessages.general(lang))}
              className="inline-flex items-center gap-2 font-semibold text-[#25D366] transition hover:brightness-110"
            >
              <MessageCircle className="size-5 rtl-flip" aria-hidden />
              {t.hero.whatsapp}
            </button>
            <span className="inline-flex items-center gap-2 text-white/85">
              <Clock className="size-4 text-yellow rtl-flip" aria-hidden />
              {t.hero.availability}
            </span>
            <span className="inline-flex items-center gap-2 text-white/85">
              <MapPin className="size-4 text-yellow rtl-flip" aria-hidden />
              {t.hero.servingLabel}: {business.serviceAreas.join(", ")}
            </span>
          </div>
        </motion.div>

        {/* Right: hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="relative order-first lg:order-last"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border-2 border-yellow/60 shadow-2xl shadow-black/40">
            <Image
              src={HERO_IMAGE}
              alt="Damaged car ready for evaluation by Afnan Hossain Auto Trading"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* Floating "Direct Buyer" card */}
          <div className="absolute -bottom-4 start-4 hidden rounded-md bg-white px-4 py-3 text-navy shadow-lg sm:block">
            <p className="text-[0.7rem] font-bold uppercase tracking-wide text-brand">
              {t.trustBar.directBuyer}
            </p>
            <p className="text-sm font-extrabold">{business.contactPerson}</p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
