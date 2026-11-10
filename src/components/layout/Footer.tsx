"use client";

import { useLanguage } from "@/i18n/useLanguage";
import { HashLink } from "@/components/router/Link";
import { Container } from "@/components/common/Container";
import { business } from "@/lib/constants";
import { openWhatsApp, whatsappMessages } from "@/lib/whatsapp";
import { Phone, MessageCircle, MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  const { t, lang } = useLanguage();

  const quickLinks = [
    { label: t.nav.home, to: "" },
    { label: t.nav.about, to: "about" },
    { label: t.nav.sellYourCar, to: "sell-your-car" },
    { label: t.nav.ourCars, to: "cars" },
    { label: t.nav.spareParts, to: "spare-parts" },
    { label: t.nav.contact, to: "contact" },
  ];

  const services = [
    t.services.buyDamagedTitle,
    t.services.repairedTitle,
    t.services.sparePartsTitle,
  ];

  return (
    <footer className="mt-auto bg-deep text-white">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand blurb */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col leading-none">
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-yellow">{business.businessName}</span>
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                {t.common.brandSub}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">{t.footer.tagline}</p>
            <p className="text-sm text-white/60">{t.footer.positioning}</p>
            <span className="inline-flex w-fit items-center gap-2 rounded-md bg-yellow px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-navy">
              <ShieldCheck className="size-4" aria-hidden />
              {t.footer.directBuyerBadge}
            </span>
          </div>

          {/* Quick links */}
          <nav className="flex flex-col gap-3" aria-label={t.footer.quickLinks}>
            <h3 className="text-sm font-bold uppercase tracking-wide text-yellow">
              {t.footer.quickLinks}
            </h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <HashLink
                    to={link.to}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </HashLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-yellow">
              {t.footer.servicesTitle}
            </h3>
            <ul className="flex flex-col gap-2">
              {services.map((svc) => (
                <li key={svc} className="text-sm text-white/75">
                  {svc}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-yellow">
              {t.footer.contactTitle}
            </h3>
            <a
              href={`tel:${business.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 text-sm text-white/85 transition-colors hover:text-white"
            >
              <Phone className="size-4 text-yellow rtl-flip" aria-hidden />
              {business.phone}
            </a>
            <button
              type="button"
              onClick={() => openWhatsApp(whatsappMessages.general(lang))}
              className="flex items-center gap-2 text-sm text-white/85 transition-colors hover:text-white"
            >
              <MessageCircle className="size-4 text-[#25D366] rtl-flip" aria-hidden />
              {business.whatsappUrl.replace("https://", "")}
            </button>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wide text-white/50">
                {t.footer.areasTitle}
              </span>
              <ul className="flex flex-wrap gap-x-3 gap-y-1">
                {business.serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-1 text-sm text-white/75">
                    <MapPin className="size-3.5 text-yellow rtl-flip" aria-hidden />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.designedFor}</p>
        </div>
      </Container>
    </footer>
  );
}
