import type { MakerItem } from "@/components/quotes/quote-maker";

export interface QuotationTemplate {
  slug: string;
  title: string;
  industry: string;
  headline: string;
  subheadline: string;
  metaDescription: string;
  keywords: string[];
  badge: string;
  whenToUse: string[];
  fieldsExplained: Array<{ name: string; description: string }>;
  commonMistakes: string[];
  faqs: Array<{ question: string; answer: string }>;
  initialData: {
    customerName: string;
    customerEmail: string;
    customerCompany: string;
    currency: string;
    taxRate: number;
    gstType: "cgst_sgst" | "igst";
    items: MakerItem[];
    notes: string;
    terms: string;
  };
}

export const TEMPLATES: Record<string, QuotationTemplate> = {
  "free-quotation-template": {
    slug: "free-quotation-template",
    title: "Free Quotation Template",
    industry: "General Business & Services",
    headline: "Free Professional Quotation Template for Any Business",
    subheadline: "A clean, universal quotation format with itemized goods/services, tax breakdown, and clear payment terms.",
    metaDescription: "Download or customize a free quotation template online. Includes line items, automated calculations, tax options, and instant preview.",
    keywords: ["free quotation template", "standard quotation format", "business quotation template", "simple quote template"],
    badge: "Universal",
    whenToUse: [
      "Submitting formal cost estimates to new or existing clients",
      "Itemizing standard services, products, or consulting hours",
      "Providing clients with an agreed scope of work before signing contracts",
    ],
    fieldsExplained: [
      { name: "Quote Number & Date", description: "Unique tracking reference and issuance date for clear invoice reconciliation." },
      { name: "Sender & Recipient Info", description: "Legal entity names, contact persons, tax registration (GSTIN/VAT), and addresses." },
      { name: "Line Items & Quantity", description: "Detailed descriptions of deliverables with unit quantities and rates." },
      { name: "Tax Breakdown", description: "Explicit tax calculation (GST, VAT, or Sales Tax) ensuring compliance." },
      { name: "Payment Terms & Validity", description: "Deposit requirements, payment due windows, and validity expiry date." },
    ],
    commonMistakes: [
      "Vague deliverable descriptions that allow client scope creep",
      "Omitting the quotation validity period (prices change over time)",
      "Failing to specify whether taxes are included or added on top",
    ],
    faqs: [
      { question: "Is this quotation template free to use?", answer: "Yes. You can edit, customize, calculate, and preview this quotation template online for free with QuoteFlow." },
      { question: "Can I change the currency and tax rate?", answer: "Yes. You can toggle between INR, USD, EUR, GBP, AED and customize tax rates to fit your country." },
      { question: "Can I export this template to PDF?", answer: "Yes, you can preview the generated quote instantly and export watermark-free PDFs via QuoteFlow Pro." },
    ],
    initialData: {
      customerName: "Acme Corporation",
      customerEmail: "procurement@acme.com",
      customerCompany: "Acme Global Solutions",
      currency: "USD",
      taxRate: 10,
      gstType: "cgst_sgst",
      items: [
        {
          id: "gen-1",
          description: "Professional Service Delivery — Phase 1 Discovery & Strategy",
          quantity: 1,
          unit: "Units",
          unit_price: 2500,
          discount_percent: 0,
        },
        {
          id: "gen-2",
          description: "Technical Implementation & System Integration",
          quantity: 30,
          unit: "Hours",
          unit_price: 120,
          discount_percent: 5,
        },
        {
          id: "gen-3",
          description: "Post-Launch Quality Assurance & Staff Training Handover",
          quantity: 1,
          unit: "Units",
          unit_price: 1200,
          discount_percent: 0,
        },
      ],
      notes: "Quotation is prepared based on initial discovery brief. Revisions subject to agreed scope changes.",
      terms: "1. 50% deposit required prior to kick-off.\n2. Balance due within 14 calendar days of deliverable completion.\n3. Quotation valid for 30 calendar days.",
    },
  },

  "free-business-quotation-template": {
    slug: "free-business-quotation-template",
    title: "Free Business Quotation Template",
    industry: "B2B & Corporate Sales",
    headline: "Professional Business Quotation Template for Commercial Deals",
    subheadline: "Designed for B2B contracts, vendor procurement, corporate service packages, and volume supply agreements.",
    metaDescription: "Free B2B business quotation template. Detail corporate deliverables, payment milestones, volume discounts, and compliance terms.",
    keywords: ["free business quotation template", "b2b quote format", "corporate quotation template", "commercial estimate template"],
    badge: "B2B & Enterprise",
    whenToUse: [
      "Submitting RFP/RFQ proposals to corporate procurement departments",
      "Structuring multi-phase enterprise software or service engagements",
      "Providing itemized volume sales quotes with discount structures",
    ],
    fieldsExplained: [
      { name: "Corporate Header", description: "Company registration, tax ID numbers, and enterprise billing address." },
      { name: "Deliverable Milestones", description: "Structured phases with distinct completion criteria." },
      { name: "Volume & Tier Pricing", description: "Unit rates reflecting volume tiering and commercial discounts." },
      { name: "Governing Law & Terms", description: "Standard corporate liability limitations and dispute terms." },
    ],
    commonMistakes: [
      "Failing to detail milestone sign-off criteria",
      "Not accounting for client delay clauses in delivery schedules",
      "Omitting corporate payment milestones (e.g. 40/30/30)",
    ],
    faqs: [
      { question: "Can I add corporate tax IDs to this quote?", answer: "Yes, you can include your GSTIN, VAT ID, EIN, or company registration numbers." },
      { question: "Is this format legally acceptable for vendor onboarding?", answer: "Yes, once digitally accepted or counter-signed, this quote forms a binding commercial agreement." },
    ],
    initialData: {
      customerName: "Apex Enterprise Holdings",
      customerEmail: "procurement@apexholdings.com",
      customerCompany: "Apex Holdings LLC",
      currency: "USD",
      taxRate: 8,
      gstType: "cgst_sgst",
      items: [
        {
          id: "biz-1",
          description: "Enterprise Digital Transformation Consulting (Quarter 1 Engagement)",
          quantity: 1,
          unit: "Units",
          unit_price: 14500,
          discount_percent: 0,
        },
        {
          id: "biz-2",
          description: "Custom Data Migration & Cloud Infrastructure Hardening",
          quantity: 60,
          unit: "Hours",
          unit_price: 175,
          discount_percent: 5,
        },
        {
          id: "biz-3",
          description: "Dedicated Enterprise Support & SLA Coverage (Monthly Retainer)",
          quantity: 3,
          unit: "Units",
          unit_price: 2500,
          discount_percent: 10,
        },
      ],
      notes: "Strict confidentiality and NDA terms apply to all shared architectural documentation.",
      terms: "1. 30% mobilization advance, 40% on mid-term review, 30% upon final sign-off.\n2. Invoices payable Net 30 from delivery date.\n3. Quote valid for 45 calendar days.",
    },
  },

  "free-service-quotation-template": {
    slug: "free-service-quotation-template",
    title: "Free Service Quotation Template",
    industry: "Professional & Agency Services",
    headline: "Professional Service Quotation Template for Agencies & Providers",
    subheadline: "Accurately quote hourly, daily, or project-based professional services with transparent scope boundaries.",
    metaDescription: "Free service quotation template for service businesses and agencies. Calculate billable hours, rates, materials, and terms.",
    keywords: ["free service quotation template", "service quotation format", "agency quote template", "hourly service quote"],
    badge: "Services & Agencies",
    whenToUse: [
      "Quoting digital marketing, SEO, legal, accounting, or design services",
      "Bidding on client service retainers or fixed-scope packages",
      "Itemizing billable hours vs fixed deliverables",
    ],
    fieldsExplained: [
      { name: "Scope of Services", description: "Detailed summary of all tasks included and expressly excluded." },
      { name: "Rate Model", description: "Fixed fee, hourly rate, or blended blended rate per specialist." },
      { name: "Revision Rounds", description: "Explicit limits on complimentary client revision cycles." },
    ],
    commonMistakes: [
      "Allowing endless revisions without an hourly surcharge clause",
      "Not clarifying who owns work-in-progress materials if canceled",
    ],
    faqs: [
      { question: "How do I specify hourly vs fixed rates?", answer: "You can select 'Hours', 'Days', or 'Units' per line item in the Quote Maker." },
      { question: "Can I include an upfront deposit?", answer: "Yes, outline the deposit percentage in the payment terms box." },
    ],
    initialData: {
      customerName: "Summit Growth Partners",
      customerEmail: "partners@summitgrowth.co",
      customerCompany: "Summit Growth",
      currency: "USD",
      taxRate: 5,
      gstType: "cgst_sgst",
      items: [
        {
          id: "srv-1",
          description: "Full Brand Positioning Audit & Competitive Analysis",
          quantity: 1,
          unit: "Units",
          unit_price: 3800,
          discount_percent: 0,
        },
        {
          id: "srv-2",
          description: "Content Marketing & Editorial Strategy Campaign",
          quantity: 40,
          unit: "Hours",
          unit_price: 110,
          discount_percent: 0,
        },
        {
          id: "srv-3",
          description: "Performance Advertising Campaign Setup & Conversion Tracking",
          quantity: 1,
          unit: "Units",
          unit_price: 1850,
          discount_percent: 0,
        },
      ],
      notes: "Ad spend budgets are billed directly to client accounts and excluded from service fees.",
      terms: "1. 50% upfront retainer required to initiate campaign setup.\n2. Includes up to 2 rounds of revision per milestone.\n3. Quote valid for 20 business days.",
    },
  },

  "free-freelance-quotation-template": {
    slug: "free-freelance-quotation-template",
    title: "Free Freelance Quotation Template",
    industry: "Freelancers & Solo Contractors",
    headline: "Clean Freelance Quotation Template for Independent Pros",
    subheadline: "Win more clients with clear deliverable milestones, hourly rates, intellectual property terms, and quick sign-off.",
    metaDescription: "Free freelance quotation template for solo contractors and creators. Specify project milestones, payment schedules, and rights.",
    keywords: ["free freelance quotation template", "freelance quote maker", "contractor quotation template", "freelance invoice format"],
    badge: "Freelance",
    whenToUse: [
      "Freelancers sending price estimates for copy, design, code, or consulting",
      "Solo professionals wanting clean, polished proposals without expensive CRMs",
    ],
    fieldsExplained: [
      { name: "Freelancer Contact", description: "Your personal brand or sole proprietorship business details." },
      { name: "Deliverables & Timeline", description: "Concrete deliverables with estimated turnaround dates." },
      { name: "IP Transfer Clause", description: "Copyright transfers to client upon final invoice clearance." },
    ],
    commonMistakes: [
      "Working without a signed quotation or upfront deposit",
      "Vague deadlines that let clients drag feedback out for months",
    ],
    faqs: [
      { question: "Is this suitable for international freelance clients?", answer: "Yes, QuoteFlow supports USD, EUR, GBP, AUD, CAD, AED, and INR." },
    ],
    initialData: {
      customerName: "NextWave Media",
      customerEmail: "producer@nextwave.tv",
      customerCompany: "NextWave Productions",
      currency: "USD",
      taxRate: 0,
      gstType: "cgst_sgst",
      items: [
        {
          id: "fre-1",
          description: "Custom UI/UX Mobile App Screen Design (Figma)",
          quantity: 15,
          unit: "Units",
          unit_price: 250,
          discount_percent: 0,
        },
        {
          id: "fre-2",
          description: "Interactive Component Prototyping & Design System",
          quantity: 20,
          unit: "Hours",
          unit_price: 85,
          discount_percent: 0,
        },
      ],
      notes: "Final Figma source files and asset exports delivered upon invoice completion.",
      terms: "1. 50% deposit prior to project commencement.\n2. Final balance due on delivery.\n3. Valid for 15 days.",
    },
  },

  "free-consulting-quotation-template": {
    slug: "free-consulting-quotation-template",
    title: "Free Consulting Quotation Template",
    industry: "Management & Strategic Advisory",
    headline: "Consulting & Advisory Services Quotation Template",
    subheadline: "Formal proposals for management consulting, strategy audits, financial advisory, and retained services.",
    metaDescription: "Free consulting quotation template. Itemize advisory days, strategic audits, deliverables, and payment milestones.",
    keywords: ["free consulting quotation template", "advisory proposal template", "management consultant quote", "professional services quotation"],
    badge: "Consulting",
    whenToUse: [
      "Strategic consulting, operational reviews, and management audits",
      "Retained executive advisory or fractional leadership engagements",
    ],
    fieldsExplained: [
      { name: "Advisory Days & Rates", description: "Per-day or per-session senior consultant billing." },
      { name: "Deliverables Roadmap", description: "Audit reports, executive presentations, and KPI tracking." },
      { name: "Expense Policies", description: "Travel, meals, and accommodations reimbursed at actual cost." },
    ],
    commonMistakes: [
      "Failing to cap out-of-scope advisory questions",
      "Not including an NDA reference in proposal notes",
    ],
    faqs: [
      { question: "Can I bill by day or session?", answer: "Yes, set the unit to 'Days' or 'Units' per consulting item." },
    ],
    initialData: {
      customerName: "Aura Healthcare Systems",
      customerEmail: "board@aurasystems.org",
      customerCompany: "Aura Health",
      currency: "USD",
      taxRate: 8,
      gstType: "cgst_sgst",
      items: [
        {
          id: "con-1",
          description: "Comprehensive Operational & Digital Systems Audit\nStakeholder interviews, workflow mapping, and bottleneck analysis report.",
          quantity: 1,
          unit: "Units",
          unit_price: 7500,
          discount_percent: 0,
        },
        {
          id: "con-2",
          description: "Executive Strategic Advisory & Board Alignment Sessions",
          quantity: 5,
          unit: "Days",
          unit_price: 1600,
          discount_percent: 0,
        },
        {
          id: "con-3",
          description: "Implementation Roadmap & KPI Governance Matrix",
          quantity: 1,
          unit: "Units",
          unit_price: 3200,
          discount_percent: 0,
        },
      ],
      notes: "All client data and findings are protected under existing Non-Disclosure Agreement (NDA).",
      terms: "1. 50% retainer due on engagement start, 50% upon executive report presentation.\n2. Travel & on-site expenses billed at actuals.\n3. Proposal valid for 20 business days.",
    },
  },

  "free-web-design-quotation-template": {
    slug: "free-web-design-quotation-template",
    title: "Free Web Design Quotation Template",
    industry: "Web & Software Development",
    headline: "Professional Quotation Template for Web Designers & Agencies",
    subheadline: "Close contracts faster with itemized frontend, backend, responsive design, and deployment milestones.",
    metaDescription: "Free web development quotation generator and template. Create itemized quotes with hours, milestone billing, GST/VAT, and live preview.",
    keywords: ["free web design quotation template", "web developer quote format", "website proposal template", "developer estimate sample"],
    badge: "Web & Tech",
    whenToUse: [
      "Quoting website redesigns, eCommerce stores, and SaaS frontends",
      "Itemizing design mockups, responsive builds, and CMS integration",
    ],
    fieldsExplained: [
      { name: "Frontend & Backend Scope", description: "Technologies used (React, Next.js, WordPress, Shopify)." },
      { name: "Milestone Billing", description: "Kickoff, design sign-off, staging build, and deployment." },
      { name: "Warranty Period", description: "Included bug-fix warranty window post-launch." },
    ],
    commonMistakes: [
      "Omitting client responsibilities (copywriting and image assets)",
      "Not charging for hosting or 3rd party plugin license costs",
    ],
    faqs: [
      { question: "Can I include hosting and domain fees?", answer: "Yes, add them as separate line items with custom units." },
    ],
    initialData: {
      customerName: "Venture Digital Inc",
      customerEmail: "contact@venturedigital.io",
      customerCompany: "Venture Digital",
      currency: "INR",
      taxRate: 18,
      gstType: "cgst_sgst",
      items: [
        {
          id: "dev-1",
          description: "Full-Stack Web Application Architecture\nNext.js React frontend with scalable PostgreSQL database integration.",
          quantity: 1,
          unit: "Units",
          unit_price: 65000,
          discount_percent: 0,
          hsn_code: "998314",
        },
        {
          id: "dev-2",
          description: "RESTful API & Payment Gateway Integration (Stripe & Razorpay)",
          quantity: 25,
          unit: "Hours",
          unit_price: 1500,
          discount_percent: 5,
          sac_code: "998313",
        },
        {
          id: "dev-3",
          description: "Continuous Integration & Cloud Deployment Setup (Vercel / AWS)",
          quantity: 1,
          unit: "Units",
          unit_price: 15000,
          discount_percent: 0,
          sac_code: "998315",
        },
      ],
      notes: "Codebase will be transferred with complete repository rights upon final invoice clearance.",
      terms: "1. 40% initial deposit required prior to project kick-off.\n2. 30-day bug warranty included following production launch.\n3. Turnaround time: 4 weeks.",
    },
  },

  "free-construction-quotation-template": {
    slug: "free-construction-quotation-template",
    title: "Free Construction Quotation Template",
    industry: "Construction & Civil Works",
    headline: "Contractor & Civil Construction Quotation Template",
    subheadline: "Accurately estimate civil engineering, materials, labor, and equipment with clear unit rates.",
    metaDescription: "Free construction quotation template and estimator. Calculate materials, labor per day/sqft, GST, and terms with live preview.",
    keywords: ["free construction quotation template", "contractor quote format", "civil work estimate template", "building quotation pdf"],
    badge: "Construction",
    whenToUse: [
      "Civil contractors, remodeling specialists, and trade builders",
      "Itemizing raw materials (cement, steel) vs daily skilled labor",
    ],
    fieldsExplained: [
      { name: "Site Details & Work Scope", description: "Location address and phase descriptions." },
      { name: "Materials vs Labor", description: "Distinct line items for raw supply and manpower." },
      { name: "Running Bills & Weather Terms", description: "Periodic invoicing schedules and force majeure clauses." },
    ],
    commonMistakes: [
      "Not specifying material price fluctuation clauses",
      "Failing to obtain advance mobilization deposits",
    ],
    faqs: [
      { question: "Can I use Sqft or Kg as units?", answer: "Yes, QuoteFlow supports custom units like Kg, Sqft, Days, and Pcs." },
    ],
    initialData: {
      customerName: "Grandview Estates Ltd",
      customerEmail: "procurement@grandview.com",
      customerCompany: "Grandview Developments",
      currency: "INR",
      taxRate: 18,
      gstType: "igst",
      items: [
        {
          id: "con-1",
          description: "Site Excavation & Earthwork (Leveling and Foundation Prep)",
          quantity: 450,
          unit: "Units",
          unit_price: 250,
          discount_percent: 0,
          hsn_code: "995411",
        },
        {
          id: "con-2",
          description: "Reinforced Cement Concrete (RCC) Structural Framework",
          quantity: 3500,
          unit: "Kg",
          unit_price: 75,
          discount_percent: 0,
          hsn_code: "995412",
        },
        {
          id: "con-3",
          description: "Skilled Masonry & Structural Labor",
          quantity: 45,
          unit: "Days",
          unit_price: 1800,
          discount_percent: 2,
          sac_code: "995429",
        },
      ],
      notes: "All materials conform to ISI standard specifications. On-site inspection scheduled prior to each phase.",
      terms: "1. Mobilization advance: 20% on agreement signing.\n2. Running bills submitted every 15 days.\n3. Weather delays extend delivery by mutual agreement.",
    },
  },

  "free-photography-quotation-template": {
    slug: "free-photography-quotation-template",
    title: "Free Photography Quotation Template",
    industry: "Photography & Video Production",
    headline: "Commercial & Event Photography Quotation Template",
    subheadline: "Quote photo shoots, editing hours, equipment hire, and licensing rights with crystal clarity.",
    metaDescription: "Free photography quotation template. Itemize shooting days, post-production editing, usage licensing rights, and travel.",
    keywords: ["free photography quotation template", "photo shoot quote", "videography estimate template", "photographer pricing proposal"],
    badge: "Creative & Media",
    whenToUse: [
      "Commercial shoots, weddings, brand campaigns, and editorial assignments",
      "Itemizing shooting hours, second shooter fees, and image licensing rights",
    ],
    fieldsExplained: [
      { name: "Shoot Date & Location", description: "Call times, venue, and weather backup plans." },
      { name: "Deliverables & Retouching", description: "Number of high-res color graded images included." },
      { name: "Commercial Licensing", description: "Digital, print, or billboard usage terms and duration." },
    ],
    commonMistakes: [
      "Failing to charge for commercial image licensing rights",
      "Not requiring a non-refundable deposit for date reservation",
    ],
    faqs: [
      { question: "How do I specify commercial image rights?", answer: "Detail the usage scope (web, print, duration) in the quotation notes." },
    ],
    initialData: {
      customerName: "Lumina Lifestyle Brands",
      customerEmail: "shoot@luminalifestyle.com",
      customerCompany: "Lumina Lifestyle",
      currency: "USD",
      taxRate: 8,
      gstType: "cgst_sgst",
      items: [
        {
          id: "pho-1",
          description: "Full-Day Commercial Product & Lifestyle Shoot (8 Hours On-Location)",
          quantity: 1,
          unit: "Days",
          unit_price: 2200,
          discount_percent: 0,
        },
        {
          id: "pho-2",
          description: "High-End Image Retouching & Color Grading (Master Deliverables)",
          quantity: 40,
          unit: "Pcs",
          unit_price: 45,
          discount_percent: 5,
        },
        {
          id: "pho-3",
          description: "Unlimited Digital Commercial Advertising License (2-Year Term)",
          quantity: 1,
          unit: "Units",
          unit_price: 1500,
          discount_percent: 0,
        },
      ],
      notes: "RAW unedited files remain the sole property of the photographer and are not delivered.",
      terms: "1. 50% non-refundable booking retainer required to hold shoot dates.\n2. Final deliverables transferred upon receipt of remaining balance.\n3. Quote valid for 14 days.",
    },
  },

  "free-cleaning-quotation-template": {
    slug: "free-cleaning-quotation-template",
    title: "Free Cleaning Quotation Template",
    industry: "Facility Management & Janitorial",
    headline: "Commercial & Residential Cleaning Quotation Template",
    subheadline: "Itemize recurring janitorial services, deep-clean specials, square footage rates, and eco-friendly supplies.",
    metaDescription: "Free cleaning quotation template. Estimate residential or commercial janitorial services per square foot or hour.",
    keywords: ["free cleaning quotation template", "janitorial estimate format", "commercial cleaning quote", "maid service quotation"],
    badge: "Facility Services",
    whenToUse: [
      "Commercial office janitorial contracts, residential deep cleans, and move-out cleaning",
      "Calculating rates based on square footage or frequency (weekly, bi-weekly)",
    ],
    fieldsExplained: [
      { name: "Premises Specs", description: "Square footage, number of rooms, and frequency." },
      { name: "Checklist of Services", description: "Dusting, vacuuming, window washing, trash removal, sanitation." },
      { name: "Equipment & Supplies", description: "Whether provider or client supplies paper goods and chemicals." },
    ],
    commonMistakes: [
      "Failing to inspect the property before committing to a flat fee",
      "Not clarifying who provides specialized equipment or waste dumpsters",
    ],
    faqs: [
      { question: "Can I bill per square foot?", answer: "Yes, enter the total square feet as quantity and rate per sqft." },
    ],
    initialData: {
      customerName: "Beacon Tower Office Suites",
      customerEmail: "facilities@beacontower.com",
      customerCompany: "Beacon Real Estate",
      currency: "USD",
      taxRate: 7,
      gstType: "cgst_sgst",
      items: [
        {
          id: "cln-1",
          description: "Commercial Office Janitorial Service (3x Weekly - Month 1)",
          quantity: 1,
          unit: "Units",
          unit_price: 1800,
          discount_percent: 0,
        },
        {
          id: "cln-2",
          description: "High-Traffic Commercial Carpet Extraction & Stain Removal (2,500 Sqft)",
          quantity: 1,
          unit: "Units",
          unit_price: 875,
          discount_percent: 0,
        },
        {
          id: "cln-3",
          description: "Restroom Deep Sanitization & Eco-Supply Restock (4 Sessions)",
          quantity: 4,
          unit: "Units",
          unit_price: 125,
          discount_percent: 0,
        },
      ],
      notes: "All chemicals used are Green Seal certified and safe for office environments.",
      terms: "1. Billed monthly in advance on the 1st of each month.\n2. Cancellation requires 30-day written notice.\n3. Quotation valid for 30 calendar days.",
    },
  },
};
