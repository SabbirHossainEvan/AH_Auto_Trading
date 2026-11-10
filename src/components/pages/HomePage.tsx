"use client";

import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Services } from "@/components/home/Services";
import { FeaturedCars } from "@/components/home/FeaturedCars";
import { SpareParts } from "@/components/home/SpareParts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { CTASection } from "@/components/home/CTASection";
import { ContactSection } from "@/components/home/ContactSection";

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <FeaturedCars />
      <SpareParts />
      <WhyChooseUs />
      <HowItWorks />
      <ServiceAreas />
      <CTASection />
      <ContactSection />
    </>
  );
}
