"use client";

import { LanguageProvider } from "@/i18n/LanguageProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { HashRouterProvider, useRouter } from "@/components/router/HashRouter";
import { HomePage } from "@/components/pages/HomePage";
import { AboutPage } from "@/components/pages/AboutPage";
import { SellCarPage } from "@/components/pages/SellCarPage";
import { ContactPage } from "@/components/pages/ContactPage";

function CurrentPage() {
  const { route } = useRouter();
  switch (route.name) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage />;
    case "sell-your-car":
      return <SellCarPage />;
    case "contact":
      return <ContactPage />;
    default:
      return <HomePage />;
  }
}

export default function Home() {
  return (
    <LanguageProvider>
      <HashRouterProvider>
        <div className="flex min-h-screen flex-col bg-white">
          <Navbar />
          <main className="flex-1">
            <CurrentPage />
          </main>
          <Footer />
          <FloatingContact />
        </div>
      </HashRouterProvider>
    </LanguageProvider>
  );
}
