import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import type { Customer, Organization } from "@/types";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: quote } = await supabase
    .from("quotes")
    .select("quote_number")
    .eq("id", id)
    .single();

  return {
    title: quote?.quote_number ? `Edit ${quote.quote_number} | QuoteFlow` : "Edit Quote",
  };
}

export default async function EditQuotePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const [quoteRes, itemsRes, customersRes, memberRes] = await Promise.all([
    supabase.from("quotes").select("*, customer:customers(*)").eq("id", id).single(),
    supabase.from("quote_items").select("*").eq("quote_id", id).order("sort_order"),
    supabase.from("customers").select("*").order("name"),
    supabase.from("organization_members").select("organizations(*)").single(),
  ]);

  if (quoteRes.error || !quoteRes.data) {
    notFound();
  }

  const quote = quoteRes.data;
  const customers = (customersRes.data as Customer[]) ?? [];
  const organization = (memberRes.data?.organizations as unknown as Organization) ?? null;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href={`/quotes/${id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Quote
          </Link>
          <h1 className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">
            Edit Quotation {quote.quote_number}
          </h1>
          <p className="text-xs text-[var(--color-muted)] mt-0.5">
            Modify quotation details, line items, and pricing with live two-way sync
          </p>
        </div>
      </div>

      <QuoteMaker
        isDashboard={true}
        customers={customers}
        organization={organization}
        initialData={{
          id: quote.id,
          customerName: quote.customer?.name || "",
          customerEmail: quote.customer?.email || "",
          customerCompany: quote.customer?.company || "",
          vendorName: organization?.name || "Your Studio / Agency",
          currency: quote.currency || organization?.currency || "INR",
          gstType: (quote.gst_type as "cgst_sgst" | "igst") || "cgst_sgst",
          taxRate: Number(quote.tax_rate) || 18,
          discountAmount: Number(quote.discount_amount) || 0,
          issueDate: quote.issue_date,
          expiryDate: quote.expiry_date || undefined,
          notes: quote.notes || undefined,
          terms: quote.terms || undefined,
          items: itemsRes.data?.map((it: any) => ({
            id: it.id,
            description: it.description,
            quantity: Number(it.quantity) || 1,
            unit: it.unit || "Units",
            unit_price: Number(it.unit_price) || 0,
            discount_percent: Number(it.discount_percent) || 0,
            hsn_code: it.hsn_code || undefined,
            sac_code: it.sac_code || undefined,
          })),
        }}
      />
    </div>
  );
}
