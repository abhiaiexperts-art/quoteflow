"use client";

import { useState, useId } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Sparkles,
  Loader2,
  Printer,
  Save,
  CheckCircle2,
  AlertCircle,
  Building2,
  User,
  Calendar,
  CreditCard,
  FileText,
  DollarSign,
  ChevronDown,
  RotateCcw,
  Eye,
  Edit3,
  Wand2,
  Layers,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { createInvoice } from "@/actions/invoices";
import type { Customer, Organization, InvoiceStatus, QuoteItemUnit } from "@/types";
import { toast } from "@/components/ui/toast";

export interface InvoiceMakerItem {
  id: string;
  description: string;
  quantity: number;
  unit: QuoteItemUnit | string;
  unit_price: number;
  discount_percent: number;
  hsn_code?: string;
  sac_code?: string;
}

export interface InvoiceMakerProps {
  isDashboard?: boolean;
  customers?: Customer[];
  organization?: Organization | null;
  initialData?: {
    id?: string;
    invoiceNumber?: string;
    customerName?: string;
    customerEmail?: string;
    customerPhone?: string;
    customerCompany?: string;
    customerAddress?: string;
    customerTaxId?: string;
    vendorName?: string;
    vendorEmail?: string;
    vendorPhone?: string;
    vendorAddress?: string;
    vendorTaxId?: string;
    currency?: string;
    gstType?: "cgst_sgst" | "igst";
    taxRate?: number;
    discountAmount?: number;
    issueDate?: string;
    dueDate?: string;
    status?: InvoiceStatus;
    items?: InvoiceMakerItem[];
    notes?: string;
    terms?: string;
    bankName?: string;
    accountNumber?: string;
    routingCode?: string;
    upiId?: string;
  };
  onSuccess?: (invoiceData: any) => void;
}

const SAMPLE_PRESETS = [
  {
    name: "Software & Web Development",
    items: [
      {
        id: "item-1",
        description: "Full-Stack Web Application Development (Next.js & Supabase)",
        quantity: 1,
        unit: "Units",
        unit_price: 65000,
        discount_percent: 0,
        sac_code: "998314",
      },
      {
        id: "item-2",
        description: "Cloud Architecture Setup & Production CI/CD Deployment",
        quantity: 1,
        unit: "Units",
        unit_price: 18000,
        discount_percent: 5,
        sac_code: "998315",
      },
      {
        id: "item-3",
        description: "Post-Launch Technical Support & SLA Monitoring (Month 1)",
        quantity: 1,
        unit: "Months",
        unit_price: 12000,
        discount_percent: 0,
        sac_code: "998316",
      },
    ],
    terms: "Payment due within 15 calendar days from date of invoice. Bank transfer preferred.",
    notes: "Thank you for partnering with us! Please reach out with any technical queries.",
  },
  {
    name: "Digital Marketing & SEO",
    items: [
      {
        id: "item-1",
        description: "Technical SEO Audit & Search Experience Optimization",
        quantity: 1,
        unit: "Units",
        unit_price: 25000,
        discount_percent: 0,
        sac_code: "998313",
      },
      {
        id: "item-2",
        description: "High-Authority Content Marketing & Editorial Strategy",
        quantity: 4,
        unit: "Pcs",
        unit_price: 4500,
        discount_percent: 10,
        sac_code: "998312",
      },
      {
        id: "item-3",
        description: "Performance Ad Campaign Management & Conversion Tracking",
        quantity: 1,
        unit: "Months",
        unit_price: 15000,
        discount_percent: 0,
        sac_code: "998311",
      },
    ],
    terms: "Net 30. All invoices are subject to 1.5% monthly late payment fee after due date.",
    notes: "We look forward to accelerating your revenue growth this quarter.",
  },
  {
    name: "Creative & Brand Design",
    items: [
      {
        id: "item-1",
        description: "Comprehensive Brand Identity System & Style Guide",
        quantity: 1,
        unit: "Units",
        unit_price: 40000,
        discount_percent: 0,
        sac_code: "998319",
      },
      {
        id: "item-2",
        description: "UI/UX Design for Mobile & Web Applications (Figma)",
        quantity: 30,
        unit: "Hours",
        unit_price: 1200,
        discount_percent: 0,
        sac_code: "998319",
      },
    ],
    terms: "50% advance received, balance payable upon final design asset handover.",
    notes: "All intellectual property rights transfer upon complete settlement.",
  },
];

const CURRENCIES = [
  { code: "INR", symbol: "₹", label: "INR (₹) - Indian Rupee" },
  { code: "USD", symbol: "$", label: "USD ($) - US Dollar" },
  { code: "EUR", symbol: "€", label: "EUR (€) - Euro" },
  { code: "GBP", symbol: "£", label: "GBP (£) - British Pound" },
  { code: "AED", symbol: "د.إ", label: "AED (د.إ) - UAE Dirham" },
  { code: "CAD", symbol: "$", label: "CAD ($) - Canadian Dollar" },
  { code: "AUD", symbol: "$", label: "AUD ($) - Australian Dollar" },
  { code: "SGD", symbol: "$", label: "SGD ($) - Singapore Dollar" },
];

