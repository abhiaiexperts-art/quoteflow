"use client";

import { QuoteMaker } from "./quote-maker";
import type { Customer, QuoteWithDetails, Organization } from "@/types";

interface Props {
  customers: Customer[];
  organization: Organization | null;
  initialQuote?: QuoteWithDetails | null;
  defaultCustomerId?: string;
}

export function QuoteForm({
  customers,
  organization,
  initialQuote,
  defaultCustomerId,
}: Props) {
  const defaultCust = customers.find(
    (c) => c.id === (initialQuote?.customer_id || defaultCustomerId)
  );

  return (
    <QuoteMaker
      isDashboard={true}
      customers={customers}
      organization={organization}
      initialData={
        initialQuote
          ? {
              id: initialQuote.id,
              customerName: initialQuote.customer?.name || defaultCust?.name || "",
              customerEmail: initialQuote.customer?.email || defaultCust?.email || "",
              customerCompany: initialQuote.customer?.company || defaultCust?.company || "",
              vendorName: organization?.name || "Your Studio / Agency",
              currency: initialQuote.currency || organization?.currency || "INR",
              gstType: (initialQuote.gst_type as "cgst_sgst" | "igst") || "cgst_sgst",
              taxRate: Number(initialQuote.tax_rate) || 18,
              discountAmount: Number(initialQuote.discount_amount) || 0,
              issueDate: initialQuote.issue_date,
              expiryDate: initialQuote.expiry_date || undefined,
              notes: initialQuote.notes || undefined,
              terms: initialQuote.terms || undefined,
              items: initialQuote.items?.map((it, idx) => ({
                id: it.id || `item-${idx}`,
                description: it.description,
                quantity: Number(it.quantity) || 1,
                unit: (it.unit as any) || "Units",
                unit_price: Number(it.unit_price) || 0,
                discount_percent: Number(it.discount_percent) || 0,
                hsn_code: it.hsn_code || undefined,
                sac_code: it.sac_code || undefined,
              })),
            }
          : defaultCust
          ? {
              customerName: defaultCust.name,
              customerEmail: defaultCust.email || "",
              customerCompany: defaultCust.company || "",
              vendorName: organization?.name || "Your Studio / Agency",
              currency: organization?.currency || "INR",
            }
          : {
              vendorName: organization?.name || "Your Studio / Agency",
              currency: organization?.currency || "INR",
            }
      }
    />
  );
}
