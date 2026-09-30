import { createClient } from "@/lib/supabase/server";
import { QuoteMaker } from "@/components/quotes/quote-maker";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import type { Customer, Organization } from "@/types";

export const metadata: Metadata = {
  title: "New Quote | QuoteFlow",
};

interface Props {
  searchParams: Promise<{ customerId?: string }>;
}

export default async function NewQuotePage({ searchParams }: Props) {
  const { customerId } = await searchParams;
  const supabase = await createClient();

  const [customersRes, memberRes] = await Promise.all([
    supabase.from("customers").select("*").order("name", { ascending: true }),
    supabase.from("organization_members").select("organizations(*)").single(),
  ]);

  const customers = (customersRes.data as Customer[]) ?? [];
  const organization = (memberRes.data?.organizations as unknown as Organization) ?? null;
  const defaultCustomer = customers.find((c) => c.id === customerId);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/quotes"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Quotes
          </Link>
          <h1 className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">
            Create Quotation
          </h1>
          <p className="text-xs text-[var(--color-muted)] mt-0.5">
            Draft a new proposal with live two-way sync preview, line items, GST breakdown, and AI assistance
          </p>
        </div>
      </div>

      <QuoteMaker
        isDashboard={true}
        customers={customers}
        organization={organization}
        initialData={
          defaultCustomer
            ? {
                customerName: defaultCustomer.name,
                customerEmail: defaultCustomer.email || "",
                customerCompany: defaultCustomer.company || "",
                vendorName: organization?.name,
                currency: organization?.currency || "INR",
              }
            : {
                vendorName: organization?.name,
                currency: organization?.currency || "INR",
              }
        }
      />
    </div>
  );
}
