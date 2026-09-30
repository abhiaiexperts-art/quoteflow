"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Plus, 
  Trash2, 
  Sparkles, 
  Loader2, 
  Printer, 
  Send, 
  Check, 
  ShieldCheck, 
  Lock, 
  Wand2, 
  Globe, 
  FileText,
  CreditCard,
  X,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Save,
  Eye,
  Edit3
} from "lucide-react";
import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";
import { getTranslation, getStudioTranslations, SUPPORTED_LOCALES, LOCALES_CONFIG, type SupportedLocale } from "@/lib/i18n";
import { useLocale } from "@/lib/i18n/context";
import { useCountry, getCountryByCurrency, COUNTRIES_REGISTRY, type CountryCode } from "@/lib/geo";
import { createClient } from "@/lib/supabase/client";
import { authFromModal } from "@/actions/auth";
import { saveAndDeliverHomepageQuote, type SaveHomepageQuoteResult } from "@/actions/quotes";
import type { QuoteItemUnit, Customer, Organization } from "@/types";
import { ThemeToggle } from "@/components/theme-toggle";
import { toast } from "@/components/ui/toast";

export interface MakerItem {
  id: string;
  description: string;
  quantity: number;
  unit: QuoteItemUnit;
  unit_price: number;
  discount_percent: number;
  hsn_code?: string;
  sac_code?: string;
}

export interface QuoteMakerProps {
  initialData?: {
    id?: string;
    customerName?: string;
    customerEmail?: string;
    customerCompany?: string;
    vendorName?: string;
    currency?: string;
    gstType?: "cgst_sgst" | "igst";
    items?: MakerItem[];
    notes?: string;
    terms?: string;
    taxRate?: number;
    discountAmount?: number;
    issueDate?: string;
    expiryDate?: string;
  };
  initialLocale?: SupportedLocale;
  initialUser?: {
    email?: string;
    name?: string;
  } | null;
  customers?: Customer[];
  organization?: Organization | null;
  isDashboard?: boolean;
  onSuccess?: (quoteData: any) => void;
}

interface AuthPaymentGateModalProps {
  actionType: "download" | "send" | "save";
  onClose: () => void;
  onProceed: () => void;
  currentUser: { email?: string; name?: string } | null;
  setCurrentUser: (user: { email: string; name?: string } | null) => void;
  quoteSummary: {
    customerName: string;
    totalAmount: number;
    currency: string;
  };
  locale?: SupportedLocale;
}

