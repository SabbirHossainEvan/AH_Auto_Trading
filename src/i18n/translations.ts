export type Language = "en" | "ar";

/**
 * Translation dictionary shape — every UI string lives here.
 * Both `en` and `ar` must keep the same shape.
 */
export interface TranslationDict {
  nav: {
    home: string;
    about: string;
    sellYourCar: string;
    ourCars: string;
    spareParts: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    supporting: string;
    trustBadge: string;
    sellCta: string;
    contactCta: string;
    whatsapp: string;
    availability: string;
    servingLabel: string;
  };
  trustBar: {
    directBuyer: string;
    quickPayment: string;
    fastService: string;
    freeTowing: string;
  };
  services: {
    heading: string;
    subheading: string;
    buyDamagedTitle: string;
    buyDamagedDesc: string;
    repairedTitle: string;
    repairedDesc: string;
    sparePartsTitle: string;
    sparePartsDesc: string;
    learnMore: string;
  };
  featuredCars: {
    heading: string;
    subheading: string;
    viewAll: string;
  };
  partsShowcase: {
    heading: string;
    subheading: string;
    viewAll: string;
  };
  whyChooseUs: {
    heading: string;
    subheading: string;
    directBuyerTitle: string;
    directBuyerDesc: string;
    quickPaymentTitle: string;
    quickPaymentDesc: string;
    fastServiceTitle: string;
    fastServiceDesc: string;
    freeTowingTitle: string;
    freeTowingDesc: string;
    localServiceTitle: string;
    localServiceDesc: string;
    ctaCardTitle: string;
    ctaCardDesc: string;
    ctaCardButton: string;
  };
  howItWorks: {
    heading: string;
    subheading: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  serviceAreas: {
    heading: string;
    subheading: string;
    subtitle: string;
    servingBadge: string;
  };
  ctaBanner: {
    headline: string;
    description: string;
    whatsapp: string;
    callNow: string;
  };
  contact: {
    heading: string;
    subheading: string;
    contactPersonLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    areasLabel: string;
    availabilityLabel: string;
    serviceNote: string;
    formTitle: string;
  };
  about: {
    heroTitle: string;
    heroSubtitle: string;
    overviewTitle: string;
    overviewBody: string;
    servicesTitle: string;
    buyDamagedTitle: string;
    buyDamagedDesc: string;
    repairedTitle: string;
    repairedDesc: string;
    sparePartsTitle: string;
    sparePartsDesc: string;
    positioningTitle: string;
    positioningBody: string;
    areasTitle: string;
    areasBody: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  sellCar: {
    heroTitle: string;
    heroSubtitle: string;
    howTitle: string;
    sidePanelTitle: string;
    sidePanelDesc: string;
    preferChat: string;
    privacyNote: string;
    successMessage: string;
  };
  carsPage: {
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    brandLabel: string;
    yearLabel: string;
    sortLabel: string;
    sortNewest: string;
    sortOldest: string;
    clearFilters: string;
    emptyState: string;
    allBrands: string;
    allYears: string;
    resultsLabel: string;
  };
  carDetail: {
    back: string;
    price: string;
    contactForPrice: string;
    specsTitle: string;
    descriptionTitle: string;
    whatsappInquiry: string;
    callNow: string;
    relatedTitle: string;
    relatedEmpty: string;
    mileage: string;
    transmission: string;
    fuelType: string;
    year: string;
    brand: string;
    model: string;
  };
  partsPage: {
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    categoryAll: string;
    emptyState: string;
    compatibleVehicle: string;
    condition: string;
    descriptionTitle: string;
    inquiryButton: string;
    categoryLabel: string;
  };
  forms: {
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    serviceType: string;
    message: string;
    messagePlaceholder: string;
    sendWhatsapp: string;
    submitting: string;
    selectService: string;
    serviceBuyDamaged: string;
    serviceBuyRepaired: string;
    serviceParts: string;
    serviceGeneral: string;
    carMake: string;
    carMakePlaceholder: string;
    carModel: string;
    carModelPlaceholder: string;
    year: string;
    yearPlaceholder: string;
    vehicleCondition: string;
    conditionSelect: string;
    conditionAccident: string;
    conditionEngine: string;
    conditionTransmission: string;
    conditionFlood: string;
    conditionOld: string;
    conditionOther: string;
    location: string;
    locationPlaceholder: string;
    additionalDetails: string;
    additionalPlaceholder: string;
    photoUpload: string;
    photoHint: string;
    submitCta: string;
    successToast: string;
    required: string;
    minChars: string;
    invalidPhone: string;
    invalidYear: string;
  };
  carCard: {
    viewDetails: string;
    contactForPrice: string;
    whatsappInquiry: string;
    mileage: string;
    transmission: string;
    fuelType: string;
  };
  partCard: {
    inquiryButton: string;
    contactForPrice: string;
  };
  footer: {
    tagline: string;
    positioning: string;
    directBuyerBadge: string;
    quickLinks: string;
    servicesTitle: string;
    contactTitle: string;
    getInTouch: string;
    areasTitle: string;
    copyright: string;
    designedFor: string;
    rights: string;
  };
  common: {
    home: string;
    about: string;
    sellYourCar: string;
    ourCars: string;
    spareParts: string;
    contact: string;
    brandName: string;
    brandSub: string;
    langEn: string;
    langAr: string;
    closeMenu: string;
    openMenu: string;
    whatsapp: string;
    callNow: string;
    search: string;
    viewAll: string;
    learnMore: string;
  };
  categories: {
    engine: string;
    transmission: string;
    exterior: string;
    interior: string;
    electrical: string;
    suspension: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      sellYourCar: "Sell Your Car",
      ourCars: "Our Cars",
      spareParts: "Spare Parts",
      contact: "Contact",
      cta: "Contact Us",
    },
    hero: {
      eyebrow: "AFNAN HOSSAIN AUTO TRADING",
      headline: "WE BUY ANY CAR, ANYWHERE!",
      subheadline: "Sell Your Damaged Cars To Us!",
      supporting:
        "Direct car buyer in the Eastern Province of Saudi Arabia. We buy damaged, broken-down and unwanted vehicles, offer repaired cars for sale, and supply quality used spare parts.",
      trustBadge: "I AM A DIRECT BUYER — NOT A DEALER",
      sellCta: "SELL YOUR CAR",
      contactCta: "CONTACT US",
      whatsapp: "WhatsApp Us",
      availability: "24/7 Availability",
      servingLabel: "Serving",
    },
    trustBar: {
      directBuyer: "Direct Car Buyer",
      quickPayment: "Quick Payment",
      fastService: "Fast Service",
      freeTowing: "Free Towing",
    },
    services: {
      heading: "OUR SERVICES",
      subheading: "We buy damaged and unwanted vehicles across the Eastern Province",
      buyDamagedTitle: "Buy Damaged Cars",
      buyDamagedDesc:
        "Accident-damaged, engine-failed, flood-damaged or simply unwanted — we evaluate your vehicle and offer a fair, direct deal.",
      repairedTitle: "Repaired Cars for Sale",
      repairedDesc:
        "Quality repaired and inspected vehicles available for sale. Browse our current inventory and enquire directly.",
      sparePartsTitle: "Used Auto Spare Parts",
      sparePartsDesc:
        "Engines, transmissions, body panels, lights and more — tested used spare parts for popular makes and models.",
      learnMore: "Learn more",
    },
    featuredCars: {
      heading: "FEATURED CARS",
      subheading: "A selection of our current inventory",
      viewAll: "View All",
    },
    partsShowcase: {
      heading: "SPARE PARTS SHOWCASE",
      subheading: "Quality used parts ready to ship",
      viewAll: "View All",
    },
    whyChooseUs: {
      heading: "WHY CHOOSE US?",
      subheading: "What makes Afnan Hossain Auto Trading different",
      directBuyerTitle: "Direct Buyer, Not a Dealer",
      directBuyerDesc: "Deal directly with the buyer — no middleman, no commission, no delays.",
      quickPaymentTitle: "Quick Payment",
      quickPaymentDesc: "Simple and convenient payment process once a deal is agreed.",
      fastServiceTitle: "Fast Service",
      fastServiceDesc: "Responsive customer support and quick evaluations.",
      freeTowingTitle: "Free Towing",
      freeTowingDesc: "Available for eligible damaged vehicles — ask when you contact us.",
      localServiceTitle: "Local Service",
      localServiceDesc: "Serving Dammam, Al Khobar, and Jubail — your Eastern Province buyer.",
      ctaCardTitle: "Ready to sell?",
      ctaCardDesc: "Tell us about your vehicle and get a direct offer today.",
      ctaCardButton: "SELL YOUR CAR",
    },
    howItWorks: {
      heading: "HOW IT WORKS",
      subheading: "Three simple steps from contact to cash",
      step1Title: "Step 1: Contact Us",
      step1Desc: "Send us your vehicle details through WhatsApp or the sell form.",
      step2Title: "Step 2: Get an Offer",
      step2Desc: "We review your information and respond with a fair, direct offer.",
      step3Title: "Step 3: Sell Your Car",
      step3Desc: "Agree on the deal, arrange pickup, and get paid. It's that simple.",
    },
    serviceAreas: {
      heading: "AREAS WE SERVE",
      subheading: "Proudly serving the Eastern Province of Saudi Arabia",
      subtitle: "Saudi Arabia — Eastern Province",
      servingBadge: "Serving this area",
    },
    ctaBanner: {
      headline: "READY TO SELL YOUR DAMAGED CAR?",
      description:
        "Contact Afnan Hossain directly. Get a fair evaluation and a fast, no-pressure offer for your vehicle.",
      whatsapp: "WhatsApp Us",
      callNow: "Call Now",
    },
    contact: {
      heading: "GET IN TOUCH",
      subheading: "Reach out any time — we respond on WhatsApp and by phone",
      contactPersonLabel: "Contact Person",
      phoneLabel: "Phone",
      whatsappLabel: "WhatsApp",
      areasLabel: "Service Areas",
      availabilityLabel: "Availability",
      serviceNote:
        "We serve Dammam, Al Khobar, and Jubail. Contact us to confirm service availability in your area.",
      formTitle: "Send Us a Message",
    },
    about: {
      heroTitle: "YOUR TRUSTED AUTOMOTIVE BUYER",
      heroSubtitle:
        "Direct Car Buyer | Repaired Cars | Used Auto Spare Parts — based in the Eastern Province, Saudi Arabia.",
      overviewTitle: "About Afnan Hossain Auto Trading",
      overviewBody:
        "Afnan Hossain Auto Trading is an independent automotive buyer serving drivers across the Eastern Province of Saudi Arabia. We buy damaged, broken-down and unwanted vehicles, offer repaired cars for sale, and supply quality used spare parts. Our approach is simple: deal directly with the buyer, get a fair evaluation, and complete the sale without middlemen or unnecessary delays.",
      servicesTitle: "What We Do",
      buyDamagedTitle: "Buy Damaged Cars",
      buyDamagedDesc:
        "We buy accident-damaged, engine-failed, flood-damaged and unwanted vehicles. Send us your details and get a direct offer.",
      repairedTitle: "Repaired Cars for Sale",
      repairedDesc:
        "Repaired and inspected vehicles available for sale. Browse the inventory and enquire about any vehicle directly.",
      sparePartsTitle: "Used Auto Spare Parts",
      sparePartsDesc:
        "Engines, transmissions, body panels, lights and more — tested used spare parts for popular makes and models.",
      positioningTitle: "I AM A DIRECT BUYER — NOT A DEALER",
      positioningBody:
        "When you contact Afnan Hossain Auto Trading, you deal directly with the buyer. No middleman, no commission, no commission-driven pricing. Just a straightforward conversation about your vehicle and a fair offer.",
      areasTitle: "Areas We Serve",
      areasBody:
        "We serve Dammam, Al Khobar, and Jubail. Contact us to confirm service availability for your specific location.",
      ctaTitle: "READY TO SELL YOUR CAR?",
      ctaDescription: "Tell us about your vehicle and get a direct offer today.",
      ctaButton: "SELL YOUR CAR",
    },
    sellCar: {
      heroTitle: "SELL YOUR DAMAGED CAR TO US",
      heroSubtitle:
        "Fill in your vehicle details below and we'll continue the conversation on WhatsApp. Nothing is uploaded to a server.",
      howTitle: "How Selling Works",
      sidePanelTitle: "Prefer to chat first?",
      sidePanelDesc:
        "Send us a message on WhatsApp or give us a call. We're happy to answer questions before you fill out the form.",
      preferChat: "Chat on WhatsApp",
      privacyNote:
        "Your information is only used to start a WhatsApp conversation. Nothing is uploaded to a server.",
      successMessage: "Opening WhatsApp with your details…",
    },
    carsPage: {
      heroTitle: "AVAILABLE REPAIRED CARS",
      heroSubtitle: "Browse our current inventory. All prices and details are confirmed on enquiry.",
      searchPlaceholder: "Search by brand or model…",
      brandLabel: "Brand",
      yearLabel: "Year",
      sortLabel: "Sort by",
      sortNewest: "Newest",
      sortOldest: "Oldest",
      clearFilters: "Clear Filters",
      emptyState: "No cars available right now. Please check back soon or contact us.",
      allBrands: "All Brands",
      allYears: "All Years",
      resultsLabel: "vehicles",
    },
    carDetail: {
      back: "Back to Cars",
      price: "Price",
      contactForPrice: "Contact for Price",
      specsTitle: "Specifications",
      descriptionTitle: "Description",
      whatsappInquiry: "WhatsApp Inquiry",
      callNow: "Call Now",
      relatedTitle: "RELATED VEHICLES",
      relatedEmpty: "No other vehicles available right now.",
      mileage: "Mileage",
      transmission: "Transmission",
      fuelType: "Fuel Type",
      year: "Year",
      brand: "Brand",
      model: "Model",
    },
    partsPage: {
      heroTitle: "USED CAR SPARE PARTS",
      heroSubtitle:
        "Browse our sample parts catalogue. All availability and pricing is confirmed on enquiry.",
      searchPlaceholder: "Search parts…",
      categoryAll: "All",
      emptyState: "No parts available right now. Please contact us with your requirements.",
      compatibleVehicle: "Compatible Vehicle",
      condition: "Condition",
      descriptionTitle: "Description",
      inquiryButton: "Enquire on WhatsApp",
      categoryLabel: "Category",
    },
    forms: {
      fullName: "Full Name",
      fullNamePlaceholder: "Your full name",
      phone: "Phone Number",
      phonePlaceholder: "+966 5xx xxx xxx",
      serviceType: "Service Type",
      message: "Message",
      messagePlaceholder: "Tell us a little about what you need…",
      sendWhatsapp: "Send via WhatsApp",
      submitting: "Opening WhatsApp…",
      selectService: "Select a service",
      serviceBuyDamaged: "Buy My Damaged Car",
      serviceBuyRepaired: "Buy a Repaired Car",
      serviceParts: "Spare Parts Inquiry",
      serviceGeneral: "General Inquiry",
      carMake: "Car Make",
      carMakePlaceholder: "e.g. Toyota",
      carModel: "Car Model",
      carModelPlaceholder: "e.g. Camry",
      year: "Manufacturing Year",
      yearPlaceholder: "e.g. 2019",
      vehicleCondition: "Vehicle Condition",
      conditionSelect: "Select condition",
      conditionAccident: "Accident Damaged",
      conditionEngine: "Engine Problem",
      conditionTransmission: "Transmission Problem",
      conditionFlood: "Flood Damaged",
      conditionOld: "Old / Unwanted",
      conditionOther: "Other",
      location: "Location",
      locationPlaceholder: "e.g. Dammam",
      additionalDetails: "Additional Details",
      additionalPlaceholder: "Anything else we should know…",
      photoUpload: "Vehicle Photo (optional)",
      photoHint: "Preview only — no file is uploaded.",
      submitCta: "Get Offer",
      successToast: "Opening WhatsApp with your details…",
      required: "This field is required",
      minChars: "Must be at least {n} characters",
      invalidPhone: "Please enter a valid phone number",
      invalidYear: "Please enter a valid year",
    },
    carCard: {
      viewDetails: "View Details",
      contactForPrice: "Contact for Price",
      whatsappInquiry: "WhatsApp inquiry",
      mileage: "Mileage",
      transmission: "Transmission",
      fuelType: "Fuel",
    },
    partCard: {
      inquiryButton: "Enquire",
      contactForPrice: "Contact for Price",
    },
    footer: {
      tagline: "Direct Car Buyer | Repaired Cars | Used Auto Spare Parts",
      positioning: "Based in the Eastern Province, Saudi Arabia.",
      directBuyerBadge: "I AM A DIRECT BUYER — NOT A DEALER",
      quickLinks: "Quick Links",
      servicesTitle: "Our Services",
      contactTitle: "Contact",
      getInTouch: "Get In Touch",
      areasTitle: "Service Areas",
      copyright: "© 2024 Afnan Hossain Auto Trading.",
      designedFor: "Designed for the Eastern Province, Saudi Arabia.",
      rights: "All rights reserved.",
    },
    common: {
      home: "Home",
      about: "About",
      sellYourCar: "Sell Your Car",
      ourCars: "Our Cars",
      spareParts: "Spare Parts",
      contact: "Contact",
      brandName: "AFNAN HOSSAIN",
      brandSub: "AUTO TRADING",
      langEn: "EN",
      langAr: "AR",
      closeMenu: "Close menu",
      openMenu: "Open menu",
      whatsapp: "WhatsApp",
      callNow: "Call Now",
      search: "Search",
      viewAll: "View All",
      learnMore: "Learn more",
    },
    categories: {
      engine: "Engine Parts",
      transmission: "Transmission",
      exterior: "Exterior Parts",
      interior: "Interior Parts",
      electrical: "Electrical Parts",
      suspension: "Suspension & Steering",
    },
    seo: {
      title:
        "Afnan Hossain Auto Trading | Direct Car Buyer in Dammam, Khobar, Jubail",
      description:
        "Direct car buyer in the Eastern Province, Saudi Arabia. We buy damaged cars, sell repaired cars, and supply used auto spare parts across Dammam, Al Khobar, and Jubail.",
      keywords:
        "direct car buyer, damaged cars, sell car Dammam, repaired cars Saudi Arabia, used spare parts Khobar, Afnan Hossain Auto Trading",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      sellYourCar: "بِع سيارتك",
      ourCars: "سياراتنا",
      spareParts: "قطع الغيار",
      contact: "تواصل معنا",
      cta: "تواصل معنا",
    },
    hero: {
      eyebrow: "أفنان حسين لتجارة السيارات",
      headline: "نشتري أي سيارة، في أي مكان!",
      subheadline: "بِع سيارتك التالفة لنا!",
      supporting:
        "مشترٍ مباشر للسيارات في المنطقة الشرقية بالمملكة العربية السعودية. نشتري السيارات التالفة والمتعطلة وغير المرغوبة، ونوفّر سيارات مصلحة للبيع، ونزوّد قطع غيار مستعملة بجودة عالية.",
      trustBadge: "أنا مشترٍ مباشر — لا وسيط",
      sellCta: "بِع سيارتك",
      contactCta: "تواصل معنا",
      whatsapp: "راسلنا واتساب",
      availability: "متاح 24/7",
      servingLabel: "نخدم",
    },
    trustBar: {
      directBuyer: "مشترٍ مباشر للسيارات",
      quickPayment: "دفع سريع",
      fastService: "خدمة سريعة",
      freeTowing: "سحب مجاني",
    },
    services: {
      heading: "خدماتنا",
      subheading: "نشتري السيارات التالفة وغير المرغوب فيها في المنطقة الشرقية",
      buyDamagedTitle: "شراء السيارات التالفة",
      buyDamagedDesc:
        "تالفة من حادث، عطل في المحرك، تالفة من فيضان أو غير مرغوب فيها — نقيّم سيارتك ونقدّم عرضاً مباشراً وعادلاً.",
      repairedTitle: "سيارات مصلحة للبيع",
      repairedDesc:
        "سيارات مصلحة ومفحوصة متوفرة للبيع. تصفّح المخزون الحالي واستفسر مباشرة.",
      sparePartsTitle: "قطع غيار مستعملة",
      sparePartsDesc:
        "محركات، ناقلات حركة، ألواح هيكل، إضاءة وأكثر — قطع غيار مستعملة مفحوصة للماركات والموديلات الشائعة.",
      learnMore: "اعرف المزيد",
    },
    featuredCars: {
      heading: "سيارات مميزة",
      subheading: "مختارات من مخزوننا الحالي",
      viewAll: "عرض الكل",
    },
    partsShowcase: {
      heading: "عرض قطع الغيار",
      subheading: "قطع غيار مستعملة جاهزة للشحن",
      viewAll: "عرض الكل",
    },
    whyChooseUs: {
      heading: "لماذا تختارنا؟",
      subheading: "ما الذي يميّز أفنان حسين لتجارة السيارات",
      directBuyerTitle: "مشترٍ مباشر، لا وسيط",
      directBuyerDesc: "تعامل مباشرة مع المشتري — لا وسيط، لا عمولة، لا تأخير.",
      quickPaymentTitle: "دفع سريع",
      quickPaymentDesc: "عملية دفع بسيطة ومريحة بعد الاتفاق على الصفقة.",
      fastServiceTitle: "خدمة سريعة",
      fastServiceDesc: "دعم سريع للعملاء وتقييمات سريعة للسيارات.",
      freeTowingTitle: "سحب مجاني",
      freeTowingDesc: "متاح للسيارات التالفة المؤهلة — اسأل عند التواصل معنا.",
      localServiceTitle: "خدمة محلية",
      localServiceDesc: "نخدم الدمام والخبر والجبيل — مشتريك في المنطقة الشرقية.",
      ctaCardTitle: "هل أنت مستعد للبيع؟",
      ctaCardDesc: "أخبرنا عن سيارتك واحصل على عرض مباشر اليوم.",
      ctaCardButton: "بِع سيارتك",
    },
    howItWorks: {
      heading: "كيف يعمل",
      subheading: "ثلاث خطوات بسيطة من التواصل إلى الاستلام",
      step1Title: "الخطوة 1: تواصل معنا",
      step1Desc: "أرسل تفاصيل سيارتك عبر واتساب أو عبر نموذج البيع.",
      step2Title: "الخطوة 2: احصل على عرض",
      step2Desc: "نراجع معلوماتك ونردّ بعرض مباشر وعادل.",
      step3Title: "الخطوة 3: بِع سيارتك",
      step3Desc: "اتفق على الصفقة، رتّب السحب، واستلم المبلغ. بهذه البساطة.",
    },
    serviceAreas: {
      heading: "مناطق نخدمها",
      subheading: "نخدم بفخر المنطقة الشرقية بالمملكة العربية السعودية",
      subtitle: "المملكة العربية السعودية — المنطقة الشرقية",
      servingBadge: "نخدم هذه المنطقة",
    },
    ctaBanner: {
      headline: "هل أنت مستعد لبيع سيارتك التالفة؟",
      description:
        "تواصل مباشرة مع أفنان حسين. احصل على تقييم عادل وعرض سريع وبدون ضغط لسيارتك.",
      whatsapp: "راسلنا واتساب",
      callNow: "اتصل الآن",
    },
    contact: {
      heading: "تواصل معنا",
      subheading: "تواصل في أي وقت — نردّ على واتساب والهاتف",
      contactPersonLabel: "للتواصل مع",
      phoneLabel: "الهاتف",
      whatsappLabel: "واتساب",
      areasLabel: "مناطق الخدمة",
      availabilityLabel: "التوفّر",
      serviceNote:
        "نخدم الدمام والخبر والجبيل. تواصل معنا للتأكد من توفّر الخدمة في منطقتك.",
      formTitle: "أرسل لنا رسالة",
    },
    about: {
      heroTitle: "مشتري السيارات الموثوق به",
      heroSubtitle:
        "مشترٍ مباشر للسيارات | سيارات مصلحة | قطع غيار مستعملة — في المنطقة الشرقية، المملكة العربية السعودية.",
      overviewTitle: "عن أفنان حسين لتجارة السيارات",
      overviewBody:
        "أفنان حسين لتجارة السيارات مشترٍ مستقل للسيارات يخدم السائقين في جميع أنحاء المنطقة الشرقية بالمملكة العربية السعودية. نشتري السيارات التالفة والمتعطلة وغير المرغوب فيها، ونوفّر سيارات مصلحة للبيع، ونزوّد قطع غيار مستعملة بجودة عالية. منهجنا بسيط: تعامل مباشرة مع المشتري، احصل على تقييم عادل، وأكمل البيع بدون وسطاء أو تأخير.",
      servicesTitle: "ماذا نقدّم",
      buyDamagedTitle: "شراء السيارات التالفة",
      buyDamagedDesc:
        "نشتري السيارات التالفة من حادث، أو بعطل في المحرك، أو تالفة من فيضان، أو غير المرغوب فيها. أرسل تفاصيلك واحصل على عرض مباشر.",
      repairedTitle: "سيارات مصلحة للبيع",
      repairedDesc:
        "سيارات مصلحة ومفحوصة متوفرة للبيع. تصفّح المخزون واستفسر عن أي سيارة مباشرة.",
      sparePartsTitle: "قطع غيار مستعملة",
      sparePartsDesc:
        "محركات، ناقلات حركة، ألواح هيكل، إضاءة وأكثر — قطع غيار مستعملة مفحوصة للماركات والموديلات الشائعة.",
      positioningTitle: "أنا مشترٍ مباشر — لا وسيط",
      positioningBody:
        "عند التواصل مع أفنان حسين لتجارة السيارات، تتعامل مباشرة مع المشتري. لا وسيط، لا عمولة، لا تسعير مدفوع بالعمولة. فقط محادثة مباشرة عن سيارتك وعرض عادل.",
      areasTitle: "مناطق نخدمها",
      areasBody:
        "نخدم الدمام والخبر والجبيل. تواصل معنا للتأكد من توفّر الخدمة لموقعك تحديداً.",
      ctaTitle: "هل أنت مستعد لبيع سيارتك؟",
      ctaDescription: "أخبرنا عن سيارتك واحصل على عرض مباشر اليوم.",
      ctaButton: "بِع سيارتك",
    },
    sellCar: {
      heroTitle: "بِع سيارتك التالفة لنا",
      heroSubtitle:
        "املأ تفاصيل سيارتك أدناه وسنكمل المحادثة على واتساب. لا يتم رفع أي بيانات إلى أي خادم.",
      howTitle: "كيف تتم عملية البيع",
      sidePanelTitle: "تفضّل المحادثة أولاً؟",
      sidePanelDesc:
        "أرسل لنا رسالة على واتساب أو اتصل بنا. يسعدنا الإجابة على أسئلتك قبل ملء النموذج.",
      preferChat: "تحدّث عبر واتساب",
      privacyNote:
        "تُستخدم معلوماتك فقط لبدء محادثة على واتساب. لا يتم رفع أي شيء إلى أي خادم.",
      successMessage: "جارٍ فتح واتساب بتفاصيلك…",
    },
    carsPage: {
      heroTitle: "السيارات المصلحة المتوفرة",
      heroSubtitle: "تصفّح مخزوننا الحالي. تُؤكَّد جميع الأسعار والتفاصيل عند الاستفسار.",
      searchPlaceholder: "ابحث بالماركة أو الموديل…",
      brandLabel: "الماركة",
      yearLabel: "السنة",
      sortLabel: "ترتيب حسب",
      sortNewest: "الأحدث",
      sortOldest: "الأقدم",
      clearFilters: "مسح التصفية",
      emptyState: "لا توجد سيارات متاحة حالياً. يرجى المراجعة لاحقاً أو التواصل معنا.",
      allBrands: "كل الماركات",
      allYears: "كل السنوات",
      resultsLabel: "مركبة",
    },
    carDetail: {
      back: "العودة إلى السيارات",
      price: "السعر",
      contactForPrice: "السعر عند الاتصال",
      specsTitle: "المواصفات",
      descriptionTitle: "الوصف",
      whatsappInquiry: "استفسار عبر واتساب",
      callNow: "اتصل الآن",
      relatedTitle: "سيارات ذات صلة",
      relatedEmpty: "لا توجد سيارات أخرى متاحة حالياً.",
      mileage: "عداد المسافة",
      transmission: "ناقل الحركة",
      fuelType: "نوع الوقود",
      year: "السنة",
      brand: "الماركة",
      model: "الموديل",
    },
    partsPage: {
      heroTitle: "قطع غيار السيارات المستعملة",
      heroSubtitle:
        "تصفّح عيّنات كتالوج القطع لدينا. تُؤكَّد كل التوفّر والأسعار عند الاستفسار.",
      searchPlaceholder: "ابحث عن قطع…",
      categoryAll: "الكل",
      emptyState: "لا توجد قطع متاحة حالياً. يرجى التواصل معنا بمتطلباتك.",
      compatibleVehicle: "السيارة المتوافقة",
      condition: "الحالة",
      descriptionTitle: "الوصف",
      inquiryButton: "استفسار عبر واتساب",
      categoryLabel: "الفئة",
    },
    forms: {
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "اسمك الكامل",
      phone: "رقم الهاتف",
      phonePlaceholder: "+966 5xx xxx xxx",
      serviceType: "نوع الخدمة",
      message: "الرسالة",
      messagePlaceholder: "أخبرنا قليلاً عمّا تحتاجه…",
      sendWhatsapp: "إرسال عبر واتساب",
      submitting: "جارٍ فتح واتساب…",
      selectService: "اختر الخدمة",
      serviceBuyDamaged: "بِع سيارتي التالفة",
      serviceBuyRepaired: "شراء سيارة مصلحة",
      serviceParts: "استفسار عن قطع غيار",
      serviceGeneral: "استفسار عام",
      carMake: "ماركة السيارة",
      carMakePlaceholder: "مثال: تويوتا",
      carModel: "موديل السيارة",
      carModelPlaceholder: "مثال: كامري",
      year: "سنة الصنع",
      yearPlaceholder: "مثال: 2019",
      vehicleCondition: "حالة السيارة",
      conditionSelect: "اختر الحالة",
      conditionAccident: "تالفة من حادث",
      conditionEngine: "مشكلة في المحرك",
      conditionTransmission: "مشكلة في ناقل الحركة",
      conditionFlood: "تالفة من فيضان",
      conditionOld: "قديمة / غير مرغوبة",
      conditionOther: "أخرى",
      location: "الموقع",
      locationPlaceholder: "مثال: الدمام",
      additionalDetails: "تفاصيل إضافية",
      additionalPlaceholder: "أي شيء آخر يجب أن نعرفه…",
      photoUpload: "صورة السيارة (اختياري)",
      photoHint: "معاينة فقط — لا يتم رفع أي ملف.",
      submitCta: "احصل على عرض",
      successToast: "جارٍ فتح واتساب بتفاصيلك…",
      required: "هذا الحقل مطلوب",
      minChars: "يجب ألا يقل عن {n} أحرف",
      invalidPhone: "يرجى إدخال رقم هاتف صحيح",
      invalidYear: "يرجى إدخال سنة صحيحة",
    },
    carCard: {
      viewDetails: "عرض التفاصيل",
      contactForPrice: "السعر عند الاتصال",
      whatsappInquiry: "استفسار عبر واتساب",
      mileage: "المسافة",
      transmission: "ناقل الحركة",
      fuelType: "الوقود",
    },
    partCard: {
      inquiryButton: "استفسار",
      contactForPrice: "السعر عند الاتصال",
    },
    footer: {
      tagline: "مشترٍ مباشر للسيارات | سيارات مصلحة | قطع غيار مستعملة",
      positioning: "في المنطقة الشرقية، المملكة العربية السعودية.",
      directBuyerBadge: "أنا مشترٍ مباشر — لا وسيط",
      quickLinks: "روابط سريعة",
      servicesTitle: "خدماتنا",
      contactTitle: "تواصل",
      getInTouch: "تواصل معنا",
      areasTitle: "مناطق الخدمة",
      copyright: "© 2024 أفنان حسين لتجارة السيارات.",
      designedFor: "مصمّم للمنطقة الشرقية، المملكة العربية السعودية.",
      rights: "جميع الحقوق محفوظة.",
    },
    common: {
      home: "الرئيسية",
      about: "من نحن",
      sellYourCar: "بِع سيارتك",
      ourCars: "سياراتنا",
      spareParts: "قطع الغيار",
      contact: "تواصل",
      brandName: "أفنان حسين",
      brandSub: "لتجارة السيارات",
      langEn: "EN",
      langAr: "AR",
      closeMenu: "إغلاق القائمة",
      openMenu: "فتح القائمة",
      whatsapp: "واتساب",
      callNow: "اتصل الآن",
      search: "بحث",
      viewAll: "عرض الكل",
      learnMore: "اعرف المزيد",
    },
    categories: {
      engine: "قطع المحرك",
      transmission: "ناقل الحركة",
      exterior: "قطع خارجية",
      interior: "قطع داخلية",
      electrical: "قطع كهربائية",
      suspension: "التعليق والتوجيه",
    },
    seo: {
      title:
        "أفنان حسين لتجارة السيارات | مشترٍ مباشر للسيارات في الدمام والخبر والجبيل",
      description:
        "مشترٍ مباشر للسيارات في المنطقة الشرقية، المملكة العربية السعودية. نشتري السيارات التالفة، ونبيع السيارات المصلحة، ونوفّر قطع غيار مستعملة في الدمام والخبر والجبيل.",
      keywords:
        "مشتري سيارات مباشر، سيارات تالفة، بيع سيارة الدمام، سيارات مصلحة السعودية، قطع غيار مستعملة الخبر، أفنان حسين لتجارة السيارات",
    },
  },
};
