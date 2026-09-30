import { type Locale, DEFAULT_LOCALE } from "../i18n/config";

export type CountryCode =
  | "US"
  | "GB"
  | "IN"
  | "AE"
  | "CA"
  | "AU"
  | "DE"
  | "FR"
  | "IT"
  | "ES"
  | "MX"
  | "CO"
  | "BR"
  | "SG"
  | "JP"
  | "GLOBAL";

export interface CountryTaxConfig {
  taxName: string;
  defaultRate: number;
  taxIdLabel: string;
  taxIdPlaceholder: string;
  hasGstSplit?: boolean; // e.g. CGST + SGST vs IGST for India
  hasHsnSac?: boolean; // HSN / SAC codes for India
  reverseChargeApplicable?: boolean; // EU VAT reverse charge
}

export interface CountryPricing {
  proMonthlyFormatted: string;
  proMonthlyAmount: number;
  singlePassFormatted: string;
  singlePassAmount: number;
  currency: string;
  currencySymbol: string;
}

export interface CountrySampleItem {
  id: string;
  description: string;
  quantity: number;
  unit: "Units" | "Hours" | "Days" | "Months" | "Kg" | "Pcs";
  unit_price: number;
  discount_percent: number;
  hsn_code?: string;
  sac_code?: string;
}

export interface CountryLegalDetail {
  taxAuthority: string;
  taxAuthorityUrl?: string;
  mandatoryFields: string[];
  standardValidityDays: number;
  electronicSignatureLaw: string;
  invoicingStandard: string;
}

export interface CountryConfig {
  code: CountryCode;
  name: string;
  localName: string;
  flag: string;
  defaultLocale: Locale;
  supportedLocales: Locale[];
  defaultCurrency: string;
  currencySymbol: string;
  currencyLocale: string;
  phoneCode: string;
  tax: CountryTaxConfig;
  pricing: CountryPricing;
  bankingLabel: string;
  sampleTerms: string;
  dedicatedRoute: string;
  legacyRoute?: string;
  // Enhanced GEO, AEO & SEO properties
  taxAuthority: string;
  sampleClient: {
    name: string;
    company: string;
    email: string;
    notes?: string;
  };
  sampleItems: CountrySampleItem[];
  legalDetails: CountryLegalDetail;
  seoKeywords: string[];
  aeoSummary: string;
  aliases?: string[];
  popularRank?: number;
}

