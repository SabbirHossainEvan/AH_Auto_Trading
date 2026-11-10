// SAMPLE PLACEHOLDER DATA — replace with real inventory when available.
// These vehicles are illustrative listings. Prices are intentionally null
// ("Contact for Price") and descriptions are generic. Do not treat as
// real offers or real inventory until replaced with verified data.

export interface Car {
  slug: string;
  brand: string;
  model: string;
  year: number;
  /** e.g. "85,000 km" — null if unknown */
  mileage: string | null;
  /** e.g. "Automatic" — null if unknown */
  transmission: string | null;
  /** e.g. "Petrol" — null if unknown */
  fuelType: string | null;
  /** Price is intentionally null for sample data ("Contact for Price") */
  price: number | null;
  description: string;
  images: string[];
  /** ISO date string — used for sorting */
  createdAt: string;
}

const IMG_BASE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt";

export const cars: Car[] = [
  {
    slug: "toyota-camry-2019",
    brand: "Toyota",
    model: "Camry",
    year: 2019,
    mileage: "85,000 km",
    transmission: "Automatic",
    fuelType: "Petrol",
    price: null,
    description:
      "Sample listing — repaired and inspected vehicle. Replace with actual vehicle details, history, and confirmed specifications when available. Contact us for price and full details.",
    images: [`${IMG_BASE}/946b3405fd9a.jpg`, `${IMG_BASE}/f94756b09b86.jpg`],
    createdAt: "2024-03-15",
  },
  {
    slug: "hyundai-elantra-2021",
    brand: "Hyundai",
    model: "Elantra",
    year: 2021,
    mileage: "62,000 km",
    transmission: "Automatic",
    fuelType: "Petrol",
    price: null,
    description:
      "Sample listing — repaired and inspected vehicle. Replace with actual vehicle details, history, and confirmed specifications when available. Contact us for price and full details.",
    images: [`${IMG_BASE}/0b8fbb57254a.jpg`, `${IMG_BASE}/fd82070cbd0f.jpg`],
    createdAt: "2024-04-02",
  },
  {
    slug: "nissan-altima-2019",
    brand: "Nissan",
    model: "Altima",
    year: 2019,
    mileage: "98,000 km",
    transmission: "Automatic",
    fuelType: "Petrol",
    price: null,
    description:
      "Sample listing — repaired and inspected vehicle. Replace with actual vehicle details, history, and confirmed specifications when available. Contact us for price and full details.",
    images: [`${IMG_BASE}/e74ea913d2c4.jpg`, `${IMG_BASE}/4ff27f7f7ed5.jpg`],
    createdAt: "2024-02-10",
  },
  {
    slug: "bmw-5-series-2018",
    brand: "BMW",
    model: "5 Series",
    year: 2018,
    mileage: "110,000 km",
    transmission: "Automatic",
    fuelType: "Petrol",
    price: null,
    description:
      "Sample listing — repaired and inspected vehicle. Replace with actual vehicle details, history, and confirmed specifications when available. Contact us for price and full details.",
    images: [`${IMG_BASE}/8e0b61e97c11.jpg`, `${IMG_BASE}/f801dca046d9.jpg`],
    createdAt: "2024-01-22",
  },
];

export function getCarBySlug(slug: string): Car | undefined {
  return cars.find((c) => c.slug === slug);
}

/** Distinct list of brands for the cars page filter. */
export function getCarBrands(): string[] {
  return Array.from(new Set(cars.map((c) => c.brand))).sort((a, b) =>
    a.localeCompare(b),
  );
}

/** Distinct list of years for the cars page filter. */
export function getCarYears(): number[] {
  return Array.from(new Set(cars.map((c) => c.year))).sort((a, b) => b - a);
}
