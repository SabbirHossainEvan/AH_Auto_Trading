"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";
import { business } from "@/lib/constants";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { motion } from "framer-motion";
import { User, Phone, MessageCircle, MapPin, Clock } from "lucide-react";

export function ContactPage() {
  const { t, lang } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-12 text-white lg:py-16">
        <Container className="max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.nav.contact}
          </h1>
          <p className="mt-3 text-base text-white/80 sm:text-lg">{t.contact.subheading}</p>
        </Container>
      </section>

      {/* Body */}
      <section className="bg-white py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left: info */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-6 rounded-lg border border-gray-light bg-soft p-6 sm:p-8"
            >
              <h2 className="text-lg font-bold text-ink">{t.contact.getInTouch}</h2>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                    <User className="size-5" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-body">
                      {t.contact.contactPersonLabel}
                    </span>
                    <span className="text-base font-bold text-ink">{business.contactPerson}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                    <Phone className="size-5 rtl-flip" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-body">
                      {t.contact.phoneLabel}
                    </span>
                    <a
                      href={`tel:${business.phone.replace(/\s+/g, "")}`}
                      className="text-base font-bold text-ink transition-colors hover:text-brand"
                    >
                      {business.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="size-5 rtl-flip" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-body">
                      {t.contact.whatsappLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => openWhatsApp(whatsappMessages.general(lang))}
                      className="text-start text-base font-bold text-ink transition-colors hover:text-brand"
                    >
                      {business.phone}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                    <MapPin className="size-5 rtl-flip" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-body">
                      {t.contact.areasLabel}
                    </span>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {business.serviceAreas.map((area) => (
                        <span
                          key={area}
                          className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-yellow text-navy">
                    <Clock className="size-5 rtl-flip" aria-hidden />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-body">
                      {t.contact.availabilityLabel}
                    </span>
                    <span className="text-base font-bold text-ink">
                      {business.availabilityClaim}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3 border-t border-gray-light pt-6 sm:flex-row">
                <WhatsAppButton variant="whatsapp" size="md" className="w-full sm:w-auto">
                  {t.common.whatsapp}
                </WhatsAppButton>
                <CallButton variant="yellow" size="md" className="w-full sm:w-auto">
                  {t.common.callNow}
                </CallButton>
              </div>

              <p className="text-xs leading-relaxed text-body">{t.contact.serviceNote}</p>
            </motion.div>

            {/* Right: form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col rounded-lg border border-gray-light bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="mb-4 text-lg font-bold text-ink">{t.contact.formTitle}</h2>
              <ContactForm />
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