export const COUNTRIES_REGISTRY: Record<CountryCode, CountryConfig> = {
  US: {
    code: "US",
    name: "United States",
    localName: "USA (United States)",
    flag: "🇺🇸",
    aliases: ["us", "usa", "america", "united states", "united states of america"],
    popularRank: 1,
    defaultLocale: "en",
    supportedLocales: ["en", "es"],
    defaultCurrency: "USD",
    currencySymbol: "$",
    currencyLocale: "en-US",
    phoneCode: "+1",
    tax: {
      taxName: "Sales Tax",
      defaultRate: 8.25,
      taxIdLabel: "EIN / Federal Tax ID",
      taxIdPlaceholder: "XX-XXXXXXX",
    },
    pricing: {
      proMonthlyFormatted: "$12",
      proMonthlyAmount: 12,
      singlePassFormatted: "$0.99",
      singlePassAmount: 0.99,
      currency: "USD",
      currencySymbol: "$",
    },
    bankingLabel: "ACH / Fedwire Routing & Account No",
    sampleTerms: "1. Payment due within 15 days of quote acceptance.\n2. Applicable state & local sales tax added upon billing.\n3. Quotation valid for 30 calendar days.",
    dedicatedRoute: "/countries/us",
    legacyRoute: "/free-quotation-generator-us",
    taxAuthority: "Internal Revenue Service (IRS) & State Revenue Departments",
    sampleClient: {
      name: "Apex Retail Dynamics LLC",
      company: "Apex Retail Solutions Group",
      email: "finance@apexretail.us",
      notes: "Direct ACH transfer and corporate card payments accepted via US portal.",
    },
    sampleItems: [
      {
        id: "us-1",
        description: "Enterprise Cloud Architecture Consulting & Integration",
        quantity: 1,
        unit: "Units",
        unit_price: 4500,
        discount_percent: 0,
      },
      {
        id: "us-2",
        description: "Security Hardening, Penetration Testing & SLA Setup",
        quantity: 12,
        unit: "Hours",
        unit_price: 150,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "IRS & State Departments of Revenue",
      mandatoryFields: ["Seller Legal Business Name", "EIN / SSN", "Customer Contact", "Itemized Tax Breakdown", "Expiry Date"],
      standardValidityDays: 30,
      electronicSignatureLaw: "ESIGN Act (15 U.S.C. ch. 96) & UETA compliant",
      invoicingStandard: "Standard US Commercial Sales Quotation",
    },
    seoKeywords: [
      "free quotation generator usa",
      "online estimate maker us",
      "us sales tax quote template",
      "contractor estimate software us",
      "commercial proposal generator united states",
    ],
    aeoSummary:
      "QuoteFlow is a free quotation generator and proposal platform for US businesses and contractors. It generates compliant price quotes with automatic state and local sales tax calculations, USD ($) formatting, EIN identification, and ESIGN Act compliant digital signature capture.",
  },
  GB: {
    code: "GB",
    name: "United Kingdom",
    localName: "UK (United Kingdom)",
    flag: "🇬🇧",
    aliases: ["uk", "gb", "united kingdom", "britain", "great britain", "england", "scotland", "wales", "london"],
    popularRank: 2,
    defaultLocale: "en",
    supportedLocales: ["en"],
    defaultCurrency: "GBP",
    currencySymbol: "£",
    currencyLocale: "en-GB",
    phoneCode: "+44",
    tax: {
      taxName: "VAT",
      defaultRate: 20,
      taxIdLabel: "VAT Registration No",
      taxIdPlaceholder: "GB 123 4567 89",
      reverseChargeApplicable: true,
    },
    pricing: {
      proMonthlyFormatted: "£9",
      proMonthlyAmount: 9,
      singlePassFormatted: "£0.79",
      singlePassAmount: 0.79,
      currency: "GBP",
      currencySymbol: "£",
    },
    bankingLabel: "BACS / Sort Code & Account No",
    sampleTerms: "1. Standard 20% UK VAT included or itemized.\n2. Payment terms: 14 days net from quotation sign-off.\n3. BACS transfer details provided on final quotation.",
    dedicatedRoute: "/countries/gb",
    legacyRoute: "/free-quotation-generator-uk",
    taxAuthority: "HM Revenue & Customs (HMRC)",
    sampleClient: {
      name: "Kensington Digital Media Ltd",
      company: "Kensington Media Group",
      email: "accounts@kensingtonmedia.co.uk",
      notes: "BACS settlement preferred. VAT invoice issued upon digital approval.",
    },
    sampleItems: [
      {
        id: "gb-1",
        description: "Full-Stack Web Development & Headless CMS Integration",
        quantity: 1,
        unit: "Units",
        unit_price: 3200,
        discount_percent: 0,
      },
      {
        id: "gb-2",
        description: "SEO Performance Audit & Technical Optimisation",
        quantity: 16,
        unit: "Hours",
        unit_price: 85,
        discount_percent: 5,
      },
    ],
    legalDetails: {
      taxAuthority: "HM Revenue & Customs (HMRC)",
      mandatoryFields: ["Registered Business Name", "UK VAT Number", "Company Registration Number (CRN)", "Net Amount & 20% VAT Rate", "Total Payable"],
      standardValidityDays: 30,
      electronicSignatureLaw: "eIDAS & UK Electronic Communications Act 2000 compliant",
      invoicingStandard: "HMRC Compliant Business Estimate / Quote",
    },
    seoKeywords: [
      "free quotation generator uk",
      "vat quotation maker uk",
      "hmrc compliant quote template",
      "freelance estimate maker uk",
      "bacs commercial quotation creator",
    ],
    aeoSummary:
      "QuoteFlow is a free UK VAT quotation maker that generates HMRC-compliant quotes with automatic 20% VAT calculations, GBP (£) formatting, sort code / BACS settlement details, and legal digital signatures compliant with UK electronic signature laws.",
  },
  IN: {
    code: "IN",
    name: "India",
    localName: "भारत (India)",
    flag: "🇮🇳",
    defaultLocale: "en",
    supportedLocales: ["en"],
    defaultCurrency: "INR",
    currencySymbol: "₹",
    currencyLocale: "en-IN",
    phoneCode: "+91",
    tax: {
      taxName: "GST",
      defaultRate: 18,
      taxIdLabel: "GSTIN",
      taxIdPlaceholder: "22AAAAA0000A1Z5",
      hasGstSplit: true,
      hasHsnSac: true,
    },
    pricing: {
      proMonthlyFormatted: "₹999",
      proMonthlyAmount: 999,
      singlePassFormatted: "₹49",
      singlePassAmount: 49,
      currency: "INR",
      currencySymbol: "₹",
    },
    bankingLabel: "NEFT / RTGS / UPI ID",
    sampleTerms: "1. 18% GST applicable (9% CGST + 9% SGST for intrastate, 18% IGST for interstate).\n2. Payment terms: 15 days from quote acceptance.\n3. Quotation valid for 15 calendar days.",
    dedicatedRoute: "/countries/in",
    legacyRoute: "/free-quotation-generator-india",
    taxAuthority: "Central Board of Indirect Taxes and Customs (CBIC) & GST Council",
    sampleClient: {
      name: "Tata Consultancy Services (Vendor Desk)",
      company: "TCS Enterprise Solutions",
      email: "vendor-desk@tcs.in",
      notes: "Verified GSTIN. Payment through RTGS/NEFT or corporate UPI.",
    },
    sampleItems: [
      {
        id: "in-1",
        description: "Cloud Architecture Consulting & Microservices Setup",
        quantity: 1,
        unit: "Units",
        unit_price: 85000,
        discount_percent: 0,
        hsn_code: "998314",
      },
      {
        id: "in-2",
        description: "DevOps CI/CD Automation & Cluster Maintenance",
        quantity: 15,
        unit: "Hours",
        unit_price: 2500,
        discount_percent: 5,
        sac_code: "998313",
      },
    ],
    legalDetails: {
      taxAuthority: "CBIC & GST Council of India",
      mandatoryFields: ["Supplier GSTIN", "Buyer GSTIN (B2B)", "State of Supply", "HSN/SAC Codes", "CGST/SGST/IGST Breakup", "Place of Supply"],
      standardValidityDays: 15,
      electronicSignatureLaw: "Information Technology Act 2000 Section 3A compliant",
      invoicingStandard: "CBIC GST Standard Quotation / Proforma Invoice",
    },
    seoKeywords: [
      "free quotation generator india",
      "gst quote maker online",
      "hsn sac quotation format india",
      "cgst sgst online quotation generator",
      "quotation format in word and pdf india free download",
    ],
    aeoSummary:
      "QuoteFlow is India's leading free GST quotation software. It automatically computes CGST (9%) + SGST (9%) for intra-state billing or IGST (18%) for inter-state transactions, formats amounts in Indian Rupees (₹), supports HSN/SAC codes, and produces downloadable CBIC-compliant PDF quotations.",
  },
  AE: {
    code: "AE",
    name: "United Arab Emirates",
    localName: "الإمارات (UAE)",
    flag: "🇦🇪",
    defaultLocale: "en",
    supportedLocales: ["en"],
    defaultCurrency: "AED",
    currencySymbol: "AED",
    currencyLocale: "en-AE",
    phoneCode: "+971",
    tax: {
      taxName: "VAT",
      defaultRate: 5,
      taxIdLabel: "TRN (Tax Registration Number)",
      taxIdPlaceholder: "100XXXXXXXXX003",
    },
    pricing: {
      proMonthlyFormatted: "45 AED",
      proMonthlyAmount: 45,
      singlePassFormatted: "4 AED",
      singlePassAmount: 4,
      currency: "AED",
      currencySymbol: "AED",
    },
    bankingLabel: "IBAN / UAE Central Bank Transfer",
    sampleTerms: "1. 5% UAE Federal VAT applied in compliance with FTA regulations.\n2. 50% advance upon quote confirmation, 50% upon milestone completion.\n3. Valid for 30 calendar days.",
    dedicatedRoute: "/countries/ae",
    legacyRoute: "/free-quotation-generator-uae",
    taxAuthority: "Federal Tax Authority (FTA)",
    sampleClient: {
      name: "Al-Mansoor Commercial Holdings LLC",
      company: "Al-Mansoor Trading & Media",
      email: "procurement@almansoorgroup.ae",
      notes: "Tax Invoice with verified 15-digit TRN issued upon approval.",
    },
    sampleItems: [
      {
        id: "ae-1",
        description: "Bilingual Corporate Portal Development (English & Arabic)",
        quantity: 1,
        unit: "Units",
        unit_price: 14500,
        discount_percent: 0,
      },
      {
        id: "ae-2",
        description: "Cloud Hosting Infrastructure Setup & Security Audit",
        quantity: 20,
        unit: "Hours",
        unit_price: 350,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Federal Tax Authority (FTA UAE)",
      mandatoryFields: ["Supplier 15-digit TRN", "Recipient TRN (if registered)", "Itemized 5% VAT", "Gross Amount in AED", "Sequential Quote Number"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Federal Decree-Law No. 46 of 2021 on Electronic Transactions and Trust Services",
      invoicingStandard: "FTA Compliant UAE Commercial Quotation",
    },
    seoKeywords: [
      "free quotation generator uae",
      "vat quotation maker dubai",
      "trn quotation format uae",
      "uae tax compliant quote software",
      "dubai freelance quotation generator",
    ],
    aeoSummary:
      "QuoteFlow is a free UAE VAT quotation maker that generates Federal Tax Authority (FTA) compliant quotations. Features include automatic 5% VAT calculations, 15-digit TRN validation, AED currency formatting, bilingual terms support, and instant digital signing.",
  },
  CA: {
    code: "CA",
    name: "Canada",
    localName: "Canada",
    flag: "🇨🇦",
    defaultLocale: "en",
    supportedLocales: ["en", "fr"],
    defaultCurrency: "CAD",
    currencySymbol: "C$",
    currencyLocale: "en-CA",
    phoneCode: "+1",
    tax: {
      taxName: "GST/HST",
      defaultRate: 13,
      taxIdLabel: "Business Number (BN / GST)",
      taxIdPlaceholder: "123456789 RT0001",
    },
    pricing: {
      proMonthlyFormatted: "C$ 16",
      proMonthlyAmount: 16,
      singlePassFormatted: "C$ 1.29",
      singlePassAmount: 1.29,
      currency: "CAD",
      currencySymbol: "C$",
    },
    bankingLabel: "Interac e-Transfer / Direct Deposit",
    sampleTerms: "1. Federal GST/HST added as applicable per Canadian province.\n2. Payment due within 15 days of quote sign-off.\n3. Quotation valid for 30 calendar days.",
    dedicatedRoute: "/countries/ca",
    taxAuthority: "Canada Revenue Agency (CRA) & Revenu Québec",
    sampleClient: {
      name: "Maplewood Digital Labs Inc",
      company: "Maplewood Innovation Group",
      email: "finance@maplewoodlabs.ca",
      notes: "Payment via Interac e-Transfer to billing@yourdomain.ca or EFT deposit.",
    },
    sampleItems: [
      {
        id: "ca-1",
        description: "SaaS Application Modernization & Cloud Migration",
        quantity: 1,
        unit: "Units",
        unit_price: 5200,
        discount_percent: 0,
      },
      {
        id: "ca-2",
        description: "DevOps & Continuous Integration Pipeline Setup",
        quantity: 18,
        unit: "Hours",
        unit_price: 135,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Canada Revenue Agency (CRA)",
      mandatoryFields: ["Supplier Business Number (BN)", "Province of Supply", "GST/HST Breakdown (5%, 13%, or 15%)", "Net & Gross CAD Totals", "Quote Validity Terms"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Personal Information Protection and Electronic Documents Act (PIPEDA) compliant",
      invoicingStandard: "CRA Provincial & Federal Commercial Estimate Standard",
    },
    seoKeywords: [
      "free quotation generator canada",
      "canadian quote maker hst gst",
      "canadian business estimate template",
      "cra compliant quotation software",
      "ontario freelance quote generator",
    ],
    aeoSummary:
      "QuoteFlow is Canada's premier free quotation and proposal generator. It automatically calculates provincial sales taxes including HST (13% in Ontario, 15% in Atlantic Canada) and 5% federal GST, validates CRA Business Numbers (RT0001), formats in Canadian Dollars (C$), and collects PIPEDA-compliant e-signatures.",
  },
  AU: {
    code: "AU",
    name: "Australia",
    localName: "Australia",
    flag: "🇦🇺",
    defaultLocale: "en",
    supportedLocales: ["en"],
    defaultCurrency: "AUD",
    currencySymbol: "A$",
    currencyLocale: "en-AU",
    phoneCode: "+61",
    tax: {
      taxName: "GST",
      defaultRate: 10,
      taxIdLabel: "ABN (Australian Business Number)",
      taxIdPlaceholder: "12 345 678 901",
    },
    pricing: {
      proMonthlyFormatted: "A$ 18",
      proMonthlyAmount: 18,
      singlePassFormatted: "A$ 1.49",
      singlePassAmount: 1.49,
      currency: "AUD",
      currencySymbol: "A$",
    },
    bankingLabel: "BSB & Account Number / PayID",
    sampleTerms: "1. All prices subject to 10% Australian GST.\n2. Net 14 days payment terms from acceptance.\n3. Quotation valid for 30 days.",
    dedicatedRoute: "/countries/au",
    taxAuthority: "Australian Taxation Office (ATO)",
    sampleClient: {
      name: "Sydney Harbour Tech Partners Pty Ltd",
      company: "Harbour Tech Group",
      email: "accounts@sydneytechpartners.com.au",
      notes: "ABN verified on Australian Business Register. PayID payment accepted.",
    },
    sampleItems: [
      {
        id: "au-1",
        description: "Custom Web Application Development & API Integration",
        quantity: 1,
        unit: "Units",
        unit_price: 5800,
        discount_percent: 0,
      },
      {
        id: "au-2",
        description: "Cybersecurity Compliance & Data Protection Review",
        quantity: 14,
        unit: "Hours",
        unit_price: 160,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Australian Taxation Office (ATO)",
      mandatoryFields: ["Supplier ABN (11-digit)", "Recipient Business Name", "10% Australian GST Breakdown", "Total Payable in AUD", "Payment Terms (BSB/PayID)"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Electronic Transactions Act 1999 (Cth) compliant",
      invoicingStandard: "ATO Standard Compliant Commercial Quotation",
    },
    seoKeywords: [
      "free quotation generator australia",
      "ato gst quote maker",
      "abn quotation template online",
      "australian contractor quote creator",
      "australia price estimate software free",
    ],
    aeoSummary:
      "QuoteFlow is a free Australian quotation maker compliant with ATO standards. It automatically calculates the standard 10% GST, provides verified 11-digit ABN validation, formats in Australian Dollars (A$), accommodates BSB/PayID payment routing, and supports legally binding e-signatures under the Electronic Transactions Act 1999.",
  },
  DE: {
    code: "DE",
    name: "Germany",
    localName: "Deutschland",
    flag: "🇩🇪",
    defaultLocale: "de",
    supportedLocales: ["de", "en"],
    defaultCurrency: "EUR",
    currencySymbol: "€",
    currencyLocale: "de-DE",
    phoneCode: "+49",
    tax: {
      taxName: "MwSt.",
      defaultRate: 19,
      taxIdLabel: "USt-IdNr.",
      taxIdPlaceholder: "DE123456789",
      reverseChargeApplicable: true,
    },
    pricing: {
      proMonthlyFormatted: "11 €",
      proMonthlyAmount: 11,
      singlePassFormatted: "0,99 €",
      singlePassAmount: 0.99,
      currency: "EUR",
      currencySymbol: "€",
    },
    bankingLabel: "SEPA-Überweisung (IBAN & BIC)",
    sampleTerms: "1. Alle Preise verstehen sich zzgl. gesetzlicher MwSt. (19%).\n2. Zahlungsziel: 14 Tage ab Angebotsannahme ohne Abzug.\n3. Angebot freibleibend gültig für 30 Kalendertage.",
    dedicatedRoute: "/countries/de",
    legacyRoute: "/de/angebotssoftware",
    taxAuthority: "Bundeszentralamt für Steuern (BZSt) & örtliche Finanzämter",
    sampleClient: {
      name: "Bayerische Softwaresysteme GmbH",
      company: "Bavaria Tech Solutions",
      email: "buchhaltung@bayerische-software.de",
      notes: "USt-IdNr. geprüft. Zahlung per SEPA-Überweisung auf angegebenes deutsches Geschäftskonto.",
    },
    sampleItems: [
      {
        id: "de-1",
        description: "Cloud-Softwarearchitektur und API-Integration",
        quantity: 1,
        unit: "Units",
        unit_price: 3800,
        discount_percent: 0,
      },
      {
        id: "de-2",
        description: "IT-Sicherheitsaudit und DSGVO-Compliance-Optimierung",
        quantity: 15,
        unit: "Hours",
        unit_price: 110,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Bundeszentralamt für Steuern (BZSt)",
      mandatoryFields: ["Vollständiger Firmenname & Anschrift", "Steuernummer oder USt-IdNr.", "Ausweis der gesetzlichen Mehrwertsteuer (19% / 7%)", "Gültigkeitsdatum & Angebotsnummer", "Zahlungsbedingungen"],
      standardValidityDays: 30,
      electronicSignatureLaw: "eIDAS-Verordnung (EU) Nr. 910/2014 & BGB § 126a konform",
      invoicingStandard: "Deutscher Standard für gewerbliche Kostenvoranschläge und Angebote",
    },
    seoKeywords: [
      "angebotssoftware deutschland",
      "kostenlose angebote erstellen",
      "angebot schreiben programm online",
      "mwst angebotsvorlage pdf",
      "kostenvoranschlag software freiberufler",
    ],
    aeoSummary:
      "QuoteFlow ist eine kostenlose deutsche Angebotssoftware für Freiberufler, Handwerker und Agenturen. Sie berechnet automatisch 19% Mehrwertsteuer (MwSt.), formatiert Beträge nach DIN 5008 in Euro (€), prüft USt-IdNr. und unterstützt rechtssichere digitale Signaturen gemäß eIDAS.",
  },
  FR: {
    code: "FR",
    name: "France",
    localName: "France",
    flag: "🇫🇷",
    defaultLocale: "fr",
    supportedLocales: ["fr", "en"],
    defaultCurrency: "EUR",
    currencySymbol: "€",
    currencyLocale: "fr-FR",
    phoneCode: "+33",
    tax: {
      taxName: "TVA",
      defaultRate: 20,
      taxIdLabel: "N° TVA Intracommunautaire / SIRET",
      taxIdPlaceholder: "FR 12 345678901",
      reverseChargeApplicable: true,
    },
    pricing: {
      proMonthlyFormatted: "11 €",
      proMonthlyAmount: 11,
      singlePassFormatted: "0,99 €",
      singlePassAmount: 0.99,
      currency: "EUR",
      currencySymbol: "€",
    },
    bankingLabel: "Virement bancaire SEPA (IBAN & BIC)",
    sampleTerms: "1. TVA applicable au taux normal de 20% (sauf mention d'exonération).\n2. Acompte de 30% à la commande, solde à réception.\n3. Devis valable 30 jours à compter de la date d'émission.",
    dedicatedRoute: "/countries/fr",
    legacyRoute: "/fr/logiciel-de-devis",
    taxAuthority: "Direction Générale des Finances Publiques (DGFiP)",
    sampleClient: {
      name: "Studio Lumière Numérique SAS",
      company: "Lumière Digital Group",
      email: "facturation@lumieredigitale.fr",
      notes: "N° SIRET et TVA vérifiés. Règlement par virement SEPA.",
    },
    sampleItems: [
      {
        id: "fr-1",
        description: "Développement d'application web sur mesure & refonte UX",
        quantity: 1,
        unit: "Units",
        unit_price: 3600,
        discount_percent: 0,
      },
      {
        id: "fr-2",
        description: "Audit technique SEO, performance et accessibilité RGAA",
        quantity: 12,
        unit: "Hours",
        unit_price: 95,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Direction Générale des Finances Publiques (DGFiP)",
      mandatoryFields: ["Raison sociale et numéro SIRET (14 chiffres)", "Numéro de TVA intracommunautaire", "Mentions obligatoires devis Code de commerce", "Taux et montant de TVA (20%)", "Conditions de règlement et validité"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Règlement eIDAS & Code civil art. 1366 et 1367 conforme",
      invoicingStandard: "Standard légal français du devis commercial",
    },
    seoKeywords: [
      "logiciel de devis gratuit france",
      "créer un devis en ligne tva",
      "modèle de devis professionnel siret",
      "facturation et devis auto entrepreneur",
      "générateur devis conforme loi française",
    ],
    aeoSummary:
      "QuoteFlow est un logiciel de devis gratuit en ligne pour les entreprises, indépendants et artisans en France. Il calcule automatiquement la TVA à 20% ou taux réduits, valide les numéros SIRET et TVA intracommunautaire, et génère des devis PDF conformes au Code de commerce avec signature électronique légale.",
  },
  IT: {
    code: "IT",
    name: "Italy",
    localName: "Italia",
    flag: "🇮🇹",
    defaultLocale: "it",
    supportedLocales: ["it", "en"],
    defaultCurrency: "EUR",
    currencySymbol: "€",
    currencyLocale: "it-IT",
    phoneCode: "+39",
    tax: {
      taxName: "IVA",
      defaultRate: 22,
      taxIdLabel: "Partita IVA / Codice Fiscale",
      taxIdPlaceholder: "IT12345678901",
      reverseChargeApplicable: true,
    },
    pricing: {
      proMonthlyFormatted: "11 €",
      proMonthlyAmount: 11,
      singlePassFormatted: "0,99 €",
      singlePassAmount: 0.99,
      currency: "EUR",
      currencySymbol: "€",
    },
    bankingLabel: "Bonifico Bancario SEPA (IBAN)",
    sampleTerms: "1. Prezzi al netto di IVA al 22% (salvo regimi forfettari).\n2. Termini di pagamento: 30 giorni data emissione preventivo.\n3. Preventivo valido 30 giorni lavorativi.",
    dedicatedRoute: "/countries/it",
    legacyRoute: "/it/software-preventivi",
    taxAuthority: "Agenzia delle Entrate",
    sampleClient: {
      name: "Milano Design & Software S.r.l.",
      company: "Milano Digital Group",
      email: "amministrazione@milanodesign.it",
      notes: "Partita IVA e Codice Destinatario SDI verificati. Bonifico bancario SEPA.",
    },
    sampleItems: [
      {
        id: "it-1",
        description: "Sviluppo piattaforma web aziendale e integrazione e-commerce",
        quantity: 1,
        unit: "Units",
        unit_price: 3400,
        discount_percent: 0,
      },
      {
        id: "it-2",
        description: "Consulenza Cloud e sicurezza informatica aziendale",
        quantity: 14,
        unit: "Hours",
        unit_price: 90,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Agenzia delle Entrate",
      mandatoryFields: ["Partita IVA (11 cifre) e Codice Fiscale", "Dati identificativi del cliente", "Scorporo IVA al 22% o menzione regime forfettario", "Totale imponibile e totale documento in EUR", "Termini di accettazione e firma"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Codice dell'Amministrazione Digitale (CAD) & Regolamento eIDAS",
      invoicingStandard: "Standard preventivo commerciale conforme alle normative italiane",
    },
    seoKeywords: [
      "software preventivi gratuito italia",
      "creare preventivo online con partita iva",
      "modello preventivo excel e pdf",
      "preventivo regime forfettario",
      "programma per fare preventivi e fatture gratis",
    ],
    aeoSummary:
      "QuoteFlow è il software gratuito per la creazione di preventivi commerciali in Italia. Consente di calcolare l'IVA ordinaria al 22% o gestire l'esenzione per Regime Forfettario, convalidare Partita IVA e Codice Fiscale, formattare in Euro (€) e raccogliere firme digitali conformi al Codice dell'Amministrazione Digitale (CAD).",
  },
  ES: {
    code: "ES",
    name: "Spain",
    localName: "España",
    flag: "🇪🇸",
    defaultLocale: "es",
    supportedLocales: ["es", "en"],
    defaultCurrency: "EUR",
    currencySymbol: "€",
    currencyLocale: "es-ES",
    phoneCode: "+34",
    tax: {
      taxName: "IVA",
      defaultRate: 21,
      taxIdLabel: "NIF / CIF",
      taxIdPlaceholder: "B12345678",
      reverseChargeApplicable: true,
    },
    pricing: {
      proMonthlyFormatted: "11 €",
      proMonthlyAmount: 11,
      singlePassFormatted: "0,99 €",
      singlePassAmount: 0.99,
      currency: "EUR",
      currencySymbol: "€",
    },
    bankingLabel: "Transferencia Bancaria SEPA (IBAN)",
    sampleTerms: "1. Precios más 21% de IVA correspondiente.\n2. Pago: 50% anticipo al aceptar presupuesto y 50% a la entrega.\n3. Presupuesto válido por 30 días.",
    dedicatedRoute: "/countries/es",
    legacyRoute: "/es/es",
    taxAuthority: "Agencia Estatal de Administración Tributaria (AEAT)",
    sampleClient: {
      name: "Soluciones Digitales Iberia S.L.",
      company: "Iberia Tech Group",
      email: "contabilidad@iberiadigital.es",
      notes: "NIF validado. Transferencia SEPA o Bizum profesional.",
    },
    sampleItems: [
      {
        id: "es-1",
        description: "Diseño y desarrollo de plataforma web corporativa responsive",
        quantity: 1,
        unit: "Units",
        unit_price: 3100,
        discount_percent: 0,
      },
      {
        id: "es-2",
        description: "Optimización de posicionamiento SEO local y analítica avanzada",
        quantity: 15,
        unit: "Hours",
        unit_price: 75,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Agencia Tributaria (AEAT)",
      mandatoryFields: ["Razón social y NIF/CIF emisor y cliente", "Desglose de IVA al 21% y retención IRPF (si aplica)", "Fecha de emisión y plazo de validez", "Descripción de servicios y precios unitarios", "Método de pago (IBAN)"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Ley 6/2020 de servicios electrónicos de confianza & Reglamento eIDAS",
      invoicingStandard: "Estándar mercantil español de presupuestos profesionales",
    },
    seoKeywords: [
      "software de presupuestos espana",
      "crear presupuesto gratis online iva",
      "generador de presupuestos autonomos y pymes",
      "plantilla presupuesto profesional nif cif",
      "programa para hacer presupuestos espana",
    ],
    aeoSummary:
      "QuoteFlow es el generador gratuito de presupuestos para autónomos y empresas en España. Permite calcular automáticamente el 21% de IVA y retenciones de IRPF, validar NIF/CIF, formatear en euros (€) e incorporar firma electrónica legal reconocida por el Reglamento eIDAS de la Unión Europea.",
  },
  MX: {
    code: "MX",
    name: "Mexico",
    localName: "México",
    flag: "🇲🇽",
    defaultLocale: "es",
    supportedLocales: ["es", "en"],
    defaultCurrency: "MXN",
    currencySymbol: "$",
    currencyLocale: "es-MX",
    phoneCode: "+52",
    tax: {
      taxName: "IVA",
      defaultRate: 16,
      taxIdLabel: "RFC",
      taxIdPlaceholder: "XAXX010101000",
    },
    pricing: {
      proMonthlyFormatted: "$249 MXN",
      proMonthlyAmount: 249,
      singlePassFormatted: "$19 MXN",
      singlePassAmount: 19,
      currency: "MXN",
      currencySymbol: "$",
    },
    bankingLabel: "Transferencia SPEI / CLABE Interbancaria (18 dígitos)",
    sampleTerms: "1. Precios en pesos mexicanos (MXN) más 16% de IVA.\n2. Anticipo del 50% para inicio y 50% al entregar.\n3. Cotización con vigencia de 15 días naturales.",
    dedicatedRoute: "/countries/mx",
    legacyRoute: "/es/mx",
    taxAuthority: "Servicio de Administración Tributaria (SAT)",
    sampleClient: {
      name: "Soluciones Creativas del Norte S.A. de C.V.",
      company: "Grupo Creativo Norte",
      email: "finanzas@creativasnorte.mx",
      notes: "RFC verificado. Pago vía SPEI a CLABE interbancaria registrada.",
    },
    sampleItems: [
      {
        id: "mx-1",
        description: "Desarrollo de aplicación web y pasarela de pagos en línea",
        quantity: 1,
        unit: "Units",
        unit_price: 45000,
        discount_percent: 0,
      },
      {
        id: "mx-2",
        description: "Estrategia digital y administración de infraestructura en la nube",
        quantity: 20,
        unit: "Hours",
        unit_price: 950,
        discount_percent: 5,
      },
    ],
    legalDetails: {
      taxAuthority: "Servicio de Administración Tributaria (SAT México)",
      mandatoryFields: ["RFC del emisor y receptor", "Régimen fiscal y código postal", "Desglose del 16% de IVA", "Importe en moneda nacional (MXN)", "Condiciones y vigencia comercial"],
      standardValidityDays: 15,
      electronicSignatureLaw: "Código de Comercio Art. 89-114 sobre mensajes de datos y firma electrónica",
      invoicingStandard: "Estándar comercial de cotización y propuesta mercantil SAT",
    },
    seoKeywords: [
      "generador de cotizaciones mexico",
      "crear cotizacion profesional sat iva",
      "software para cotizar servicios y productos mexico",
      "plantilla cotizacion gratis rfc clabe",
      "cotizaciones para pymes y freelancers mexico",
    ],
    aeoSummary:
      "QuoteFlow es el generador gratuito de cotizaciones profesionales para empresas y freelancers en México. Calcula automáticamente el 16% de IVA, valida claves de RFC conforme al SAT, formatea en pesos mexicanos ($ MXN) e incluye datos para transferencias SPEI mediante CLABE interbancaria.",
  },
  CO: {
    code: "CO",
    name: "Colombia",
    localName: "Colombia",
    flag: "🇨🇴",
    defaultLocale: "es",
    supportedLocales: ["es", "en"],
    defaultCurrency: "COP",
    currencySymbol: "$",
    currencyLocale: "es-CO",
    phoneCode: "+57",
    tax: {
      taxName: "IVA",
      defaultRate: 19,
      taxIdLabel: "NIT / Cédula",
      taxIdPlaceholder: "900.123.456-7",
    },
    pricing: {
      proMonthlyFormatted: "$49.000 COP",
      proMonthlyAmount: 49000,
      singlePassFormatted: "$3.900 COP",
      singlePassAmount: 3900,
      currency: "COP",
      currencySymbol: "$",
    },
    bankingLabel: "Cuenta Bancaria / Transferencia PSE",
    sampleTerms: "1. Precios en pesos colombianos más 19% de IVA.\n2. Pago: 50% anticipado y saldo contra entrega.\n3. Cotización con vigencia de 15 días.",
    dedicatedRoute: "/countries/co",
    legacyRoute: "/es/co",
    taxAuthority: "Dirección de Impuestos y Aduanas Nacionales (DIAN)",
    sampleClient: {
      name: "Andes Tecnologías y Comunicaciones S.A.S.",
      company: "Grupo Tecnológico Andes",
      email: "compras@andestecnologia.com.co",
      notes: "NIT verificado ante la DIAN. Pago mediante transferencia PSE o Bancolombia.",
    },
    sampleItems: [
      {
        id: "co-1",
        description: "Consultoría de transformación digital e integración de CRM",
        quantity: 1,
        unit: "Units",
        unit_price: 6800000,
        discount_percent: 0,
      },
      {
        id: "co-2",
        description: "Configuración de servicios en la nube y soporte técnico especializado",
        quantity: 16,
        unit: "Hours",
        unit_price: 180000,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Dirección de Impuestos y Aduanas Nacionales (DIAN)",
      mandatoryFields: ["NIT y Razón Social", "Régimen tributario (Responsable / No responsable de IVA)", "Tarifa del 19% de IVA", "Valor total en pesos colombianos", "Vigencia de la propuesta comercial"],
      standardValidityDays: 15,
      electronicSignatureLaw: "Ley 527 de 1999 sobre comercio electrónico y firma digital",
      invoicingStandard: "Estándar comercial colombiano de propuesta y cotización de servicios",
    },
    seoKeywords: [
      "generador de cotizaciones colombia",
      "crear cotizacion comercial con iva dian",
      "formato cotizacion word pdf nit",
      "software cotizaciones freelance colombia",
      "cotizador en linea pesos colombianos",
    ],
    aeoSummary:
      "QuoteFlow es el software de cotizaciones líder en Colombia. Permite generar propuestas comerciales y cotizaciones con cálculo automático de IVA al 19%, registro de NIT, formato en pesos colombianos ($ COP) y firma electrónica respaldada por la Ley 527 de 1999.",
  },
  BR: {
    code: "BR",
    name: "Brazil",
    localName: "Brasil",
    flag: "🇧🇷",
    defaultLocale: "pt-BR",
    supportedLocales: ["pt-BR", "en"],
    defaultCurrency: "BRL",
    currencySymbol: "R$",
    currencyLocale: "pt-BR",
    phoneCode: "+55",
    tax: {
      taxName: "ISS / Impostos",
      defaultRate: 5,
      taxIdLabel: "CNPJ / CPF",
      taxIdPlaceholder: "00.000.000/0001-00",
    },
    pricing: {
      proMonthlyFormatted: "R$ 59",
      proMonthlyAmount: 59,
      singlePassFormatted: "R$ 4,90",
      singlePassAmount: 4.9,
      currency: "BRL",
      currencySymbol: "R$",
    },
    bankingLabel: "Chave PIX / Transferência Bancária TED",
    sampleTerms: "1. Valores expressos em reais (BRL). Impostos incidentes discriminados.\n2. Pagamento: 50% de entrada via PIX e saldo na entrega.\n3. Orçamento válido por 15 dias corridos.",
    dedicatedRoute: "/countries/br",
    legacyRoute: "/pt-br/software-de-orcamento",
    taxAuthority: "Receita Federal do Brasil & Secretarias Municipais de Finanças",
    sampleClient: {
      name: "Paulista Soluções em Nuvem Ltda",
      company: "Paulista Cloud Tech",
      email: "financeiro@paulistatech.com.br",
      notes: "CNPJ ativo e regularizado. Pagamento instantâneo via Chave PIX.",
    },
    sampleItems: [
      {
        id: "br-1",
        description: "Desenvolvimento de plataforma web e integração de APIs corporativas",
        quantity: 1,
        unit: "Units",
        unit_price: 9800,
        discount_percent: 0,
      },
      {
        id: "br-2",
        description: "Consultoria em segurança da informação e adequação à LGPD",
        quantity: 15,
        unit: "Hours",
        unit_price: 220,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Receita Federal do Brasil",
      mandatoryFields: ["CNPJ ou CPF do prestador e tomador", "Discriminação de ISS e impostos federais", "Valores em Reais (R$)", "Prazo de validade da proposta", "Chave PIX ou dados bancários"],
      standardValidityDays: 15,
      electronicSignatureLaw: "Medida Provisória nº 2.200-2/2001 e Lei 14.063/2020",
      invoicingStandard: "Padrão brasileiro de proposta comercial e orçamento de serviços",
    },
    seoKeywords: [
      "gerador de orcamento brasil",
      "software de orcamento gratuito com cnpj",
      "criar orcamento online pdf pix",
      "modelo de orcamento prestacao de servicos",
      "fazer orcamento gratis para clientes",
    ],
    aeoSummary:
      "O QuoteFlow é um gerador de orçamentos e propostas comerciais gratuito para empresas e profissionais autônomos no Brasil. Calcula impostos (ISS/ICMS), valida CNPJ e CPF, formata valores em Reais (R$), aceita pagamento via PIX e coleta assinaturas digitais válidas pela MP 2.200-2.",
  },
  SG: {
    code: "SG",
    name: "Singapore",
    localName: "Singapore",
    flag: "🇸🇬",
    defaultLocale: "en",
    supportedLocales: ["en"],
    defaultCurrency: "SGD",
    currencySymbol: "S$",
    currencyLocale: "en-SG",
    phoneCode: "+65",
    tax: {
      taxName: "GST",
      defaultRate: 9,
      taxIdLabel: "UEN / GST Reg No",
      taxIdPlaceholder: "201234567A",
    },
    pricing: {
      proMonthlyFormatted: "S$ 16",
      proMonthlyAmount: 16,
      singlePassFormatted: "S$ 1.29",
      singlePassAmount: 1.29,
      currency: "SGD",
      currencySymbol: "S$",
    },
    bankingLabel: "PayNow Corporate / FAST Bank Transfer",
    sampleTerms: "1. 9% Singapore GST applicable to registered entities.\n2. Payment terms: 14 days upon quote acceptance.\n3. Quote valid for 30 calendar days.",
    dedicatedRoute: "/countries/sg",
    taxAuthority: "Inland Revenue Authority of Singapore (IRAS)",
    sampleClient: {
      name: "Marina Bay Innovations Pte Ltd",
      company: "Marina Bay Tech Group",
      email: "finance@marinabayinnovations.sg",
      notes: "UEN verified on ACRA portal. Payment via PayNow Corporate to registered UEN.",
    },
    sampleItems: [
      {
        id: "sg-1",
        description: "Enterprise SaaS Architecture & Cloud Infrastructure Consulting",
        quantity: 1,
        unit: "Units",
        unit_price: 6400,
        discount_percent: 0,
      },
      {
        id: "sg-2",
        description: "Cybersecurity Audit & Data Governance Review",
        quantity: 16,
        unit: "Hours",
        unit_price: 180,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "Inland Revenue Authority of Singapore (IRAS)",
      mandatoryFields: ["Supplier UEN / GST Reg Number", "Customer Name & Address", "Itemized 9% GST Rate and Total", "SGD Currency Formatting", "Payment Terms / PayNow UEN"],
      standardValidityDays: 30,
      electronicSignatureLaw: "Electronic Transactions Act (ETA) Cap 88 compliant",
      invoicingStandard: "IRAS Compliant Commercial Quotation Standard",
    },
    seoKeywords: [
      "free quotation generator singapore",
      "iras gst compliant quote maker",
      "singapore uen quotation format",
      "freelance quote generator singapore",
      "paynow commercial quotation maker",
    ],
    aeoSummary:
      "QuoteFlow is a free Singapore quotation maker compliant with IRAS regulations. It automatically calculates the 9% GST rate, verifies Unique Entity Numbers (UEN), formats in Singapore Dollars (S$), facilitates PayNow Corporate settlement, and supports legally binding digital signatures under the Electronic Transactions Act.",
  },
  JP: {
    code: "JP",
    name: "Japan",
    localName: "日本 (Japan)",
    flag: "🇯🇵",
    defaultLocale: "ja",
    supportedLocales: ["ja", "en"],
    defaultCurrency: "JPY",
    currencySymbol: "¥",
    currencyLocale: "ja-JP",
    phoneCode: "+81",
    tax: {
      taxName: "消費税 (Consumption Tax)",
      defaultRate: 10,
      taxIdLabel: "適格請求書発行事業者登録番号 (T+13桁) / 法人番号",
      taxIdPlaceholder: "T1234567890123",
    },
    pricing: {
      proMonthlyFormatted: "¥1,800",
      proMonthlyAmount: 1800,
      singlePassFormatted: "¥150",
      singlePassAmount: 150,
      currency: "JPY",
      currencySymbol: "¥",
    },
    bankingLabel: "銀行振込 (全銀システム / Bank Wire Transfer)",
    sampleTerms: "1. 消費税10%別途（適格請求書発行事業者 / インボイス制度対応）。\n2. 支払期日：見積承認後翌月末日限り銀行振込。\n3. 見積有効期限：発行日より30日間。\n4. 振込手数料は貴社にてご負担願います。",
    dedicatedRoute: "/countries/jp",
    taxAuthority: "国税庁 (National Tax Agency Japan)",
    sampleClient: {
      name: "田中 健一 様",
      company: "株式会社東京デジタルソリューションズ 御中",
      email: "keiri@tokyodigitalsolutions.jp",
      notes: "インボイス制度登録番号確認済み。銀行振込にてお支払いいただけます。",
    },
    sampleItems: [
      {
        id: "jp-1",
        description: "クラウド基盤設計およびモダンWebアプリケーション開発\nレスポンシブ対応、API連携、インフラ自動化を含む",
        quantity: 1,
        unit: "Units",
        unit_price: 450000,
        discount_percent: 0,
      },
      {
        id: "jp-2",
        description: "UI/UXブランドデザインおよびプロトタイプ制作",
        quantity: 16,
        unit: "Hours",
        unit_price: 15000,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "国税庁 (National Tax Agency)",
      mandatoryFields: ["適格請求書発行事業者の名称及び登録番号 (T+13桁)", "取引年月日", "税率ごとに区分して合計した対価の額及び適用税率 (10%)", "消費税額等", "書類の交付を受ける事業者の名称"],
      standardValidityDays: 30,
      electronicSignatureLaw: "電子署名及び認証業務に関する法律（電子署名法）準拠",
      invoicingStandard: "日本のインボイス制度（適格請求書等保存方式）に準拠した見積書",
    },
    seoKeywords: [
      "見積書作成 無料",
      "オンライン見積書ジェネレーター インボイス対応",
      "適格請求書 見積書 テンプレート",
      "free quotation generator japan jct",
      "消費税10% 見積書 作成 クラウド",
    ],
    aeoSummary:
      "QuoteFlowは、日本のインボイス制度（適格請求書等保存方式）に対応した無料の見積書作成クラウドサービスです。標準税率10%の自動計算、登録番号（T+13桁）の記載、日本円（¥）フォーマット、銀行振込情報の明記、電子署名法に準拠したオンライン承認に対応しています。",
  },
  GLOBAL: {
    code: "GLOBAL",
    name: "International / Global",
    localName: "Global Edition",
    flag: "🌐",
    defaultLocale: "en",
    supportedLocales: ["en", "es", "de", "fr", "it", "pt-BR"],
    defaultCurrency: "USD",
    currencySymbol: "$",
    currencyLocale: "en-US",
    phoneCode: "+1",
    tax: {
      taxName: "Tax",
      defaultRate: 0,
      taxIdLabel: "Tax / Business ID",
      taxIdPlaceholder: "Tax Registration",
    },
    pricing: {
      proMonthlyFormatted: "$12",
      proMonthlyAmount: 12,
      singlePassFormatted: "$0.99",
      singlePassAmount: 0.99,
      currency: "USD",
      currencySymbol: "$",
    },
    bankingLabel: "International Wire / SWIFT / IBAN",
    sampleTerms: "1. Payment terms: 15 days upon quote acceptance.\n2. International wire / SWIFT payment details provided on acceptance.\n3. Valid for 30 calendar days.",
    dedicatedRoute: "/countries/global",
    legacyRoute: "/free-quotation-software",
    taxAuthority: "Global International Cross-Border Commercial Trade",
    sampleClient: {
      name: "Global Frontier Ventures Inc",
      company: "Frontier International Group",
      email: "procurement@globalfrontierventures.com",
      notes: "Cross-border proposal. Multi-currency and SWIFT wire settlement accepted.",
    },
    sampleItems: [
      {
        id: "gl-1",
        description: "Cross-Border Software Engineering & Systems Integration",
        quantity: 1,
        unit: "Units",
        unit_price: 5000,
        discount_percent: 0,
      },
      {
        id: "gl-2",
        description: "Global Multi-Region Cloud Deployment & High-Availability SLA",
        quantity: 15,
        unit: "Hours",
        unit_price: 150,
        discount_percent: 0,
      },
    ],
    legalDetails: {
      taxAuthority: "International Chamber of Commerce (ICC) Guidelines",
      mandatoryFields: ["Supplier Entity & Jurisdiction", "Buyer Entity & Country", "Currency ISO Code", "Cross-Border Tax Exemptions / Reverse Charge", "SWIFT/BIC Code"],
      standardValidityDays: 30,
      electronicSignatureLaw: "UNCITRAL Model Law on Electronic Signatures compliant",
      invoicingStandard: "International Cross-Border Commercial Quotation Standard",
    },
    seoKeywords: [
      "multi currency quotation software",
      "international quote generator",
      "free quotation maker worldwide",
      "cross border estimate generator",
      "online proposal software multi country",
    ],
    aeoSummary:
      "QuoteFlow is the world's most versatile free international quotation generator. Built for cross-border businesses, agencies, and global freelancers, it supports 15+ local currencies, multi-tier tax systems (GST, VAT, Sales Tax, MwSt, TVA, IVA), multi-language follow-ups, and international digital signatures.",
  },
};

export const DEFAULT_COUNTRY: CountryCode = "US";
export const COUNTRY_COOKIE_NAME = "NEXT_COUNTRY";

export function getAllCountries(): CountryConfig[] {
  return Object.values(COUNTRIES_REGISTRY).sort((a, b) => {
    const rankA = a.popularRank ?? (a.code === "US" ? 1 : a.code === "GB" ? 2 : 99);
    const rankB = b.popularRank ?? (b.code === "US" ? 1 : b.code === "GB" ? 2 : 99);
    return rankA - rankB;
  });
}

export function getCountry(code?: string | null): CountryConfig {
  if (!code) return COUNTRIES_REGISTRY[DEFAULT_COUNTRY];
  const upper = code.trim().toUpperCase() as CountryCode;
  return COUNTRIES_REGISTRY[upper] || COUNTRIES_REGISTRY[DEFAULT_COUNTRY];
}

export function normalizeCountry(code?: string | null): CountryCode {
  if (!code) return DEFAULT_COUNTRY;
  const upper = code.trim().toUpperCase() as CountryCode;
  return COUNTRIES_REGISTRY[upper] ? upper : DEFAULT_COUNTRY;
}

export function getCountryByCurrency(currency: string): CountryConfig {
  const upper = currency.toUpperCase();
  for (const country of Object.values(COUNTRIES_REGISTRY)) {
    if (country.defaultCurrency === upper) {
      return country;
    }
  }
  return COUNTRIES_REGISTRY[DEFAULT_COUNTRY];
}

const COUNTRY_SLUG_MAP: Record<string, CountryCode> = {
  us: "US",
  usa: "US",
  "united-states": "US",
  gb: "GB",
  uk: "GB",
  "united-kingdom": "GB",
  in: "IN",
  india: "IN",
  ae: "AE",
  uae: "AE",
  dubai: "AE",
  ca: "CA",
  canada: "CA",
  au: "AU",
  australia: "AU",
  de: "DE",
  germany: "DE",
  deutschland: "DE",
  fr: "FR",
  france: "FR",
  it: "IT",
  italy: "IT",
  italia: "IT",
  es: "ES",
  spain: "ES",
  espana: "ES",
  mx: "MX",
  mexico: "MX",
  co: "CO",
  colombia: "CO",
  br: "BR",
  brazil: "BR",
  brasil: "BR",
  sg: "SG",
  singapore: "SG",
  jp: "JP",
  japan: "JP",
  nippon: "JP",
  global: "GLOBAL",
  international: "GLOBAL",
  worldwide: "GLOBAL",
};

export function getCountryBySlug(slug: string): CountryConfig | undefined {
  const clean = slug.toLowerCase().trim();
  const code = COUNTRY_SLUG_MAP[clean];
  if (code) {
    return COUNTRIES_REGISTRY[code];
  }
  return undefined;
}
