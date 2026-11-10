"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/i18n/useLanguage";
import { Container } from "@/components/common/Container";
import { CarCard } from "@/components/cars/CarCard";
import { cars, getCarBrands, getCarYears } from "@/data/cars";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BrandButton } from "@/components/common/BrandButton";
import { motion } from "framer-motion";
import { Search, X, Car } from "lucide-react";

type SortKey = "newest" | "oldest";

export function CarsPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [year, setYear] = useState("all");
  const [sort, setSort] = useState<SortKey>("newest");

  const brands = getCarBrands();
  const years = getCarYears();

  const filtered = useMemo(() => {
    let list = [...cars];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.brand.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          `${c.brand} ${c.model}`.toLowerCase().includes(q),
      );
    }
    if (brand !== "all") {
      list = list.filter((c) => c.brand === brand);
    }
    if (year !== "all") {
      list = list.filter((c) => String(c.year) === year);
    }
    list.sort((a, b) =>
      sort === "newest"
        ? b.createdAt.localeCompare(a.createdAt)
        : a.createdAt.localeCompare(b.createdAt),
    );
    return list;
  }, [query, brand, year, sort]);

  const hasFilters = query !== "" || brand !== "all" || year !== "all" || sort !== "newest";

  const clearFilters = () => {
    setQuery("");
    setBrand("all");
    setYear("all");
    setSort("newest");
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-12 text-white lg:py-16">
        <Container className="max-w-3xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.carsPage.heroTitle}
          </h1>
          <p className="mt-3 text-base text-white/80 sm:text-lg">{t.carsPage.heroSubtitle}</p>
        </Container>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-30 border-b border-gray-light bg-soft py-4 lg:top-20">
        <Container>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5 lg:items-end">
            <div className="flex flex-col gap-1.5 lg:col-span-2">
              <Label htmlFor="search" className="text-xs font-bold uppercase tracking-wide text-body">
                {t.common.search || "Search"}
              </Label>
              <div className="relative">
                <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-body" aria-hidden />
                <Input
                  id="search"
                  placeholder={t.carsPage.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-11 border-gray-light bg-white ps-10 focus:border-brand"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="brand" className="text-xs font-bold uppercase tracking-wide text-body">
                {t.carsPage.brandLabel}
              </Label>
              <Select value={brand} onValueChange={setBrand}>
                <SelectTrigger id="brand" className="h-11 w-full border-gray-light bg-white focus:border-brand">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.carsPage.allBrands}</SelectItem>
                  {brands.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="year" className="text-xs font-bold uppercase tracking-wide text-body">
                {t.carsPage.yearLabel}
              </Label>
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger id="year" className="h-11 w-full border-gray-light bg-white focus:border-brand">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.carsPage.allYears}</SelectItem>
                  {years.map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <div className="flex flex-1 flex-col gap-1.5">
                <Label htmlFor="sort" className="text-xs font-bold uppercase tracking-wide text-body">
                  {t.carsPage.sortLabel}
                </Label>
                <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                  <SelectTrigger id="sort" className="h-11 w-full border-gray-light bg-white focus:border-brand">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">{t.carsPage.sortNewest}</SelectItem>
                    <SelectItem value="oldest">{t.carsPage.sortOldest}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <BrandButton
                type="button"
                variant="outline"
                size="md"
                onClick={clearFilters}
                disabled={!hasFilters}
                className="mt-6 shrink-0"
                aria-label={t.carsPage.clearFilters}
              >
                <X className="size-4" aria-hidden />
                <span className="sr-only">{t.carsPage.clearFilters}</span>
              </BrandButton>
            </div>
          </div>

          <p className="mt-3 text-xs text-body">
            {filtered.length} {t.carsPage.resultsLabel}
          </p>
        </Container>
      </section>

      {/* Grid */}
      <section className="bg-white py-12 lg:py-16">
        <Container>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-gray-light bg-soft p-12 text-center">
              <Car className="size-10 text-body" aria-hidden />
              <p className="text-body">{t.carsPage.emptyState}</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((car, i) => (
                <motion.div
                  key={car.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                >
                  <CarCard car={car} />
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