export function InvoiceMaker({
  isDashboard = true,
  customers = [],
  organization = null,
  initialData = {},
  onSuccess,
}: InvoiceMakerProps) {
  const router = useRouter();

  // Selected customer from dropdown (if any)
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");

  // Business / Vendor details
  const [vendorName, setVendorName] = useState(
    initialData.vendorName || organization?.name || "Acme Technologies"
  );
  const [vendorEmail, setVendorEmail] = useState(
    initialData.vendorEmail || organization?.email || "billing@acme.com"
  );
  const [vendorPhone, setVendorPhone] = useState(
    initialData.vendorPhone || organization?.phone || "+91 98765 43210"
  );
  const [vendorAddress, setVendorAddress] = useState(
    initialData.vendorAddress || organization?.address || "100 Innovation Park, Tech Quarter"
  );
  const [vendorTaxId, setVendorTaxId] = useState(
    initialData.vendorTaxId || organization?.tax_id || "29AABCU9603R1ZM"
  );

  // Client / Customer details
  const [customerName, setCustomerName] = useState(
    initialData.customerName || "Starlight Global Corp"
  );
  const [customerEmail, setCustomerEmail] = useState(
    initialData.customerEmail || "finance@starlight.com"
  );
  const [customerPhone, setCustomerPhone] = useState(
    initialData.customerPhone || "+91 91234 56789"
  );
  const [customerCompany, setCustomerCompany] = useState(
    initialData.customerCompany || "Starlight Enterprises Ltd."
  );
  const [customerAddress, setCustomerAddress] = useState(
    initialData.customerAddress || "45 Business Boulevard, Suite 700\nMumbai, Maharashtra 400001"
  );
  const [customerTaxId, setCustomerTaxId] = useState(
    initialData.customerTaxId || "27AABCS1429B1Z8"
  );

  // Invoice Metadata
  const defaultInvNum = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const [invoiceNumber, setInvoiceNumber] = useState(
    initialData.invoiceNumber || defaultInvNum
  );
  const today = new Date().toISOString().split("T")[0];
  const [issueDate, setIssueDate] = useState(initialData.issueDate || today);

  // Due date (default 15 days from now)
  const defaultDueDate = new Date(Date.now() + 15 * 86400000).toISOString().split("T")[0];
  const [dueDate, setDueDate] = useState(initialData.dueDate || defaultDueDate);

  const [status, setStatus] = useState<InvoiceStatus>(initialData.status || "unpaid");
  const [currency, setCurrency] = useState(
    initialData.currency || organization?.currency || "INR"
  );

  // Tax & Discount
  const [gstType, setGstType] = useState<"cgst_sgst" | "igst">(
    initialData.gstType || "cgst_sgst"
  );
  const [taxRate, setTaxRate] = useState<number>(
    initialData.taxRate !== undefined ? initialData.taxRate : 18
  );
  const [discountAmount, setDiscountAmount] = useState<number>(
    initialData.discountAmount || 0
  );

  // Items
  const [items, setItems] = useState<InvoiceMakerItem[]>(
    initialData.items || SAMPLE_PRESETS[0].items
  );

  // Bank & Payment Information
  const [bankName, setBankName] = useState(
    initialData.bankName || "HDFC Bank Ltd."
  );
  const [accountNumber, setAccountNumber] = useState(
    initialData.accountNumber || "50200084729184"
  );
  const [routingCode, setRoutingCode] = useState(
    initialData.routingCode || "HDFC0001234"
  );
  const [upiId, setUpiId] = useState(
    initialData.upiId || "acmetech@hdfcbank"
  );

  // Notes & Terms
  const [terms, setTerms] = useState(
    initialData.terms ||
      "Payment is due within 15 days of invoice date. Please include invoice number in payment reference."
  );
  const [notes, setNotes] = useState(
    initialData.notes ||
      "Thank you for choosing Acme Technologies. We value your business and trust!"
  );

  // View state: split, form, preview
  const [activeTab, setActiveTab] = useState<"both" | "form" | "preview">("both");
  const [saving, setSaving] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [showAiModal, setShowAiModal] = useState(false);
  const [enhancingItemId, setEnhancingItemId] = useState<string | null>(null);

  // Math Calculations
  const subtotal = items.reduce((acc, it) => {
    const qty = Number(it.quantity) || 0;
    const price = Number(it.unit_price) || 0;
    const disc = Number(it.discount_percent) || 0;
    return acc + qty * price * (1 - disc / 100);
  }, 0);

  const discountedSubtotal = Math.max(0, subtotal - (Number(discountAmount) || 0));
  const taxAmount = Math.round(discountedSubtotal * ((Number(taxRate) || 0) / 100) * 100) / 100;
  const grandTotal = Math.round((discountedSubtotal + taxAmount) * 100) / 100;

  // Handle customer selection
  function handleCustomerSelect(id: string) {
    setSelectedCustomerId(id);
    if (!id) return;
    const cust = customers.find((c) => c.id === id);
    if (cust) {
      setCustomerName(cust.name);
      setCustomerEmail(cust.email || "");
      setCustomerPhone(cust.phone || "");
      setCustomerCompany(cust.company || "");
      setCustomerAddress(cust.address || "");
      if ((cust as any).tax_id) {
        setCustomerTaxId((cust as any).tax_id);
      }
    }
  }

  // Handle Due Date Presets
  function applyDueDatePreset(days: number) {
    if (days === 0) {
      setDueDate(issueDate);
      return;
    }
    const d = new Date(issueDate || today);
    d.setDate(d.getDate() + days);
    setDueDate(d.toISOString().split("T")[0]);
  }

  // Line item manipulation
  function addItem() {
    const newItem: InvoiceMakerItem = {
      id: `item-${Date.now()}`,
      description: "",
      quantity: 1,
      unit: "Units",
      unit_price: 0,
      discount_percent: 0,
    };
    setItems([...items, newItem]);
  }

  function updateItem(id: string, field: keyof InvoiceMakerItem, value: any) {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, [field]: value } : it))
    );
  }

  function removeItem(id: string) {
    if (items.length <= 1) {
      toast.warning("Invoice must contain at least one line item.");
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  // AI Generation
  async function handleAiGenerateItems() {
    if (!aiPrompt.trim()) return;
    setAiGenerating(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "structure_requirements",
          input: aiPrompt,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        const newItems: InvoiceMakerItem[] = data.data.map((raw: any, idx: number) => ({
          id: `ai-${Date.now()}-${idx}`,
          description: raw.description || "Consulting Deliverable",
          quantity: Number(raw.quantity) || 1,
          unit: "Units",
          unit_price: Number(raw.unit_price) || 5000,
          discount_percent: 0,
        }));
        setItems(newItems);
        setShowAiModal(false);
        setAiPrompt("");
        toast.success(`Generated ${newItems.length} line items with AI!`);
      } else {
        toast.error("Could not parse requirements. Try with a more detailed prompt.");
      }
    } catch (err) {
      console.error("AI Generation failed:", err);
      toast.error("Failed to generate items with AI. Please try again.");
    } finally {
      setAiGenerating(false);
    }
  }

  // Enhance a single line item with AI
  async function handleEnhanceItem(item: InvoiceMakerItem) {
    if (!item.description.trim()) {
      toast.warning("Type a rough item name first to enhance it with AI.");
      return;
    }
    setEnhancingItemId(item.id);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate_description",
          input: item.description,
          context: `Invoice for ${customerName || "client"}`,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        updateItem(item.id, "description", data.data);
        toast.success("Item description enhanced!");
      }
    } catch {
      toast.error("Failed to enhance item description.");
    } finally {
      setEnhancingItemId(null);
    }
  }

  // Apply Sample Preset
  function applyPreset(preset: (typeof SAMPLE_PRESETS)[0]) {
    setItems(
      preset.items.map((it) => ({
        ...it,
        id: `preset-${Date.now()}-${Math.random()}`,
      }))
    );
    if (preset.terms) setTerms(preset.terms);
    if (preset.notes) setNotes(preset.notes);
    toast.success(`Loaded sample: ${preset.name}`);
  }

  // Save Invoice (Server Action)
  async function handleSave() {
    if (!customerName.trim()) {
      toast.error("Please enter a Client / Customer name.");
      return;
    }
    if (items.some((it) => !it.description.trim())) {
      toast.error("All line items must have a description.");
      return;
    }

    setSaving(true);
    try {
      const res = await createInvoice({
        customerId: selectedCustomerId || undefined,
        customerData: {
          name: customerName,
          email: customerEmail || null,
          phone: customerPhone || null,
          company: customerCompany || null,
          address: customerAddress || null,
          tax_id: customerTaxId || null,
        },
        invoiceNumber,
        status,
        issueDate,
        dueDate,
        currency,
        gstType,
        taxRate,
        discountAmount,
        notes,
        terms,
        items: items.map((it) => ({
          description: it.description,
          quantity: it.quantity,
          unit_price: it.unit_price,
          discount_percent: it.discount_percent,
          unit: it.unit,
          hsn_code: it.hsn_code,
          sac_code: it.sac_code,
        })),
      });

      if (res.success && res.data) {
        toast.success(`Invoice ${res.data.invoice_number} created successfully!`);
        if (onSuccess) {
          onSuccess(res.data);
        } else {
          router.push(`/invoices/${res.data.id}`);
        }
      } else {
        toast.error(res.error || "Failed to create invoice.");
      }
    } catch (err: any) {
      console.error("Save invoice error:", err);
      toast.error(err?.message || "An unexpected error occurred while saving.");
    } finally {
      setSaving(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="space-y-6">
      {/* Top Controls & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs print:hidden">
        {/* Preset & AI Generator triggers */}
        <div className="flex flex-wrap items-center gap-2">
          {/* AI Generator Button */}
          <button
            type="button"
            onClick={() => setShowAiModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold shadow-xs hover:from-violet-700 hover:to-indigo-700 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Item Assistant</span>
          </button>

          {/* Preset Samples Dropdown */}
          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs font-medium hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[var(--color-muted)]" />
              <span>Load Sample</span>
              <ChevronDown className="w-3 h-3 text-[var(--color-muted)]" />
            </button>
            <div className="absolute left-0 top-full mt-1 w-56 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-lg p-1 hidden group-hover:block z-30">
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="w-full text-left px-2.5 py-1.5 rounded-md text-xs text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Reset button */}
          <button
            type="button"
            onClick={() => {
              setItems(SAMPLE_PRESETS[0].items);
              setInvoiceNumber(defaultInvNum);
              toast.info("Invoice form reset to defaults.");
            }}
            className="p-1.5 text-[var(--color-muted)] hover:text-[var(--color-ink)] rounded-lg hover:bg-[var(--color-dash-bg)] transition-colors"
            title="Reset to default"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* View Mode Toggle & Primary Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Segmented view controls on large screens */}
          <div className="hidden lg:inline-flex p-0.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-medium text-[var(--color-muted)]">
            <button
              type="button"
              onClick={() => setActiveTab("both")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                activeTab === "both"
                  ? "bg-[var(--color-surface-card)] text-[var(--color-ink)] shadow-xs"
                  : "hover:text-[var(--color-ink)]"
              }`}
            >
              Split View
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("form")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                activeTab === "form"
                  ? "bg-[var(--color-surface-card)] text-[var(--color-ink)] shadow-xs"
                  : "hover:text-[var(--color-ink)]"
              }`}
            >
              Form Only
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                activeTab === "preview"
                  ? "bg-[var(--color-surface-card)] text-[var(--color-ink)] shadow-xs"
                  : "hover:text-[var(--color-ink)]"
              }`}
            >
              Live Preview
            </button>
          </div>

          {/* Mobile view switch */}
          <div className="lg:hidden inline-flex p-0.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-medium">
            <button
              type="button"
              onClick={() => setActiveTab("form")}
              className={`px-3 py-1 rounded-md transition-colors ${
                activeTab !== "preview"
                  ? "bg-[var(--color-surface-card)] text-[var(--color-ink)] shadow-xs"
                  : "text-[var(--color-muted)]"
              }`}
            >
              <Edit3 className="w-3.5 h-3.5 inline mr-1" />
              Editor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1 rounded-md transition-colors ${
                activeTab === "preview"
                  ? "bg-[var(--color-surface-card)] text-[var(--color-ink)] shadow-xs"
                  : "text-[var(--color-muted)]"
              }`}
            >
              <Eye className="w-3.5 h-3.5 inline mr-1" />
              Preview
            </button>
          </div>

          {/* Print / Download PDF */}
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-xs font-medium hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--color-muted)]" />
            <span>Print / PDF</span>
          </button>

          {/* Save Invoice */}
          {isDashboard ? (
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)] text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-xs cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving Invoice...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Invoice</span>
                </>
              )}
            </button>
          ) : (
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
            >
              <span>Save & Send with QuoteFlow</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Main Grid: Form vs Live Preview */}
      <div
        className={`grid gap-6 ${
          activeTab === "both"
            ? "grid-cols-1 lg:grid-cols-12"
            : activeTab === "preview"
            ? "grid-cols-1"
            : "grid-cols-1"
        }`}
      >
        {/* ============================================================== */}
        {/* LEFT / EDITOR FORM COLUMN */}
        {/* ============================================================== */}
        <div
          className={`space-y-6 print:hidden ${
            activeTab === "both"
              ? "lg:col-span-7"
              : activeTab === "preview"
              ? "hidden"
              : "w-full"
          }`}
        >
          {/* Card 1: Invoice Core Meta */}
          <div className="p-5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3">
              <h2 className="text-sm font-semibold text-[var(--color-ink)] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[var(--color-primary)]" />
                <span>Invoice Details</span>
              </h2>
              {/* Currency Picker */}
              <div className="flex items-center gap-1.5">
                <label className="text-[11px] font-medium text-[var(--color-muted)]">Currency:</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="h-8 px-2 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Invoice Number */}
              <div>
                <label className="block text-[11px] font-medium text-[var(--color-muted)] mb-1">
                  Invoice Number
                </label>
                <input
                  type="text"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-mono font-medium text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
                  placeholder="INV-2026-0001"
                />
              </div>

              {/* Issue Date */}
              <div>
                <label className="block text-[11px] font-medium text-[var(--color-muted)] mb-1">
                  Issue Date
                </label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
                />
              </div>

              {/* Payment Status */}
              <div>
                <label className="block text-[11px] font-medium text-[var(--color-muted)] mb-1">
                  Initial Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
                  className="w-full h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-medium text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
                >
                  <option value="unpaid">Unpaid / Awaiting Payment</option>
                  <option value="paid">Paid in Full</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            {/* Payment Due Date with Quick Presets */}
            <div className="pt-2 border-t border-[var(--color-hairline)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <label className="text-[11px] font-medium text-[var(--color-muted)] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Payment Due Date:</span>
                </label>
                {/* Presets */}
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => applyDueDatePreset(0)}
                    className="px-2 py-0.5 rounded text-[10px] font-medium border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    On Receipt
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDueDatePreset(15)}
                    className="px-2 py-0.5 rounded text-[10px] font-medium border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    Net 15
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDueDatePreset(30)}
                    className="px-2 py-0.5 rounded text-[10px] font-medium border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    Net 30
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDueDatePreset(60)}
                    className="px-2 py-0.5 rounded text-[10px] font-medium border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-[var(--color-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    Net 60
                  </button>
                </div>
              </div>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full sm:w-1/2 h-9 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
              />
            </div>
          </div>

          {/* Card 2: Sender & Client Profiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sender / Your Business */}
            <div className="p-4 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs space-y-3">
              <h3 className="text-xs font-semibold text-[var(--color-ink)] flex items-center gap-1.5 border-b border-[var(--color-hairline)] pb-2">
                <Building2 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                <span>From (Your Business)</span>
              </h3>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Business Name *
                </label>
                <input
                  type="text"
                  value={vendorName}
                  onChange={(e) => setVendorName(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="Your Company Name"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={vendorEmail}
                    onChange={(e) => setVendorEmail(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                    placeholder="billing@yourbiz.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={vendorPhone}
                    onChange={(e) => setVendorPhone(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                    placeholder="+91..."
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Tax / GSTIN ID
                </label>
                <input
                  type="text"
                  value={vendorTaxId}
                  onChange={(e) => setVendorTaxId(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-mono text-[var(--color-ink)]"
                  placeholder="e.g. 29AABCU9603R1ZM"
                />
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Address
                </label>
                <textarea
                  rows={2}
                  value={vendorAddress}
                  onChange={(e) => setVendorAddress(e.target.value)}
                  className="w-full px-2.5 py-1 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="Street, City, Postal Code"
                />
              </div>
            </div>

            {/* Billed To / Client Details */}
            <div className="p-4 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-2">
                <h3 className="text-xs font-semibold text-[var(--color-ink)] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                  <span>Bill To (Client)</span>
                </h3>
                {customers.length > 0 && (
                  <select
                    value={selectedCustomerId}
                    onChange={(e) => handleCustomerSelect(e.target.value)}
                    className="text-[11px] h-6 px-1.5 rounded border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-[var(--color-ink)] max-w-[140px]"
                  >
                    <option value="">Select saved client...</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Client / Contact Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-medium text-[var(--color-ink)]"
                  placeholder="Client Name"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                    Client Email
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                    placeholder="client@company.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                    Company
                  </label>
                  <input
                    type="text"
                    value={customerCompany}
                    onChange={(e) => setCustomerCompany(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                    placeholder="Client Org Ltd."
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                    placeholder="+91..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                    Client GSTIN / Tax ID
                  </label>
                  <input
                    type="text"
                    value={customerTaxId}
                    onChange={(e) => setCustomerTaxId(e.target.value)}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-mono text-[var(--color-ink)]"
                    placeholder="Tax / GST ID"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Billing Address
                </label>
                <textarea
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full px-2.5 py-1 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="Client Address"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Line Items Editor */}
          <div className="p-5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-3">
              <h2 className="text-sm font-semibold text-[var(--color-ink)] flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[var(--color-primary)]" />
                <span>Invoice Line Items</span>
              </h2>
              <span className="text-xs text-[var(--color-muted)]">
                {items.length} item{items.length === 1 ? "" : "s"}
              </span>
            </div>

            {/* Line items list */}
            <div className="space-y-3">
              {items.map((item, index) => {
                const lineTotal =
                  (Number(item.quantity) || 0) *
                  (Number(item.unit_price) || 0) *
                  (1 - (Number(item.discount_percent) || 0) / 100);

                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-dash-bg)]/40 hover:bg-[var(--color-dash-bg)]/80 transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-bold font-mono text-[var(--color-muted)] mt-1">
                        #{index + 1}
                      </span>
                      {/* Description with AI Enhance button */}
                      <div className="flex-1 relative">
                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) => updateItem(item.id, "description", e.target.value)}
                          placeholder="Item or service description..."
                          className="w-full px-3 py-1.5 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
                        />
                        <button
                          type="button"
                          onClick={() => handleEnhanceItem(item)}
                          disabled={enhancingItemId === item.id}
                          className="absolute right-2 bottom-3 p-1 rounded text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/40 transition-colors cursor-pointer disabled:opacity-50"
                          title="Enhance description with Gemini AI"
                        >
                          {enhancingItemId === item.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Wand2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 text-[var(--color-muted)] hover:text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer mt-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Numeric inputs */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 border-t border-[var(--color-hairline)]/60 text-xs">
                      {/* Qty */}
                      <div>
                        <label className="block text-[10px] text-[var(--color-muted)] mb-0.5">
                          Quantity
                        </label>
                        <input
                          type="number"
                          min="0.01"
                          step="any"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, "quantity", Number(e.target.value))}
                          className="w-full h-8 px-2 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)]"
                        />
                      </div>

                      {/* Unit */}
                      <div>
                        <label className="block text-[10px] text-[var(--color-muted)] mb-0.5">
                          Unit
                        </label>
                        <select
                          value={item.unit}
                          onChange={(e) => updateItem(item.id, "unit", e.target.value)}
                          className="w-full h-8 px-1.5 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)]"
                        >
                          <option value="Units">Units</option>
                          <option value="Hours">Hours</option>
                          <option value="Days">Days</option>
                          <option value="Months">Months</option>
                          <option value="Pcs">Pcs</option>
                          <option value="Kg">Kg</option>
                        </select>
                      </div>

                      {/* Unit Price */}
                      <div>
                        <label className="block text-[10px] text-[var(--color-muted)] mb-0.5">
                          Unit Price ({currency})
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={item.unit_price}
                          onChange={(e) => updateItem(item.id, "unit_price", Number(e.target.value))}
                          className="w-full h-8 px-2 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] font-medium"
                        />
                      </div>

                      {/* HSN/SAC */}
                      <div>
                        <label className="block text-[10px] text-[var(--color-muted)] mb-0.5">
                          HSN/SAC
                        </label>
                        <input
                          type="text"
                          value={item.sac_code || item.hsn_code || ""}
                          onChange={(e) => updateItem(item.id, "sac_code", e.target.value)}
                          placeholder="e.g. 9983"
                          className="w-full h-8 px-2 rounded border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-xs text-[var(--color-ink)] font-mono"
                        />
                      </div>

                      {/* Line Total */}
                      <div className="col-span-2 sm:col-span-1 flex flex-col justify-end text-right">
                        <span className="text-[10px] text-[var(--color-muted)] mb-0.5">Total</span>
                        <span className="text-xs font-bold text-[var(--color-ink)]">
                          {formatCurrency(lineTotal, currency)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Line Item Button */}
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-dashed border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 text-xs font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Line Item</span>
            </button>
          </div>

          {/* Card 4: Tax, Discount & Totals */}
          <div className="p-5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs space-y-4">
            <h3 className="text-xs font-semibold text-[var(--color-ink)] border-b border-[var(--color-hairline)] pb-2">
              Tax Regime & Adjustments
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* GST Type */}
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-1">
                  Tax Calculation Mode
                </label>
                <select
                  value={gstType}
                  onChange={(e) => setGstType(e.target.value as "cgst_sgst" | "igst")}
                  className="w-full h-8 px-2 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                >
                  <option value="cgst_sgst">Intra-State (CGST + SGST)</option>
                  <option value="igst">Inter-State / Export (IGST)</option>
                </select>
              </div>

              {/* Tax Rate % */}
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-1">
                  Total Tax Rate (%)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  />
                  <div className="flex gap-1 shrink-0">
                    {[0, 5, 12, 18].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setTaxRate(rate)}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                          taxRate === rate
                            ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                            : "bg-[var(--color-dash-bg)] text-[var(--color-muted)] border-[var(--color-hairline)]"
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Discount Amount */}
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-1">
                  Discount Amount ({currency})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={discountAmount}
                  onChange={(e) => setDiscountAmount(Number(e.target.value))}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          {/* Card 5: Bank Instructions & Terms */}
          <div className="p-5 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] shadow-xs space-y-4">
            <h3 className="text-xs font-semibold text-[var(--color-ink)] border-b border-[var(--color-hairline)] pb-2 flex items-center gap-2">
              <DollarSign className="w-3.5 h-3.5 text-[var(--color-primary)]" />
              <span>Payment Details & Terms</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Bank Name
                </label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="e.g. HDFC Bank, Chase"
                />
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Account Number
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-mono text-[var(--color-ink)]"
                  placeholder="Account Number / IBAN"
                />
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  IFSC / SWIFT / Routing Code
                </label>
                <input
                  type="text"
                  value={routingCode}
                  onChange={(e) => setRoutingCode(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs font-mono text-[var(--color-ink)]"
                  placeholder="e.g. HDFC0001234"
                />
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  UPI ID / PayPal / Payment Link
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full h-8 px-2.5 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="e.g. username@upi"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--color-hairline)]">
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Payment Terms
                </label>
                <textarea
                  rows={2}
                  value={terms}
                  onChange={(e) => setTerms(e.target.value)}
                  className="w-full px-2.5 py-1 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="Terms of payment..."
                />
              </div>
              <div>
                <label className="block text-[10px] font-medium text-[var(--color-muted)] mb-0.5">
                  Customer Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-2.5 py-1 rounded-md border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)]"
                  placeholder="Thank you note..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT / LIVE PRINTABLE INVOICE PREVIEW */}
        {/* ============================================================== */}
        <div
          className={`space-y-4 ${
            activeTab === "both"
              ? "lg:col-span-5"
              : activeTab === "form"
              ? "hidden"
              : "w-full max-w-4xl mx-auto"
          }`}
        >
          <div className="sticky top-6">
            <div className="flex items-center justify-between text-xs text-[var(--color-muted)] mb-2 px-1 print:hidden">
              <span className="font-medium flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                <span>Live Client Invoice Document</span>
              </span>
              <span className="text-[11px]">Synchronized in real-time</span>
            </div>

            {/* Printable Invoice Sheet */}
            <div
              id="invoice-preview-document"
              className="bg-white dark:bg-[#1a1e26] text-[var(--color-ink)] rounded-2xl border border-[var(--color-hairline)] shadow-xl p-6 sm:p-8 text-xs transition-all print:border-none print:shadow-none print:p-0 print:m-0"
            >
              {/* Header: Company Info + Tax Invoice Tag */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[var(--color-hairline)]">
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-[var(--color-ink)]">
                    {vendorName || "Your Business Name"}
                  </h1>
                  <div className="text-[11px] text-[var(--color-muted)] leading-relaxed mt-1 space-y-0.5">
                    {vendorAddress && <p className="whitespace-pre-line">{vendorAddress}</p>}
                    {vendorEmail && <p>Email: {vendorEmail}</p>}
                    {vendorPhone && <p>Phone: {vendorPhone}</p>}
                    {vendorTaxId && (
                      <p className="font-medium text-[var(--color-ink)]">
                        GSTIN / Tax ID: {vendorTaxId}
                      </p>
                    )}
                  </div>
                </div>

                <div className="sm:text-right space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-[var(--color-primary)]/10 text-[var(--color-primary)] border border-[var(--color-primary)]/20">
                    TAX INVOICE
                  </span>
                  <div className="text-lg font-mono font-bold text-[var(--color-ink)]">
                    {invoiceNumber}
                  </div>
                  {/* Status Pill */}
                  <div>
                    {status === "paid" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        Paid
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        Awaiting Payment
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-[var(--color-muted)] space-y-0.5 pt-1">
                    <p>
                      Date: <span className="font-medium text-[var(--color-ink)]">{formatDate(issueDate)}</span>
                    </p>
                    {dueDate && (
                      <p>
                        Due: <span className="font-medium text-[var(--color-ink)]">{formatDate(dueDate)}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bill To & Total Header */}
              <div className="py-4 border-b border-[var(--color-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    Billed To:
                  </span>
                  <h2 className="text-sm font-bold text-[var(--color-ink)] mt-0.5">
                    {customerName || "Customer Name"}
                  </h2>
                  {customerCompany && (
                    <p className="text-[11px] font-medium text-[var(--color-ink)]/80">
                      {customerCompany}
                    </p>
                  )}
                  <div className="text-[10px] text-[var(--color-muted)] mt-1 space-y-0.5 leading-relaxed">
                    {customerAddress && <p className="whitespace-pre-line">{customerAddress}</p>}
                    {customerEmail && <p>Email: {customerEmail}</p>}
                    {customerPhone && <p>Phone: {customerPhone}</p>}
                    {customerTaxId && (
                      <p className="font-medium text-[var(--color-ink)]">
                        GSTIN / Tax ID: {customerTaxId}
                      </p>
                    )}
                  </div>
                </div>

                <div className="sm:text-right flex flex-col justify-end">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    Amount Payable
                  </span>
                  <div className="text-2xl font-black text-[var(--color-ink)] mt-0.5">
                    {formatCurrency(grandTotal, currency)}
                  </div>
                </div>
              </div>

              {/* Line Items Table */}
              <div className="py-4 border-b border-[var(--color-hairline)] overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-[var(--color-hairline)] text-[var(--color-muted)] font-semibold">
                      <th className="py-2 pr-2">#</th>
                      <th className="py-2 pr-2">Item Description</th>
                      <th className="py-2 pr-2 text-center">HSN/SAC</th>
                      <th className="py-2 pr-2 text-center">Qty</th>
                      <th className="py-2 pr-2 text-right">Rate</th>
                      <th className="py-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-hairline)]/60">
                    {items.map((it, idx) => {
                      const amount =
                        (Number(it.quantity) || 0) *
                        (Number(it.unit_price) || 0) *
                        (1 - (Number(it.discount_percent) || 0) / 100);

                      return (
                        <tr key={it.id}>
                          <td className="py-2 pr-2 text-[var(--color-muted)] font-mono">{idx + 1}</td>
                          <td className="py-2 pr-2">
                            <p className="font-medium text-[var(--color-ink)]">
                              {it.description || "—"}
                            </p>
                          </td>
                          <td className="py-2 pr-2 text-center font-mono text-[10px] text-[var(--color-muted)]">
                            {it.sac_code || it.hsn_code || "—"}
                          </td>
                          <td className="py-2 pr-2 text-center text-[var(--color-ink)]">
                            {it.quantity} <span className="text-[10px] text-[var(--color-muted)]">{it.unit}</span>
                          </td>
                          <td className="py-2 pr-2 text-right text-[var(--color-ink)]">
                            {formatCurrency(Number(it.unit_price), currency)}
                          </td>
                          <td className="py-2 text-right font-semibold text-[var(--color-ink)]">
                            {formatCurrency(amount, currency)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals & Tax Breakdown */}
              <div className="py-4 border-b border-[var(--color-hairline)] flex flex-col items-end">
                <div className="w-full sm:w-64 space-y-1.5 text-[11px]">
                  <div className="flex justify-between text-[var(--color-muted)]">
                    <span>Subtotal:</span>
                    <span className="font-medium text-[var(--color-ink)]">
                      {formatCurrency(subtotal, currency)}
                    </span>
                  </div>

                  {Number(discountAmount) > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                      <span>Discount:</span>
                      <span className="font-medium">-{formatCurrency(discountAmount, currency)}</span>
                    </div>
                  )}

                  {/* Tax Breakdown */}
                  {Number(taxRate) > 0 && (
                    <>
                      {gstType === "cgst_sgst" ? (
                        <>
                          <div className="flex justify-between text-[var(--color-muted)]">
                            <span>CGST ({(taxRate / 2).toFixed(1)}%):</span>
                            <span>{formatCurrency(taxAmount / 2, currency)}</span>
                          </div>
                          <div className="flex justify-between text-[var(--color-muted)]">
                            <span>SGST ({(taxRate / 2).toFixed(1)}%):</span>
                            <span>{formatCurrency(taxAmount / 2, currency)}</span>
                          </div>
                        </>
                      ) : (
                        <div className="flex justify-between text-[var(--color-muted)]">
                          <span>IGST ({taxRate}%):</span>
                          <span>{formatCurrency(taxAmount, currency)}</span>
                        </div>
                      )}
                    </>
                  )}

                  <div className="pt-2 border-t border-[var(--color-hairline)] flex justify-between font-bold text-sm text-[var(--color-ink)]">
                    <span>Total Due:</span>
                    <span>{formatCurrency(grandTotal, currency)}</span>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              {(bankName || accountNumber || upiId) && (
                <div className="py-3 border-b border-[var(--color-hairline)]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)] block mb-1">
                    Bank & Payment Instructions
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-[var(--color-muted)]">
                    {bankName && (
                      <p>
                        Bank: <span className="font-medium text-[var(--color-ink)]">{bankName}</span>
                      </p>
                    )}
                    {accountNumber && (
                      <p>
                        A/C: <span className="font-mono font-medium text-[var(--color-ink)]">{accountNumber}</span>
                      </p>
                    )}
                    {routingCode && (
                      <p>
                        IFSC/SWIFT: <span className="font-mono font-medium text-[var(--color-ink)]">{routingCode}</span>
                      </p>
                    )}
                    {upiId && (
                      <p>
                        UPI/Pay: <span className="font-medium text-[var(--color-primary)]">{upiId}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Terms & Notes Footer */}
              {(terms || notes) && (
                <div className="pt-3 text-[10px] text-[var(--color-muted)] space-y-1">
                  {terms && (
                    <p>
                      <strong className="text-[var(--color-ink)] font-semibold">Terms:</strong> {terms}
                    </p>
                  )}
                  {notes && (
                    <p>
                      <strong className="text-[var(--color-ink)] font-semibold">Notes:</strong> {notes}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Line Item Generation Modal */}
      {showAiModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in"
          onClick={() => setShowAiModal(false)}
        >
          <div
            className="w-full max-w-md bg-[var(--color-surface-card)] rounded-2xl p-6 border border-[var(--color-hairline)] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--color-ink)] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-600" />
                <span>AI Invoice Assistant</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Describe what deliverables or services this invoice is for, and Gemini will automatically structure professional line items, quantities, and estimated pricing.
            </p>
            <textarea
              rows={3}
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="e.g. 3-page SaaS website redesign in Next.js with CMS integration, plus 2 months of maintenance"
              className="w-full px-3 py-2 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-dash-bg)] text-xs text-[var(--color-ink)] focus:outline-hidden focus:ring-1 focus:ring-[var(--color-primary)]"
            />
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAiModal(false)}
                className="px-3 py-1.5 rounded-lg border border-[var(--color-hairline)] text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAiGenerateItems}
                disabled={aiGenerating || !aiPrompt.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all cursor-pointer disabled:opacity-50"
              >
                {aiGenerating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Structuring Items...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Line Items</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
