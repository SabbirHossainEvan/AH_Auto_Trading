import { business } from "@/lib/constants";

export const WHATSAPP_NUMBER = business.whatsappNumber;

/**
 * Build a wa.me link with an encoded message.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Open WhatsApp in a new tab with the given pre-filled message.
 */
export function openWhatsApp(message: string): void {
  if (typeof window === "undefined") return;
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

type Lang = "en" | "ar";

/**
 * Pre-built WhatsApp message templates — they accept the active language
 * so the conversation starts in the visitor's chosen language.
 */
export const whatsappMessages = {
  general: (lang: Lang): string =>
    lang === "ar"
      ? "مرحباً، أرغب في الاستفسار عن خدماتكم. أود معرفة المزيد من التفاصيل."
      : "Hello, I am interested in your services. I would like to know more about your available options.",

  carInquiry: (lang: Lang, carName: string): string =>
    lang === "ar"
      ? `مرحباً، أرغب في الاستفسار عن سيارة: ${carName}. هل هي متاحة؟`
      : `Hello, I am interested in this vehicle: ${carName}. Is it available?`,

  partInquiry: (lang: Lang, partName: string): string =>
    lang === "ar"
      ? `مرحباً، أرغب في الاستفسار عن قطعة الغيار: ${partName}. هل هي متاحة؟`
      : `Hello, I am interested in this spare part: ${partName}. Is it available?`,

  sellCar: (
    lang: Lang,
    details: {
      name: string;
      phone: string;
      make: string;
      model: string;
      year: string;
      condition: string;
      location: string;
      notes?: string;
    },
  ): string => {
    const lines =
      lang === "ar"
        ? [
            "مرحباً، أرغب في بيع سيارتي. هذه تفاصيلي:",
            `الاسم: ${details.name}`,
            `الهاتف: ${details.phone}`,
            `الماركة: ${details.make}`,
            `الموديل: ${details.model}`,
            `سنة الصنع: ${details.year}`,
            `حالة السيارة: ${details.condition}`,
            `الموقع: ${details.location}`,
            details.notes ? `تفاصيل إضافية: ${details.notes}` : "",
          ].filter(Boolean)
        : [
            "Hello, I would like to sell my car. Here are my details:",
            `Name: ${details.name}`,
            `Phone: ${details.phone}`,
            `Make: ${details.make}`,
            `Model: ${details.model}`,
            `Year: ${details.year}`,
            `Condition: ${details.condition}`,
            `Location: ${details.location}`,
            details.notes ? `Additional details: ${details.notes}` : "",
          ].filter(Boolean);
    return lines.join("\n");
  },

  contact: (
    lang: Lang,
    details: { name: string; phone: string; serviceType: string; message: string },
  ): string => {
    const lines =
      lang === "ar"
        ? [
            "مرحباً، لدي استفسار:",
            `الاسم: ${details.name}`,
            `الهاتف: ${details.phone}`,
            `نوع الخدمة: ${details.serviceType}`,
            `الرسالة: ${details.message}`,
          ]
        : [
            "Hello, I have an inquiry:",
            `Name: ${details.name}`,
            `Phone: ${details.phone}`,
            `Service type: ${details.serviceType}`,
            `Message: ${details.message}`,
          ];
    return lines.join("\n");
  },
};
