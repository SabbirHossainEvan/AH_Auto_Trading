"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import { useRouter } from "@/components/router/HashRouter";
import { HashLink } from "@/components/router/Link";
import { Container } from "@/components/common/Container";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { BrandButton } from "@/components/common/BrandButton";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";

interface NavItem {
  label: string;
  to: string;
  /** The route name considered "active" when this link is visited. */
  activeFor: "home" | "about" | "sell-your-car" | "cars" | "spare-parts" | "contact";
}

export function Navbar() {
  const { t } = useLanguage();
  const { route } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change (derived-state pattern)
  const [lastRoute, setLastRoute] = useState(route);
  if (route !== lastRoute) {
    setLastRoute(route);
    if (mobileOpen) setMobileOpen(false);
  }

  const navItems: NavItem[] = [
    { label: t.nav.home, to: "", activeFor: "home" },
    { label: t.nav.about, to: "about", activeFor: "about" },
    { label: t.nav.sellYourCar, to: "sell-your-car", activeFor: "sell-your-car" },
    { label: t.nav.ourCars, to: "cars", activeFor: "cars" },
    { label: t.nav.spareParts, to: "spare-parts", activeFor: "spare-parts" },
    { label: t.nav.contact, to: "contact", activeFor: "contact" },
  ];

  const isActive = (item: NavItem) => {
    if (item.activeFor === "home") return route.name === "home";
    if (item.activeFor === "cars") return route.name === "cars" || route.name === "car-detail";
    return route.name === item.activeFor;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-navy text-white transition-all duration-200",
        scrolled ? "shadow-lg" : "shadow-sm",
      )}
    >
      <Container
        className={cn(
          "flex h-16 items-center justify-between gap-4 transition-all lg:h-20",
          scrolled && "lg:h-16",
        )}
      >
        {/* Logo */}
        <HashLink to="" className="flex flex-col leading-none" aria-label={t.common.brandName}>
          <span className="text-base font-extrabold tracking-tight sm:text-lg">
            <span className="text-yellow">{t.common.brandName}</span>
          </span>
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.25em] text-white/70 sm:text-xs">
            {t.common.brandSub}
          </span>
        </HashLink>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <HashLink
                key={item.to}
                to={item.to}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-semibold transition-colors",
                  active ? "text-yellow" : "text-white/85 hover:text-white",
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-yellow" />
                )}
              </HashLink>
            );
          })}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <div className="hidden lg:block">
            <HashLink to="contact">
              <BrandButton variant="yellow" size="sm">
                {t.nav.cta}
              </BrandButton>
            </HashLink>
          </div>
          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label={mobileOpen ? t.common.closeMenu : t.common.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-navy-2 lg:hidden"
          >
            <Container className="py-3">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {navItems.map((item) => {
                  const active = isActive(item);
                  return (
                    <HashLink
                      key={item.to}
                      to={item.to}
                      className={cn(
                        "flex min-h-12 items-center rounded-md px-3 py-2 text-base font-semibold transition-colors",
                        active
                          ? "bg-yellow/10 text-yellow"
                          : "text-white/90 hover:bg-white/5",
                      )}
                    >
                      {item.label}
                    </HashLink>
                  );
                })}
              </nav>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <LanguageSwitcher />
                <HashLink to="contact" className="flex-1">
                  <BrandButton variant="yellow" size="md" className="w-full">
                    {t.nav.cta}
                  </BrandButton>
                </HashLink>
              </div>
              <a
                href="https://wa.me/966564468367"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                <MessageCircle className="size-4 rtl-flip" aria-hidden />
                {t.common.whatsapp}
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
