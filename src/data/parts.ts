// SAMPLE PLACEHOLDER DATA — replace with real spare parts inventory when available.
// Compatibility and conditions are intentionally null where unverified.
// Do not treat as real stock until replaced with verified data.

export type PartCategory =
  | "engine"
  | "transmission"
  | "exterior"
  | "interior"
  | "electrical"
  | "suspension";

export interface Part {
  id: string;
  name: string;
  category: PartCategory;
  /** Don't fabricate compatibility — null when unknown. */
  compatibleVehicle: string | null;
  /** Don't fabricate condition — null when unknown. */
  condition: string | null;
  /** Price is intentionally null for sample data ("Contact for Price") */
  price: number | null;
  image: string;
  description: string;
}

export interface PartCategoryMeta {
  id: PartCategory | "all";
  en: string;
  ar: string;
}

const IMG_BASE = "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt";

export const partCategories: PartCategoryMeta[] = [
  { id: "all", en: "All", ar: "الكل" },
  { id: "engine", en: "Engine Parts", ar: "قطع المحرك" },
  { id: "transmission", en: "Transmission", ar: "ناقل الحركة" },
  { id: "exterior", en: "Exterior Parts", ar: "قطع خارجية" },
  { id: "interior", en: "Interior Parts", ar: "قطع داخلية" },
  { id: "electrical", en: "Electrical Parts", ar: "قطع كهربائية" },
  { id: "suspension", en: "Suspension & Steering", ar: "التعليق والتوجيه" },
];

export const parts: Part[] = [
  {
    id: "engine-v6",
    name: "V6 Engine Assembly",
    category: "engine",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/183159fc5e69.jpg`,
    description:
      "Sample listing — used engine assembly. Contact to verify condition, mileage, and compatibility.",
  },
  {
    id: "gearbox-auto",
    name: "Automatic Gearbox",
    category: "transmission",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/52b2ea9491ef.jpg`,
    description:
      "Sample listing — used automatic transmission. Contact to verify condition and compatibility.",
  },
  {
    id: "headlight-assembly",
    name: "Headlight Assembly",
    category: "electrical",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/531535c6dcf2.jpg`,
    description:
      "Sample listing — used headlight assembly. Contact to verify condition and compatibility.",
  },
  {
    id: "side-mirror",
    name: "Side Mirror",
    category: "exterior",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/38d4ca9a0320.jpg`,
    description:
      "Sample listing — used side mirror. Contact to verify condition and compatibility.",
  },
  {
    id: "front-bumper",
    name: "Front Bumper",
    category: "exterior",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/036288a5221d.jpg`,
    description:
      "Sample listing — used front bumper. Contact to verify condition and compatibility.",
  },
  {
    id: "suspension-strut",
    name: "Suspension Strut",
    category: "suspension",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/c6078cfe661c.jpg`,
    description:
      "Sample listing — used suspension strut. Contact to verify condition and compatibility.",
  },
  {
    id: "car-door",
    name: "Car Door",
    category: "exterior",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/4ec1d0a5904c.jpg`,
    description:
      "Sample listing — used car door assembly. Contact to verify condition and compatibility.",
  },
  {
    id: "engine-alt",
    name: "Engine Assembly (Alt)",
    category: "engine",
    compatibleVehicle: null,
    condition: null,
    price: null,
    image: `${IMG_BASE}/89045be368bb.jpg`,
    description:
      "Sample listing — used engine assembly. Contact to verify condition, mileage, and compatibility.",
  },
];

export function getPartById(id: string): Part | undefined {
  return parts.find((p) => p.id === id);
}