// Authentication & Payment Gate Modal
// Enforces that visitors must sign up (or sign in) and complete payment to download PDF or send.
function AuthPaymentGateModal({
  actionType,
  onClose,
  onProceed,
  currentUser,
  setCurrentUser,
  quoteSummary,
  locale = "en",
}: AuthPaymentGateModalProps) {
  const studio = getStudioTranslations(locale);
  // If user already logged in, jump directly to payment step; otherwise signup
  const [step, setStep] = useState<"signup" | "signin" | "payment">(
    currentUser ? "payment" : "signup"
  );

  // Auth inputs
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Plan & Payment state
  const [selectedPlan, setSelectedPlan] = useState<"pro" | "single">("pro");
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const countryPricing = getCountryByCurrency(quoteSummary.currency).pricing;
  const planFormatted = selectedPlan === "pro" ? countryPricing.proMonthlyFormatted : countryPricing.singlePassFormatted;

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);

    if (!email || !email.includes("@")) {
      setAuthError("Please enter a valid email address");
      return;
    }
    if (!password || password.length < 6) {
      setAuthError("Password must be at least 6 characters");
      return;
    }
    if (step === "signup" && !fullName.trim()) {
      setAuthError("Please enter your name or business name");
      return;
    }

    setAuthLoading(true);
    try {
      const res = await authFromModal({
        email: email.trim().toLowerCase(),
        password,
        fullName: fullName.trim(),
        mode: step === "signup" ? "signup" : "signin",
      });

      if (!res.success) {
        setAuthError(res.error || "Authentication failed");
        if (res.error?.toLowerCase().includes("already exists")) {
          setStep("signin");
        }
        return;
      }

      if (res.data) {
        setCurrentUser(res.data);
        if (typeof window !== "undefined") {
          localStorage.setItem("quoteflow_user", JSON.stringify(res.data));
        }
      }
      setStep("payment");
    } catch (err: any) {
      setAuthError(err?.message || "Failed to authenticate");
    } finally {
      setAuthLoading(false);
    }
  }

  function handleProcessPayment() {
    setPaymentLoading(true);
    setTimeout(() => {
      setPaymentLoading(false);
      setPaymentDone(true);
      setTimeout(() => {
        onProceed();
      }, 700);
    }, 1200);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#1c1a18] rounded-2xl p-4 sm:p-7 shadow-2xl border border-[var(--color-hairline)] dark:border-[#33302c] relative space-y-5 sm:space-y-6 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Stepper Progress Bar */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step === "payment"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-[var(--color-primary)] text-white"
              }`}
            >
              {step === "payment" ? "✓" : "1"}
            </span>
            <span
              className={`font-semibold ${
                step === "payment" ? "text-emerald-700" : "text-[var(--color-ink)]"
              }`}
            >
              {currentUser ? "Account Ready" : "1. Create Account"}
            </span>
          </div>

          <div className="w-6 h-[1px] bg-gray-300" />

          <div className="flex items-center gap-1.5">
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                step === "payment"
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              2
            </span>
            <span
              className={`font-semibold ${
                step === "payment" ? "text-[var(--color-ink)]" : "text-gray-400"
              }`}
            >
              2. Activate & Pay
            </span>
          </div>

          <div className="w-6 h-[1px] bg-gray-300" />

          <div className="flex items-center gap-1.5">
            <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center text-[10px] font-bold">
              3
            </span>
            <span className="text-gray-400 font-medium">
              {actionType === "download" ? studio.downloadPdf : studio.sendToClient}
            </span>
          </div>
        </div>

        {/* STEP 1: SIGN UP / SIGN IN */}
        {step !== "payment" ? (
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                {studio.authRequiredTo} {actionType === "download" ? studio.downloadPdf : studio.sendToClient}
              </span>
              <h3 className="text-lg font-bold text-[var(--color-ink)] mt-0.5">
                {step === "signup"
                  ? studio.authCreateAccountTitle
                  : studio.authSignInTitle}
              </h3>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                {studio.authSavedQuoteNotice}
              </p>
            </div>

            {/* Toggle Tabs */}
            <div className="flex rounded-lg bg-[var(--color-surface-soft)] p-1 border border-[var(--color-hairline)] text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setStep("signup");
                  setAuthError(null);
                }}
                className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer ${
                  step === "signup"
                    ? "bg-white dark:bg-[#22201d] text-[var(--color-ink)] shadow-xs font-semibold"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                {studio.authNewUserTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep("signin");
                  setAuthError(null);
                }}
                className={`flex-1 py-1.5 rounded-md transition-all cursor-pointer ${
                  step === "signin"
                    ? "bg-white dark:bg-[#22201d] text-[var(--color-ink)] shadow-xs font-semibold"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                {studio.authExistingUserTab}
              </button>
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {step === "signup" && (
                <div>
                  <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                    {studio.authFullNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={studio.authFullNamePlaceholder}
                    className="w-full h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                  {studio.authEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={studio.authEmailPlaceholder}
                  className="w-full h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--color-ink)] mb-1">
                  {studio.authPasswordLabel}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={studio.authPasswordPlaceholder}
                  className="w-full h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full h-10 mt-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {studio.authProcessing}
                  </>
                ) : (
                  <>
                    {step === "signup"
                      ? `${studio.authCreateAccountTitle} →`
                      : `${studio.authSignInTitle} →`}
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* STEP 2: ACTIVATE PLAN & PAY */
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  {studio.authSelectPlan}
                </span>
                {currentUser?.email && (
                  <span className="text-[11px] text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded font-mono">
                    {currentUser.email}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-[var(--color-ink)] mt-0.5">
                {actionType === "download" ? studio.downloadPdf : studio.sendToClient}
              </h3>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                {studio.authSavedQuoteNotice}
              </p>
            </div>

            {/* Plan Options */}
            <div className="space-y-2.5">
              <label
                onClick={() => setSelectedPlan("pro")}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedPlan === "pro"
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 ring-1 ring-[var(--color-primary)]/30"
                    : "border-[var(--color-hairline)] dark:border-[#33302c] bg-white dark:bg-[#22201d] hover:bg-gray-50 dark:hover:bg-[#282623]"
                }`}
              >
                <input
                  type="radio"
                  name="planSelect"
                  checked={selectedPlan === "pro"}
                  onChange={() => setSelectedPlan("pro")}
                  className="mt-1 accent-[var(--color-primary)]"
                />
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--color-ink)] flex items-center gap-1.5">
                      {studio.authProPlanTitle}
                      <span className="px-1.5 py-0.2 rounded bg-[var(--color-primary)]/15 text-[var(--color-primary)] text-[10px] font-bold uppercase">
                        {studio.authProPlanBadge}
                      </span>
                    </span>
                    <span className="font-bold text-sm text-[var(--color-ink)]">
                      {countryPricing.proMonthlyFormatted} <span className="text-[10px] text-[var(--color-muted)] font-normal">/mo</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--color-muted)] mt-1">
                    {studio.authProPlanDesc}
                  </p>
                </div>
              </label>

              <label
                onClick={() => setSelectedPlan("single")}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                  selectedPlan === "single"
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)]/10 ring-1 ring-[var(--color-primary)]/30"
                    : "border-[var(--color-hairline)] dark:border-[#33302c] bg-white dark:bg-[#22201d] hover:bg-gray-50 dark:hover:bg-[#282623]"
                }`}
              >
                <input
                  type="radio"
                  name="planSelect"
                  checked={selectedPlan === "single"}
                  onChange={() => setSelectedPlan("single")}
                  className="mt-1 accent-[var(--color-primary)]"
                />
                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--color-ink)]">
                      {studio.authSinglePassTitle}
                    </span>
                    <span className="font-bold text-sm text-[var(--color-ink)]">
                      {countryPricing.singlePassFormatted} <span className="text-[10px] text-gray-500 font-normal">one-time</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    {studio.authSinglePassDesc}
                  </p>
                </div>
              </label>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 px-4 rounded-lg border border-[var(--color-hairline)] text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
              >
                {studio.cancel}
              </button>
              <button
                type="button"
                onClick={handleProcessPayment}
                disabled={paymentLoading || paymentDone}
                className="flex-1 h-10 px-4 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer"
              >
                {paymentLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {studio.authProcessing}
                  </>
                ) : paymentDone ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    {studio.sentSuccess}
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    {studio.authPayAndProceed} ({planFormatted})
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function getDefaultSampleItems(countryCode: CountryCode, currency: string, lang: SupportedLocale = "en"): MakerItem[] {
  const isIndia = countryCode === "IN" || currency === "INR";
  if (isIndia) {
    return [
      {
        id: "item-1",
        description: "High-Performance Modern Web Application Development\nIncludes responsive architecture, SEO optimization, and API integration.",
        quantity: 1,
        unit: "Units",
        unit_price: 35000,
        discount_percent: 0,
        hsn_code: "998314",
      },
      {
        id: "item-2",
        description: "UI/UX Brand Design & Interactive Prototyping",
        quantity: 20,
        unit: "Hours",
        unit_price: 1200,
        discount_percent: 5,
        sac_code: "998311",
      },
    ];
  }

  let desc1 = "High-Performance Modern Web Application Development\nIncludes responsive architecture, SEO optimization, and API integration.";
  let desc2 = "UI/UX Brand Design & Interactive Prototyping";

  if (lang === "ja") {
    desc1 = "モダンWebアプリケーション受託開発・クラウド基盤構築\nレスポンシブ設計、SEO内部最適化、高速API連携、セキュリティ実装を含みます。";
    desc2 = "UI/UXデザイン設計およびプロトタイプ制作（Figma）";
  } else if (lang === "es") {
    desc1 = "Desarrollo de Aplicación Web Moderna de Alto Rendimiento\nIncluye arquitectura responsive, optimización SEO e integración de APIs.";
    desc2 = "Diseño de Marca UI/UX y Prototipado Interactivo";
  } else if (lang === "pt-BR") {
    desc1 = "Desenvolvimento de Aplicação Web Moderna de Alta Performance\nInclui arquitetura responsiva, otimização de SEO e integração de APIs.";
    desc2 = "Design de Marca UI/UX e Prototipagem Interativa";
  } else if (lang === "de") {
    desc1 = "Entwicklung moderner Hochleistungs-Webanwendungen\nInklusive responsiver Architektur, SEO-Optimierung und API-Integration.";
    desc2 = "UI/UX-Markendesign und interaktives Prototyping";
  } else if (lang === "fr") {
    desc1 = "Développement d'Application Web Moderne Haute Performance\nComprend l'architecture responsive, l'optimisation SEO et l'intégration d'API.";
    desc2 = "Design de Marque UI/UX & Prototypage Interactif";
  } else if (lang === "it") {
    desc1 = "Sviluppo di Applicazioni Web Moderne ad Alte Prestazioni\nInclude architettura reattiva, ottimizzazione SEO e integrazione API.";
    desc2 = "Design del Marchio UI/UX e Prototipazione Interattiva";
  }

  let price1 = 3200;
  let price2 = 120;

  if (currency === "USD") {
    price1 = 3500;
    price2 = 120;
  } else if (currency === "CAD") {
    price1 = 4500;
    price2 = 150;
  } else if (currency === "AUD") {
    price1 = 4800;
    price2 = 160;
  } else if (currency === "GBP") {
    price1 = 2800;
    price2 = 95;
  } else if (currency === "EUR") {
    price1 = 3200;
    price2 = 110;
  } else if (currency === "BRL") {
    price1 = 15000;
    price2 = 450;
  } else if (currency === "MXN") {
    price1 = 55000;
    price2 = 1800;
  } else if (currency === "COP") {
    price1 = 12000000;
    price2 = 380000;
  } else if (currency === "AED") {
    price1 = 12000;
    price2 = 400;
  } else if (currency === "SGD") {
    price1 = 4500;
    price2 = 150;
  } else if (currency === "JPY") {
    price1 = 480000;
    price2 = 15000;
  }

  return [
    {
      id: "item-1",
      description: desc1,
      quantity: 1,
      unit: "Units",
      unit_price: price1,
      discount_percent: 0,
    },
    {
      id: "item-2",
      description: desc2,
      quantity: 20,
      unit: "Hours",
      unit_price: price2,
      discount_percent: 5,
    },
  ];
}

export function QuoteMaker({ 
  initialData, 
  initialLocale,
  initialUser, 
  customers,
  organization,
  isDashboard = false,
  onSuccess 
}: QuoteMakerProps) {
  // Locale & Country Context
  const { locale: activeGlobalLocale, setLocale: setGlobalLocale } = useLocale();
  const { country: globalCountry, setCountry: setGlobalCountry, availableCountries } = useCountry();
  const [locale, setLocale] = useState<SupportedLocale>(
    initialLocale || activeGlobalLocale || globalCountry?.defaultLocale || "en"
  );
  const t = getTranslation(locale);
  const studio = getStudioTranslations(locale);

  // Track if user has manually edited line items
  const userEditedItemsRef = useRef(false);

  // Responsive mobile/tablet view tab ('edit' vs 'preview')
  const [mobileStudioTab, setMobileStudioTab] = useState<"edit" | "preview">("edit");

  // Form states
  const isJapan = globalCountry?.code === "JP" || locale === "ja" || activeGlobalLocale === "ja";
  const [customerName, setCustomerName] = useState(
    initialData?.customerName ||
      (isDashboard
        ? ""
        : isJapan
        ? globalCountry?.sampleClient?.name || "田中 健一 様"
        : "Acme Global Corp")
  );
  const [customerEmail, setCustomerEmail] = useState(
    initialData?.customerEmail ||
      (isDashboard
        ? ""
        : isJapan
        ? globalCountry?.sampleClient?.email || "keiri@tokyodigitalsolutions.jp"
        : "client@acme.corp")
  );
  const [customerCompany, setCustomerCompany] = useState(
    initialData?.customerCompany ||
      (isDashboard
        ? ""
        : isJapan
        ? globalCountry?.sampleClient?.company || "株式会社東京デジタルソリューションズ 御中"
        : "Acme Enterprises")
  );
  const [vendorName, setVendorName] = useState(
    initialData?.vendorName ||
      organization?.name ||
      (isJapan ? "株式会社クラウドソリューションズ" : studio.defaultVendorName)
  );
  const [quoteNumber, setQuoteNumber] = useState(
    initialData?.id ? `QF-${initialData.id.slice(0, 8).toUpperCase()}` : "QF-TRIAL-01"
  );
  const [issueDate, setIssueDate] = useState(
    initialData?.issueDate || new Date().toISOString().split("T")[0]
  );
  
  const defaultExpiry = new Date();
  defaultExpiry.setDate(defaultExpiry.getDate() + 15);
  const [expiryDate, setExpiryDate] = useState(
    initialData?.expiryDate || defaultExpiry.toISOString().split("T")[0]
  );

  const initialCurrency = initialData?.currency || organization?.currency || globalCountry?.defaultCurrency || "USD";
  const [currency, setCurrency] = useState(initialCurrency);
  const [gstType, setGstType] = useState<"cgst_sgst" | "igst">(
    initialData?.gstType || "cgst_sgst"
  );
  const [taxRate, setTaxRate] = useState<number>(
    initialData?.taxRate ?? (initialData?.currency ? 18 : globalCountry?.tax.defaultRate ?? 8.25)
  );
  const [discountAmount, setDiscountAmount] = useState<number>(initialData?.discountAmount ?? 0);

  const [notes, setNotes] = useState(
    initialData?.notes || studio.defaultNote
  );
  const [terms, setTerms] = useState(
    initialData?.terms || globalCountry?.sampleTerms ||
      "1. Payment is due within 15 days from quote acceptance.\n2. Quotation is valid for 15 days from issue date.\n3. Work will commence upon receipt of initial deposit."
  );

  const [items, setItems] = useState<MakerItem[]>(
    initialData?.items?.length
      ? initialData.items
      : getDefaultSampleItems(globalCountry.code, initialCurrency, activeGlobalLocale || globalCountry?.defaultLocale || "en")
  );

  // User authentication state
  const [currentUser, setCurrentUser] = useState<{ email?: string; name?: string } | null>(
    initialUser || null
  );

  // Pay-gate state: in dashboard mode, user already has full access
  const [hasPaid, setHasPaid] = useState<boolean>(isDashboard);
  const [paymentPending, setPaymentPending] = useState<boolean>(false);
  const [targetAction, setTargetAction] = useState<"download" | "send" | "save">("download");
  const [sendSuccess, setSendSuccess] = useState<boolean>(false);

  // Sync locale if global locale changes from Country Selection Button on top of homepage
  useEffect(() => {
    if (activeGlobalLocale && activeGlobalLocale !== locale) {
      setLocale(activeGlobalLocale);
      const newStudio = getStudioTranslations(activeGlobalLocale);
      if (!initialData?.items?.length && !userEditedItemsRef.current) {
        setItems(getDefaultSampleItems(globalCountry.code, currency, activeGlobalLocale));
      }
      if (!initialData?.notes) {
        setNotes(newStudio.defaultNote);
      }
    }
  }, [activeGlobalLocale, locale, globalCountry.code, currency, initialData]);

  // Sync currency, terms, notes and tax settings whenever globalCountry changes
  const prevCountryRef = useRef(globalCountry.code);
  useEffect(() => {
    if (prevCountryRef.current !== globalCountry.code) {
      prevCountryRef.current = globalCountry.code;
      setCurrency(globalCountry.defaultCurrency);
      setTaxRate(globalCountry.tax.defaultRate);
      if (globalCountry.code === "IN") {
        setGstType("cgst_sgst");
      }
      const targetLocale = globalCountry.defaultLocale;
      if (targetLocale && targetLocale !== locale) {
        setLocale(targetLocale);
        setGlobalLocale(targetLocale);
      }
      if (!initialData?.items?.length && !userEditedItemsRef.current) {
        setItems(getDefaultSampleItems(globalCountry.code, globalCountry.defaultCurrency, targetLocale || locale));
      }
      if (!initialData?.terms) {
        setTerms(globalCountry.sampleTerms);
      }
      if (!initialData?.notes) {
        const newStudio = getStudioTranslations(targetLocale || locale);
        setNotes(globalCountry.sampleClient?.notes || newStudio.defaultNote);
      }
      if (!initialData?.customerName && !isDashboard && globalCountry.sampleClient) {
        setCustomerName(globalCountry.sampleClient.name);
        setCustomerEmail(globalCountry.sampleClient.email);
        setCustomerCompany(globalCountry.sampleClient.company);
      }
      if (!initialData?.vendorName && !organization?.name) {
        setVendorName(globalCountry.code === "JP" ? "株式会社クラウドソリューションズ" : studio.defaultVendorName);
      }
    }
  }, [globalCountry, initialData, locale, setGlobalLocale, isDashboard, organization?.name, studio.defaultVendorName]);

  function handleCurrencyChange(newCurrency: string) {
    setCurrency(newCurrency);
    const matchedCountry = getCountryByCurrency(newCurrency);
    if (matchedCountry && matchedCountry.code !== globalCountry.code) {
      setGlobalCountry(matchedCountry.code);
      setTaxRate(matchedCountry.tax.defaultRate);
      if (matchedCountry.code === "IN") {
        setGstType("cgst_sgst");
      }
      if (matchedCountry.defaultLocale) {
        setLocale(matchedCountry.defaultLocale);
        setGlobalLocale(matchedCountry.defaultLocale);
      }
      if (!initialData?.items?.length && !userEditedItemsRef.current) {
        setItems(getDefaultSampleItems(matchedCountry.code, newCurrency, matchedCountry.defaultLocale || locale));
      }
      if (!initialData?.terms) {
        setTerms(matchedCountry.sampleTerms);
      }
      if (!initialData?.customerName && !isDashboard && matchedCountry.sampleClient) {
        setCustomerName(matchedCountry.sampleClient.name);
        setCustomerEmail(matchedCountry.sampleClient.email);
        setCustomerCompany(matchedCountry.sampleClient.company);
      }
    }
  }

  function handleApplyCountryPreset(cCode: CountryCode) {
    const c = COUNTRIES_REGISTRY[cCode];
    if (!c) return;
    setCurrency(c.defaultCurrency);
    setTaxRate(c.tax.defaultRate);
    if (c.code === "IN") {
      setGstType("cgst_sgst");
    }
    setGlobalCountry(cCode);
    if (c.defaultLocale) {
      setLocale(c.defaultLocale);
      setGlobalLocale(c.defaultLocale);
    }
    if (!initialData?.items?.length && !userEditedItemsRef.current) {
      setItems(getDefaultSampleItems(c.code, c.defaultCurrency, c.defaultLocale || locale));
    }
    if (!initialData?.terms) {
      setTerms(c.sampleTerms);
    }
    if (!initialData?.customerName && !isDashboard && c.sampleClient) {
      setCustomerName(c.sampleClient.name);
      setCustomerEmail(c.sampleClient.email);
      setCustomerCompany(c.sampleClient.company);
    }
    if (!initialData?.vendorName && !organization?.name) {
      setVendorName(c.code === "JP" ? "株式会社クラウドソリューションズ" : studio.defaultVendorName);
    }
    toast.success(`${c.flag} ${c.name} (${c.defaultCurrency}, ${c.tax.taxName} ${c.tax.defaultRate}%)`);
  }

  function handleLocaleChange(newLoc: SupportedLocale) {
    setLocale(newLoc);
    setGlobalLocale(newLoc);
    if (!initialData?.items?.length && !userEditedItemsRef.current) {
      setItems(getDefaultSampleItems(globalCountry.code, currency, newLoc));
    }
  }

  // Quote persistence & delivery state
  const [deliveryResult, setDeliveryResult] = useState<SaveHomepageQuoteResult | null>(null);
  const [saveLoading, setSaveLoading] = useState<boolean>(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // AI states
  const [aiGeneratingIndex, setAiGeneratingIndex] = useState<number | null>(null);
  const [showAiPromptModal, setShowAiPromptModal] = useState<boolean>(false);
  const [aiRawInput, setAiRawInput] = useState<string>("");
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiNotesLoading, setAiNotesLoading] = useState<boolean>(false);

  // Load payment & user state from localStorage and Supabase session
  useEffect(() => {
    if (isDashboard) {
      setHasPaid(true);
      return;
    }
    if (typeof window !== "undefined") {
      const savedPaid = localStorage.getItem("quoteflow_trial_paid");
      if (savedPaid === "true") {
        setHasPaid(true);
      }

      if (!initialUser) {
        const savedUser = localStorage.getItem("quoteflow_user");
        if (savedUser) {
          try {
            setCurrentUser(JSON.parse(savedUser));
          } catch {}
        }

        try {
          const supabase = createClient();
          supabase.auth.getUser().then(({ data }) => {
            if (data?.user) {
              const u = {
                email: data.user.email,
                name: data.user.user_metadata?.full_name || data.user.email?.split("@")[0],
              };
              setCurrentUser(u);
              localStorage.setItem("quoteflow_user", JSON.stringify(u));
            }
          }).catch(() => {});
        } catch {}
      }
    }
  }, [initialUser, isDashboard]);

  async function handleUnlock() {
    setHasPaid(true);
    setPaymentPending(false);
    if (typeof window !== "undefined") {
      localStorage.setItem("quoteflow_trial_paid", "true");
    }

    setSaveLoading(true);
    setSaveError(null);

    try {
      const res = await saveAndDeliverHomepageQuote({
        quoteId: initialData?.id,
        customerName,
        customerEmail,
        customerCompany,
        currency,
        gstType,
        taxRate: Number(taxRate) || 0,
        discountAmount: Number(discountAmount) || 0,
        notes,
        terms,
        issueDate,
        expiryDate,
        items,
        language: locale,
        action: targetAction,
      });

      if (!res.success || !res.data) {
        setSaveError(res.error || "Failed to record quotation in your account");
        return;
      }

      setDeliveryResult(res.data);

      if (targetAction === "download") {
        setTimeout(() => {
          window.print();
        }, 500);
      }

      if (onSuccess) {
        onSuccess(res.data);
      }
    } catch (err: any) {
      console.error("Quote save error:", err);
      setSaveError(err?.message || "Failed to save quotation");
    } finally {
      setSaveLoading(false);
    }
  }

  // Calculations
  const subtotal = items.reduce((sum, item) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unit_price) || 0;
    const disc = Number(item.discount_percent) || 0;
    return sum + qty * price * (1 - disc / 100);
  }, 0);

  const discountedSubtotal = Math.max(0, subtotal - (Number(discountAmount) || 0));
  const taxAmount = (discountedSubtotal * (Number(taxRate) || 0)) / 100;
  const grandTotal = discountedSubtotal + taxAmount;

  // Item handlers
  function handleItemChange(index: number, field: keyof MakerItem, value: any) {
    userEditedItemsRef.current = true;
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  }

  function addItem() {
    userEditedItemsRef.current = true;
    setItems([
      ...items,
      {
        id: `item-${Date.now()}`,
        description: "",
        quantity: 1,
        unit: "Units",
        unit_price: 0,
        discount_percent: 0,
      },
    ]);
  }

  function removeItem(index: number) {
    if (items.length <= 1) return;
    userEditedItemsRef.current = true;
    setItems(items.filter((_, i) => i !== index));
  }

  // AI: Polish line item
  async function handleAiPolishItem(index: number) {
    const desc = items[index]?.description;
    if (!desc || desc.trim().length < 3) {
      toast.warning("Please write a short title or summary first (e.g. 'Cloud deployment & CI/CD pipeline')");
      return;
    }

    setAiGeneratingIndex(index);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate_description",
          input: desc,
          context: `Target currency is ${currency}`,
          locale,
        }),
      });
      const data = await res.json();
      if (data.success && typeof data.data === "string") {
        handleItemChange(index, "description", data.data);
        toast.success("Line item refined by AI");
      }
    } catch {
      toast.error("Failed to reach AI service.");
    } finally {
      setAiGeneratingIndex(null);
    }
  }

  // AI: Generate whole quote from natural text
  async function handleAiStructure() {
    if (!aiRawInput.trim()) return;

    setAiLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "structure_requirements",
          input: aiRawInput,
          locale,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        const newItems: MakerItem[] = data.data.map((item: any, idx: number) => ({
          id: `ai-${Date.now()}-${idx}`,
          description: item.description || "Service item",
          quantity: Number(item.quantity) || 1,
          unit: "Units" as QuoteItemUnit,
          unit_price: Number(item.unit_price) || 0,
          discount_percent: 0,
        }));
        setItems(newItems);
        setShowAiPromptModal(false);
        setAiRawInput("");
        toast.success(`Generated ${newItems.length} quote items with AI`);
      } else {
        toast.error("Could not structure text into line items. Try adding clearer points.");
      }
    } catch {
      toast.error("AI request failed");
    } finally {
      setAiLoading(false);
    }
  }

  // AI Refine Notes & Terms
  async function handleAiImproveNotes(type: "notes" | "terms") {
    const text = type === "notes" ? notes : terms;
    if (!text || text.trim().length === 0) return;

    setAiNotesLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "improve_text",
          input: text,
          tone: "formal",
          locale,
        }),
      });

      const json = await res.json();
      if (json.success && typeof json.data === "string") {
        if (type === "notes") setNotes(json.data);
        else setTerms(json.data);
        toast.success(type === "notes" ? "Notes polished with AI" : "Terms polished with AI");
      } else {
        toast.error(json.error || "Failed to refine text with AI");
      }
    } catch {
      toast.error("Network error calling AI service");
    } finally {
      setAiNotesLoading(false);
    }
  }

  // Save Draft (Dashboard & Quick Save)
  async function handleSaveDraftQuote() {
    setSaveLoading(true);
    setSaveError(null);
    try {
      const res = await saveAndDeliverHomepageQuote({
        quoteId: initialData?.id,
        customerName: customerName.trim() || "Valued Customer",
        customerEmail: customerEmail.trim(),
        customerCompany: customerCompany.trim(),
        currency,
        gstType,
        taxRate: Number(taxRate) || 0,
        discountAmount: Number(discountAmount) || 0,
        notes,
        terms,
        issueDate,
        expiryDate,
        items,
        language: locale,
        action: "save",
      });
      if (res.success && res.data) {
        setDeliveryResult(res.data);
        toast.success("Quotation saved successfully!");
        if (onSuccess) {
          onSuccess(res.data);
        }
      } else {
        toast.error(res.error || "Failed to save quotation");
      }
    } catch (e: any) {
      toast.error("Error: " + (e?.message || "Failed to save"));
    } finally {
      setSaveLoading(false);
    }
  }

  // Actions: Require sign up and payment before downloading or sending
  async function handleDownloadPdf() {
    if (!hasPaid && !isDashboard) {
      setTargetAction("download");
      setPaymentPending(true);
      return;
    }
    setSaveLoading(true);
    try {
      const res = await saveAndDeliverHomepageQuote({
        quoteId: initialData?.id,
        customerName: customerName.trim() || "Valued Customer",
        customerEmail: customerEmail.trim(),
        customerCompany: customerCompany.trim(),
        currency,
        gstType,
        taxRate: Number(taxRate) || 0,
        discountAmount: Number(discountAmount) || 0,
        notes,
        terms,
        issueDate,
        expiryDate,
        items,
        language: locale,
        action: "download",
      });
      if (res.success && res.data) {
        setDeliveryResult(res.data);
        if (onSuccess) {
          onSuccess(res.data);
        }
      }
    } catch {}
    setSaveLoading(false);
    window.print();
  }

  async function handleSendQuote() {
    if (!hasPaid && !isDashboard) {
      setTargetAction("send");
      setPaymentPending(true);
      return;
    }
    if (!customerEmail || !customerEmail.includes("@")) {
      toast.warning("Please enter a valid Client Email to dispatch the quote.");
      return;
    }
    setSaveLoading(true);
    try {
      const res = await saveAndDeliverHomepageQuote({
        quoteId: initialData?.id,
        customerName: customerName.trim() || "Valued Customer",
        customerEmail: customerEmail.trim(),
        customerCompany: customerCompany.trim(),
        currency,
        gstType,
        taxRate: Number(taxRate) || 0,
        discountAmount: Number(discountAmount) || 0,
        notes,
        terms,
        issueDate,
        expiryDate,
        items,
        language: locale,
        action: "send",
      });
      if (res.success && res.data) {
        setDeliveryResult(res.data);
        setSendSuccess(true);
        toast.success("Quotation dispatched via email!");
        if (onSuccess) {
          onSuccess(res.data);
        }
      } else {
        toast.error(res.error || "Failed to deliver quote");
      }
    } catch (e: any) {
      toast.error("Error: " + (e?.message || "Failed to dispatch"));
    } finally {
      setSaveLoading(false);
    }
  }

  return (
    <div className="w-full bg-[var(--color-canvas)] rounded-2xl border border-[var(--color-hairline)] shadow-xl overflow-hidden">
      {/* Top Banner / Controls */}
      <div className="bg-[var(--color-surface-card)] px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[var(--color-hairline)] shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-sm shadow-sm ring-1 ring-black/5 dark:ring-white/10 shrink-0">
            QF
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold tracking-tight text-[var(--color-ink)] flex flex-wrap items-center gap-2">
              <span>{isDashboard ? studio.studioDashTitle : studio.studioTitle}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 text-[10px] font-semibold tracking-wide uppercase">
                {isDashboard ? studio.studioDashBadge : studio.studioTrialBadge}
              </span>
            </h3>
            <p className="text-xs text-[var(--color-muted)] truncate sm:whitespace-normal mt-0.5">
              {studio.studioSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2 sm:gap-2.5 self-end md:self-auto shrink-0">
          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* AI Generate Button */}
          <button
            type="button"
            onClick={() => setShowAiPromptModal(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{studio.generateFromText}</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Mode Tabs (visible on < lg) */}
      <div className="lg:hidden flex items-center p-2 bg-[var(--color-surface-soft)] dark:bg-[#1a1918] border-b border-[var(--color-hairline)] dark:border-[#2e2c29] gap-2">
        <button
          type="button"
          onClick={() => setMobileStudioTab("edit")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            mobileStudioTab === "edit"
              ? "bg-white dark:bg-[#22201d] text-[var(--color-ink)] shadow-xs border border-[var(--color-hairline)] dark:border-[#383531]"
              : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
          }`}
        >
          <Edit3 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
          <span>{studio.editQuotation}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileStudioTab("preview")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            mobileStudioTab === "preview"
              ? "bg-white dark:bg-[#22201d] text-[var(--color-primary)] shadow-xs border border-[var(--color-hairline)] dark:border-[#383531]"
              : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
          }`}
        >
          <Eye className="w-3.5 h-3.5 text-[var(--color-primary)]" />
          <span>{studio.livePreview}</span>
          <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[var(--color-primary)]/10 text-[10px] font-bold text-[var(--color-primary)]">
            {formatCurrency(grandTotal, currency)}
          </span>
        </button>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* LEFT COLUMN: Controls & Input Sheet */}
        <div className={`lg:col-span-6 p-4 sm:p-6 space-y-6 bg-[var(--color-canvas)] border-r border-[var(--color-hairline)] overflow-y-auto max-h-[900px] ${
          mobileStudioTab === "edit" ? "block" : "hidden lg:block"
        }`}>
          {/* Client & Vendor Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)] flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              {studio.section1Title}
            </h4>

            {/* Quick Customer Select for Dashboard Users */}
            {customers && customers.length > 0 && (
              <div className="p-3 rounded-lg bg-[var(--color-surface-soft)] border border-[var(--color-hairline)] space-y-1">
                <label className="block text-[11px] font-semibold text-[var(--color-ink)]">
                  {studio.quickSelectCustomer}
                </label>
                <select
                  onChange={(e) => {
                    const c = customers.find((cust) => cust.id === e.target.value);
                    if (c) {
                      setCustomerName(c.name || "");
                      setCustomerEmail(c.email || "");
                      setCustomerCompany(c.company || "");
                    }
                  }}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] font-medium cursor-pointer"
                >
                  <option value="">{studio.chooseCustomerPlaceholder}</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} {c.company ? `(${c.company})` : ""} {c.email ? `• ${c.email}` : ""}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.clientName}
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.clientEmail}
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.clientCompany}
                </label>
                <input
                  type="text"
                  value={customerCompany}
                  onChange={(e) => setCustomerCompany(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.vendorName}
                </label>
                <input
                  type="text"
                  value={vendorName}
                  onChange={(e) => setVendorName(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.issueDate}
                </label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.validUntil}
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>
            </div>
          </div>

          {/* Line Items Editor */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                {studio.section2Title} ({items.length})
              </h4>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {studio.addItem}
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => {
                const itemTotal =
                  (Number(item.quantity) || 0) *
                  (Number(item.unit_price) || 0) *
                  (1 - (Number(item.discount_percent) || 0) / 100);

                return (
                  <div
                    key={item.id || index}
                    className="p-3.5 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <textarea
                          rows={2}
                          placeholder={studio.itemPlaceholder}
                          value={item.description}
                          onChange={(e) => handleItemChange(index, "description", e.target.value)}
                          className="w-full p-2 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] resize-none"
                        />
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAiPolishItem(index)}
                          disabled={aiGeneratingIndex === index}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[var(--color-surface-soft)] text-[10px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-colors cursor-pointer"
                          title={studio.aiPolishTitle}
                        >
                          {aiGeneratingIndex === index ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <Sparkles className="w-3 h-3" />
                          )}
                          {studio.aiPolish}
                        </button>
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-center text-xs">
                      <div>
                        <label className="text-[10px] text-[var(--color-muted)] block mb-0.5">{studio.qty}</label>
                        <input
                          type="number"
                          min="0.01"
                          step="any"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, "quantity", parseFloat(e.target.value) || 0)}
                          className="w-full h-8 px-2 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs outline-none focus:border-[var(--color-primary)]"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-[var(--color-muted)] block mb-0.5">{studio.unit}</label>
                        <select
                          value={item.unit}
                          onChange={(e) => handleItemChange(index, "unit", e.target.value as QuoteItemUnit)}
                          className="w-full h-8 px-1.5 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs outline-none focus:border-[var(--color-primary)] cursor-pointer"
                        >
                          <option value="Units">{studio.units.Units}</option>
                          <option value="Hours">{studio.units.Hours}</option>
                          <option value="Days">{studio.units.Days}</option>
                          <option value="Pcs">{studio.units.Pcs}</option>
                          <option value="Kg">{studio.units.Kg}</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] text-[var(--color-muted)] block mb-0.5">{studio.price} ({currency})</label>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={item.unit_price}
                          onChange={(e) => handleItemChange(index, "unit_price", parseFloat(e.target.value) || 0)}
                          className="w-full h-8 px-2 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs outline-none focus:border-[var(--color-primary)]"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-[var(--color-muted)] block mb-0.5">{studio.discount}</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          step="any"
                          value={item.discount_percent}
                          onChange={(e) => handleItemChange(index, "discount_percent", parseFloat(e.target.value) || 0)}
                          className="w-full h-8 px-2 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs outline-none focus:border-[var(--color-primary)]"
                        />
                      </div>
                    </div>

                    {/* HSN / SAC Inputs (Only for India / INR) */}
                    {(currency === "INR" || globalCountry.code === "IN") && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-[var(--color-hairline)]">
                        <input
                          type="text"
                          placeholder="HSN Code (e.g. 998314)"
                          value={item.hsn_code || ""}
                          onChange={(e) => handleItemChange(index, "hsn_code", e.target.value)}
                          className="h-6 px-2 text-[10px] rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                        />
                        <input
                          type="text"
                          placeholder="SAC Code (e.g. 998311)"
                          value={item.sac_code || ""}
                          onChange={(e) => handleItemChange(index, "sac_code", e.target.value)}
                          className="h-6 px-2 text-[10px] rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Currency, Country & Tax Settings */}
          <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                {studio.section3Title}
              </h4>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-[11px] text-[var(--color-muted)]">{studio.regionalPresets}:</span>
                <select
                  value={globalCountry.code}
                  onChange={(e) => handleApplyCountryPreset(e.target.value as CountryCode)}
                  className="h-7 px-2 rounded-md border border-[var(--color-hairline)] bg-[var(--color-surface-soft)] text-xs font-medium text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] cursor-pointer"
                >
                  {availableCountries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code === "US"
                        ? "🇺🇸 United States (US / USA · USD $)"
                        : c.code === "GB"
                        ? "🇬🇧 United Kingdom (UK · GBP £)"
                        : `${c.flag} ${c.name} (${c.defaultCurrency})`}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.currency}
                </label>
                <select
                  value={currency}
                  onChange={(e) => handleCurrencyChange(e.target.value)}
                  className="w-full h-8 px-2 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-semibold text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] cursor-pointer"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                  <option value="AED">AED (د.إ)</option>
                  <option value="CAD">CAD (C$)</option>
                  <option value="AUD">AUD (A$)</option>
                  <option value="MXN">MXN ($)</option>
                  <option value="BRL">BRL (R$)</option>
                  <option value="COP">COP ($)</option>
                  <option value="SGD">SGD (S$)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.taxRate} (%) — {currency === "INR" || globalCountry.code === "IN" ? "GST" : globalCountry.tax.taxName}
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="any"
                  value={taxRate}
                  onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                  className="w-full h-8 px-2 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[var(--color-ink)] mb-1">
                  {studio.discountAmount} ({currency})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(parseFloat(e.target.value) || 0)}
                  className="w-full h-8 px-2 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>
            </div>

            {/* GST Interstate / Intrastate Radio (Displayed for India / INR) */}
            {(currency === "INR" || globalCountry.code === "IN") ? (
              <div className="pt-2 border-t border-[var(--color-hairline)] flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--color-ink)] text-xs">GST Breakdown:</span>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="makerGst"
                      checked={gstType === "cgst_sgst"}
                      onChange={() => setGstType("cgst_sgst")}
                      className="accent-[var(--color-primary)]"
                    />
                    <span className="text-[var(--color-ink)]">CGST + SGST (9%+9%)</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="makerGst"
                      checked={gstType === "igst"}
                      onChange={() => setGstType("igst")}
                      className="accent-[var(--color-primary)]"
                    />
                    <span className="text-[var(--color-ink)]">IGST (18%)</span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="pt-2 border-t border-[var(--color-hairline)] flex items-center justify-between text-xs text-[var(--color-muted)]">
                <span>Tax System: <strong>{globalCountry.tax.taxName}</strong> ({globalCountry.name})</span>
                <span className="text-[11px] font-mono text-[var(--color-ink)]">{globalCountry.tax.taxIdLabel}</span>
              </div>
            )}
          </div>

          {/* 4. Client Notes & Memo */}
          <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                {studio.section4Title}
              </h4>
              <button
                type="button"
                onClick={() => handleAiImproveNotes("notes")}
                disabled={aiNotesLoading}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--color-surface-soft)] text-[11px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-colors cursor-pointer"
                title="Polish client notes with AI"
              >
                {aiNotesLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                {studio.aiRefine}
              </button>
            </div>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={studio.notesPlaceholder}
              className="w-full p-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] resize-none"
            />
          </div>

          {/* 5. Terms & Conditions */}
          <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                {studio.section5Title}
              </h4>
              <button
                type="button"
                onClick={() => handleAiImproveNotes("terms")}
                disabled={aiNotesLoading}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--color-surface-soft)] text-[11px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-colors cursor-pointer"
                title="Polish terms and conditions with AI"
              >
                {aiNotesLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                {studio.aiRefine}
              </button>
            </div>
            <textarea
              rows={4}
              value={terms}
              onChange={(e) => setTerms(e.target.value)}
              placeholder={studio.termsPlaceholder}
              className="w-full p-2.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] resize-none font-mono"
            />
          </div>

          {/* 6. Summary & Total */}
          <div className="p-4 rounded-xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)] pb-1 border-b border-[var(--color-border)]">
              {studio.summaryTitle}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[var(--color-muted)]">
                <span>{studio.subtotal}</span>
                <span className="font-semibold text-[var(--color-ink)]">{formatCurrency(subtotal, currency, locale)}</span>
              </div>
              {Number(discountAmount) > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>{studio.discountLabel} ({currency})</span>
                  <span>-{formatCurrency(Number(discountAmount), currency, locale)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--color-muted)]">
                <span>{currency === "INR" || globalCountry.code === "IN" ? "GST" : globalCountry.tax.taxName} ({taxRate}%)</span>
                <span>{formatCurrency(taxAmount, currency, locale)}</span>
              </div>
              <div className="pt-2 border-t border-[var(--color-border)] flex justify-between items-baseline font-bold text-sm">
                <span className="text-[var(--color-ink)]">{studio.totalAmount}</span>
                <span className="text-[var(--color-primary)] text-base font-mono">
                  {formatCurrency(grandTotal, currency, locale)}
                </span>
              </div>
            </div>

            {/* Mobile quick view preview button */}
            <div className="lg:hidden pt-3">
              <button
                type="button"
                onClick={() => setMobileStudioTab("preview")}
                className="w-full py-2.5 px-4 rounded-xl bg-[var(--color-primary)] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                {studio.viewQuotationPreview} ({formatCurrency(grandTotal, currency)})
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Document Sheet Preview */}
        <div className={`lg:col-span-6 p-3 sm:p-5 lg:p-6 bg-[var(--color-surface-soft)] flex flex-col justify-between overflow-x-auto ${
          mobileStudioTab === "preview" ? "block" : "hidden lg:block"
        }`}>
          <div className="space-y-4">
            {/* Mobile back to edit button */}
            <div className="lg:hidden pb-1">
              <button
                type="button"
                onClick={() => setMobileStudioTab("edit")}
                className="w-full py-2 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-semibold text-[var(--color-ink)] flex items-center justify-center gap-2 shadow-xs cursor-pointer hover:bg-[var(--color-surface-soft)]"
              >
                <Edit3 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                {studio.backToEdit}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {studio.liveCustomerPreview}
              </span>
              <span className="text-xs text-[var(--color-muted)]">
                {studio.localeLabel}: <span className="font-semibold uppercase text-[var(--color-ink)]">{locale}</span>
              </span>
            </div>

            {/* Printable Document Paper */}
            <div className="quote-paper bg-white rounded-xl border border-[var(--color-border)] p-4 sm:p-6 md:p-7 shadow-sm space-y-5 sm:space-y-6 text-[var(--color-ink)] print:border-none print:shadow-none">
              {/* Document Header */}
              <div className="flex justify-between items-start border-b border-gray-200 pb-5 gap-4">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-primary)]">
                    {studio.quotationDoc}
                  </span>
                  <h2 className="text-xl font-bold text-[var(--color-ink)] mt-0.5 truncate">
                    {vendorName}
                  </h2>
                  <p className="text-[11px] text-[var(--color-muted)]">contact@quoteflow-demo.app</p>
                </div>
                <div className="text-right space-y-0.5 shrink-0 pl-2">
                  <p className="text-sm font-bold text-[var(--color-ink)]">{quoteNumber}</p>
                  <p className="text-[11px] text-[var(--color-muted)] whitespace-nowrap">
                    {t.date}: {formatDate(issueDate)}
                  </p>
                  <p className="text-[11px] text-[var(--color-muted)] whitespace-nowrap">
                    {t.validUntil}: {formatDate(expiryDate)}
                  </p>
                </div>
              </div>

              {/* Recipient */}
              <div className="text-xs space-y-0.5 pb-4 border-b border-gray-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-muted)] block">
                  {studio.preparedFor}:
                </span>
                <p className="font-bold text-[var(--color-ink)]">{customerName}</p>
                {customerCompany && <p className="text-[var(--color-muted)]">{customerCompany}</p>}
                {customerEmail && <p className="text-[var(--color-muted)]">{customerEmail}</p>}
              </div>

              {/* Items Table */}
              <div className="overflow-x-auto -mx-1 sm:mx-0">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500 uppercase tracking-wider text-[10px]">
                      <th className="w-8 py-2.5 pr-2 text-left font-semibold align-top">{studio.tableNum}</th>
                      <th className="py-2.5 px-2 text-left font-semibold align-top">{studio.tableDescription}</th>
                      <th className="w-14 py-2.5 px-2 text-center font-semibold align-top whitespace-nowrap">{studio.tableQty}</th>
                      <th className="w-16 py-2.5 px-2 text-center font-semibold align-top whitespace-nowrap">{studio.tableUnit}</th>
                      <th className="w-28 py-2.5 px-2.5 text-right font-semibold align-top whitespace-nowrap">{studio.tablePrice}</th>
                      <th className="w-28 py-2.5 pl-2.5 pr-1 text-right font-semibold align-top whitespace-nowrap">{studio.tableAmount}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {items.map((item, idx) => {
                      const itemTotal =
                        (Number(item.quantity) || 0) *
                        (Number(item.unit_price) || 0) *
                        (1 - (Number(item.discount_percent) || 0) / 100);

                      return (
                        <tr key={item.id || idx}>
                          <td className="w-8 py-3 pr-2 text-left align-top text-gray-400 font-mono text-[11px]">
                            {idx + 1}
                          </td>
                          <td className="py-3 px-2 align-top">
                            <p className="font-medium text-gray-900 whitespace-pre-line text-xs leading-relaxed">
                              {item.description || "—"}
                            </p>
                            {(currency === "INR" || globalCountry.code === "IN") && (item.hsn_code || item.sac_code) && (
                              <p className="text-[10px] text-gray-500 mt-1 font-mono">
                                {item.hsn_code ? `HSN: ${item.hsn_code} ` : ""}
                                {item.sac_code ? `SAC: ${item.sac_code}` : ""}
                              </p>
                            )}
                          </td>
                          <td className="w-14 py-3 px-2 text-center align-top whitespace-nowrap text-gray-800 font-medium">
                            {item.quantity}
                          </td>
                          <td className="w-16 py-3 px-2 text-center align-top whitespace-nowrap text-gray-500">
                            {item.unit}
                          </td>
                          <td className="w-28 py-3 px-2.5 text-right align-top whitespace-nowrap font-mono text-gray-800">
                            {formatCurrency(Number(item.unit_price), currency, locale)}
                          </td>
                          <td className="w-28 py-3 pl-2.5 pr-1 text-right align-top whitespace-nowrap font-bold font-mono text-gray-900">
                            {formatCurrency(itemTotal, currency, locale)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals & Tax Breakdown */}
              <div className="border-t border-gray-200 pt-4 flex justify-end">
                <div className="w-full sm:w-64 max-w-full space-y-1.5 text-xs pr-1">
                  <div className="flex justify-between text-gray-500">
                    <span>{studio.subtotal}</span>
                    <span className="font-mono">{formatCurrency(subtotal, currency, locale)}</span>
                  </div>

                  {Number(discountAmount) > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>{studio.discountLabel}</span>
                      <span className="font-mono">-{formatCurrency(Number(discountAmount), currency, locale)}</span>
                    </div>
                  )}

                  {taxAmount > 0 && (
                    (currency === "INR" || globalCountry.code === "IN") ? (
                      gstType === "cgst_sgst" ? (
                        <>
                          <div className="flex justify-between text-gray-500">
                            <span>{t.cgst} ({taxRate / 2}%)</span>
                            <span className="font-mono">{formatCurrency(taxAmount / 2, currency, locale)}</span>
                          </div>
                          <div className="flex justify-between text-gray-500">
                            <span>{t.sgst} ({taxRate / 2}%)</span>
                            <span className="font-mono">{formatCurrency(taxAmount / 2, currency, locale)}</span>
                          </div>
                        </>
                      ) : (
                        <div className="flex justify-between text-gray-500">
                          <span>{t.igst} ({taxRate}%)</span>
                          <span className="font-mono">{formatCurrency(taxAmount, currency, locale)}</span>
                        </div>
                      )
                    ) : (
                      <div className="flex justify-between text-gray-500">
                        <span>{globalCountry.tax.taxName} ({taxRate}%)</span>
                        <span className="font-mono">{formatCurrency(taxAmount, currency, locale)}</span>
                      </div>
                    )
                  )}

                  <div className="pt-2 border-t border-gray-300 flex justify-between items-baseline font-bold">
                    <span className="text-gray-900">{studio.totalAmount}</span>
                    <span className="text-lg text-[var(--color-primary)] font-mono">
                      {formatCurrency(grandTotal, currency, locale)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes on Paper */}
              {notes && (
                <div className="pt-3 border-t border-gray-100 text-[11px] text-gray-500 space-y-0.5">
                  <p className="font-semibold text-gray-700">{studio.clientNotesMemo}</p>
                  <p className="whitespace-pre-line leading-relaxed">{notes}</p>
                </div>
              )}

              {/* Terms & Viral Footer */}
              <div className="pt-2 text-[11px] text-gray-500 space-y-0.5">
                <p className="font-semibold text-gray-700">{studio.termsAndConditions}</p>
                <p className="whitespace-pre-line leading-relaxed font-mono">{terms}</p>
              </div>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="mt-6 pt-4 border-t border-[var(--color-hairline)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-xs text-[var(--color-muted)] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              {isDashboard ? (
                <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  {studio.dashboardStatus}
                </span>
              ) : hasPaid ? (
                <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  {studio.proStatus}
                  {currentUser?.email ? ` (${currentUser.email})` : ""}
                </span>
              ) : currentUser ? (
                <span>Signed in as <strong className="text-[var(--color-ink)]">{currentUser.email}</strong> — activate plan to export or send</span>
              ) : (
                <span>{studio.trialStatus}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {isDashboard ? (
                <>
                  <Link
                    href="/quotes"
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-semibold text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-all cursor-pointer shadow-xs flex-1 sm:flex-initial"
                  >
                    {studio.cancel}
                  </Link>

                  <button
                    type="button"
                    onClick={handleSaveDraftQuote}
                    disabled={saveLoading}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-all cursor-pointer shadow-xs flex-1 sm:flex-initial"
                  >
                    {saveLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
                    {studio.saveDraft}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={saveLoading}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-all cursor-pointer shadow-xs flex-1 sm:flex-initial"
                  >
                    <Printer className="w-3.5 h-3.5 text-[var(--color-muted)]" />
                    {studio.downloadPdf}
                  </button>

                  <button
                    type="button"
                    onClick={handleSendQuote}
                    disabled={saveLoading}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-md transition-all cursor-pointer w-full sm:w-auto"
                  >
                    {sendSuccess ? (
                      <>
                        <Check className="w-4 h-4" />
                        {studio.sentSuccess}
                      </>
                    ) : saveLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        {studio.sending}
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        {studio.saveAndSend}
                      </>
                    )}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-all cursor-pointer shadow-xs flex-1 sm:flex-initial"
                  >
                    {!hasPaid && <Lock className="w-3.5 h-3.5 text-[var(--color-primary)]" />}
                    <Printer className="w-3.5 h-3.5 text-[var(--color-muted)]" />
                    {studio.downloadPdf}
                  </button>

                  <button
                    type="button"
                    onClick={handleSendQuote}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white text-xs font-semibold shadow-md transition-all cursor-pointer flex-1 sm:flex-initial"
                  >
                    {sendSuccess ? (
                      <>
                        <Check className="w-4 h-4" />
                        {studio.sentSuccess}
                      </>
                    ) : (
                      <>
                        {!hasPaid && <Lock className="w-3.5 h-3.5 text-white/80" />}
                        <Send className="w-3.5 h-3.5" />
                        {studio.sendToClient}
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Delivery / Save Success Notification */}
          {deliveryResult && isDashboard && (
            <div className="mt-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-between text-xs animate-in fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Quotation <strong>{deliveryResult.quoteNumber}</strong> successfully saved to your dashboard!
                </span>
              </div>
              <Link
                href={`/quotes/${deliveryResult.quoteId}`}
                className="font-semibold underline hover:text-emerald-950"
              >
                Open Quote →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* AI Generate from Text Modal */}
      {showAiPromptModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs p-3 sm:p-4 animate-in fade-in"
          onClick={() => setShowAiPromptModal(false)}
        >
          <div 
            className="w-full max-w-lg bg-white dark:bg-[#1c1a18] rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto border border-[var(--color-hairline)] dark:border-[#33302c]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[var(--color-primary)]">
                <Sparkles className="w-5 h-5" />
                <h3 className="text-base font-bold text-[var(--color-ink)]">
                  {studio.aiModalTitle}
                </h3>
              </div>
              <button 
                onClick={() => setShowAiPromptModal(false)} 
                className="p-1 text-gray-400 hover:text-gray-700 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[var(--color-body)]">
              {studio.aiModalSubtitle}
            </p>

            <textarea
              value={aiRawInput}
              onChange={(e) => setAiRawInput(e.target.value)}
              rows={5}
              placeholder={studio.aiModalPlaceholder}
              className="w-full p-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-primary)] resize-none"
            />

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAiPromptModal(false)}
                className="h-9 px-3 rounded-lg text-xs text-gray-500 hover:text-gray-800"
              >
                {studio.aiModalCancel}
              </button>
              <button
                type="button"
                onClick={handleAiStructure}
                disabled={aiLoading || !aiRawInput.trim()}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold shadow hover:bg-[var(--color-primary-hover)] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {aiLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {studio.aiModalGenerating}
                  </>
                ) : (
                  <>
                    <Wand2 className="w-3.5 h-3.5" />
                    {studio.aiModalGenerate}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pay-gate Modal with Step-1 Sign up / Sign in and Step-2 Plan Activation */}
      {paymentPending && (
        <AuthPaymentGateModal
          actionType={targetAction}
          onClose={() => setPaymentPending(false)}
          onProceed={handleUnlock}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          locale={locale}
          quoteSummary={{
            customerName,
            totalAmount: grandTotal,
            currency,
          }}
        />
      )}

      {/* Quotation Saved & Delivered Success Modal */}
      {deliveryResult && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs px-4 animate-in fade-in duration-200"
          onClick={() => setDeliveryResult(null)}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-[#1c1a18] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[var(--color-hairline)] dark:border-[#33302c] relative space-y-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDeliveryResult(null)}
              className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
                Quotation {deliveryResult.quoteNumber} Recorded
              </span>
              <h3 className="text-2xl font-bold text-[var(--color-ink)]">
                {deliveryResult.action === "send"
                  ? "Quotation Sent Successfully!"
                  : "Quotation Exported & Saved!"}
              </h3>
              <p className="text-sm text-[var(--color-body)] max-w-md mx-auto leading-relaxed">
                {deliveryResult.action === "send" ? (
                  <>
                    We&apos;ve emailed your quotation to{" "}
                    <strong className="text-[var(--color-ink)]">
                      {deliveryResult.customerEmail || deliveryResult.customerName}
                    </strong>{" "}
                    with an interactive client viewing link. The dispatch record and automated follow-ups are now active in your dashboard.
                  </>
                ) : (
                  <>
                    Your quotation is permanently saved in your dashboard under your business account.
                  </>
                )}
              </p>
            </div>

            {/* Quick Summary Card */}
            <div className="bg-[var(--color-surface-soft)] rounded-xl p-4 text-left border border-[var(--color-hairline)] space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-200/60">
                <span className="text-[var(--color-muted)]">Customer:</span>
                <span className="font-semibold text-[var(--color-ink)]">{deliveryResult.customerName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200/60">
                <span className="text-[var(--color-muted)]">Total Amount:</span>
                <span className="font-bold text-[var(--color-ink)]">
                  {formatCurrency(deliveryResult.total, deliveryResult.currency)}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-200/60">
                <span className="text-[var(--color-muted)]">Status:</span>
                <span className="font-semibold text-emerald-600 uppercase">
                  {deliveryResult.status === "sent" ? "Sent (Email Logged)" : "Draft / Exported"}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[var(--color-muted)]">Public View Link:</span>
                <a
                  href={`/q/${deliveryResult.viewToken}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
                >
                  Open Client View <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="space-y-2 pt-2">
              <Link
                href="/dashboard"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-md cursor-pointer"
              >
                Go to Dashboard & See Sent Record
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-center gap-4 pt-1">
                <Link
                  href={`/quotes/${deliveryResult.quoteId}`}
                  className="text-xs text-[var(--color-primary)] hover:underline font-medium"
                >
                  View Quote Details
                </Link>
                <span className="text-gray-300">•</span>
                <button
                  type="button"
                  onClick={() => setDeliveryResult(null)}
                  className="text-xs text-gray-500 hover:text-gray-800 font-medium cursor-pointer"
                >
                  Create Another Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Backdrop when saving quote */}
      {saveLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs px-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#1c1a18] rounded-2xl p-7 max-w-sm w-full text-center space-y-4 shadow-2xl border border-[var(--color-hairline)] dark:border-[#33302c]">
            <Loader2 className="w-10 h-10 animate-spin text-[var(--color-primary)] mx-auto" />
            <div>
              <h4 className="font-bold text-base text-[var(--color-ink)]">
                {targetAction === "send" ? "Delivering Quotation & Logging Send..." : "Saving Quotation to Your Account..."}
              </h4>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                Synchronizing with your dashboard and customer records...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Save Error Alert */}
      {saveError && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-red-50 border border-red-200 rounded-xl p-4 shadow-xl flex items-start gap-3 animate-in slide-in-from-bottom duration-200">
          <div className="p-1 rounded-full bg-red-100 text-red-600">
            <X className="w-4 h-4" />
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-red-900">Could not record quotation</p>
            <p className="text-red-700 mt-0.5">{saveError}</p>
          </div>
          <button
            onClick={() => setSaveError(null)}
            className="text-red-400 hover:text-red-700"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
