/**
 * Centralized business information for Afnan Hossain Auto Trading.
 * Do NOT invent addresses, hours, social media, certifications, or domains.
 */
export const business = {
  businessName: "Afnan Hossain Auto Trading",
  positioning: "Direct Car Buyer | Repaired Cars | Used Auto Spare Parts",
  contactPerson: "Afnan Hossain",
  phone: "+966564468367",
  // WhatsApp number without "+" or spaces
  whatsappNumber: "966564468367",
  whatsappUrl: "https://wa.me/966564468367",
  serviceAreas: ["Dammam", "Al Khobar", "Jubail"],
  country: "Saudi Arabia",
  region: "Eastern Province",
  // Editable business claim — not a binding promise
  availabilityClaim: "24/7 Availability",
} as const;

export type BusinessInfo = typeof business;

/** Hash route names used across the app. */
export const routes = {
  home: "",
  about: "about",
  sellYourCar: "sell-your-car",
  cars: "cars",
  spareParts: "spare-parts",
  contact: "contact",
} as const;

export type RouteName = keyof typeof routes;
