import { createClient } from "@/lib/supabase/server";
import { InvoiceMaker } from "@/components/invoices/invoice-maker";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import type { Customer, Organization } from "@/types";

export const metadata: Metadata = {
  title: "Create Invoice | QuoteFlow",
  description: "Generate and customize a new tax invoice with live two-way preview, line items, and automated tax calculations.",
};

interface Props {
  searchParams: Promise<{ customerId?: string }>;
}

export default async function NewInvoicePage({ searchParams }: Props) {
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
            href="/invoices"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Invoices
          </Link>
          <h1 className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">
            Invoice Generator
          </h1>
          <p className="text-xs text-[var(--color-muted)] mt-0.5">
            Create, customize, calculate, and dispatch professional tax invoices with real-time preview and AI line item drafting.
          </p>
        </div>
      </div>

      <InvoiceMaker
        isDashboard={true}
        customers={customers}
        organization={organization}
        initialData={
          defaultCustomer
            ? {
                customerName: defaultCustomer.name,
                customerEmail: defaultCustomer.email || "",
                customerPhone: defaultCustomer.phone || "",
                customerCompany: defaultCustomer.company || "",
                customerAddress: defaultCustomer.address || "",
                customerTaxId: (defaultCustomer as any).tax_id || "",
                vendorName: organization?.name,
                vendorEmail: organization?.email || "",
                vendorPhone: organization?.phone || "",
                vendorAddress: organization?.address || "",
                vendorTaxId: organization?.tax_id || "",
                currency: organization?.currency || "INR",
              }
            : {
                vendorName: organization?.name,
                vendorEmail: organization?.email || "",
                vendorPhone: organization?.phone || "",
                vendorAddress: organization?.address || "",
                vendorTaxId: organization?.tax_id || "",
                currency: organization?.currency || "INR",
              }
        }
      />
    </div>
  );
}
