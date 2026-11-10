"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { PartCard } from "@/components/parts/PartCard";
import { parts, partCategories, type PartCategory } from "@/data/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Search, Package } from "lucide-react";
import { cn } from "@/lib/utils";

export function SparePartsPage() {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PartCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return parts.filter((p) => {
      const matchesCat = category === "all" || p.category === category;
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.compatibleVehicle?.toLowerCase().includes(q) ?? false);
      return matchesCat && matchesQ;
    });
  }, [query, category]);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-12 text-white lg:py-16">
        <Container className="max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.partsPage.heroTitle}
          </h1>
          <p className="mt-3 text-base text-white/80 sm:text-lg">{t.partsPage.heroSubtitle}</p>
        </Container>
      </section>

      {/* Filters */}
      <section className="border-b border-gray-light bg-soft py-6">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-1.5 lg:w-80">
              <Label htmlFor="parts-search" className="text-xs font-bold uppercase tracking-wide text-body">
                {t.common.search || "Search"}
              </Label>
              <div className="relative">
                <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-body" aria-hidden />
                <Input
                  id="parts-search"
                  placeholder={t.partsPage.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-11 border-gray-light bg-white ps-10 focus:border-brand"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {partCategories.map((cat) => {
                const label = lang === "ar" ? cat.ar : cat.en;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                      active
                        ? "bg-navy text-white"
                        : "border border-gray-light bg-white text-body hover:border-navy hover:text-navy",
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Grid */}
      <section className="bg-white py-12 lg:py-16">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-gray-light bg-soft p-12 text-center">
              <Package className="size-10 text-body" aria-hidden />
              <p className="text-body">{t.partsPage.emptyState}</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((part, i) => (
                <motion.div
                  key={part.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
                >
                  <PartCard part={part} />
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
