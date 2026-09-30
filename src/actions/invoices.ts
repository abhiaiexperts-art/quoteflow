"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { ActionResult, Invoice, InvoiceStatus, QuoteItem } from "@/types";

export interface InvoiceWithDetails extends Invoice {
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
    company?: string | null;
    address?: string | null;
    tax_id?: string | null;
  } | null;
  quote?: {
    id: string;
    quote_number: string;
    title?: string | null;
  } | null;
  items?: QuoteItem[];
}

export interface InvoicesFilter {
  status?: InvoiceStatus | "all";
  query?: string;
}

/**
 * Get all invoices for the authenticated user's organization with optional filters.
 */
export async function getInvoices(filters?: InvoicesFilter): Promise<ActionResult<InvoiceWithDetails[]>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  let queryBuilder = supabase
    .from("invoices")
    .select(`
      *,
      customer:customers(id, name, email, phone, company, address, tax_id),
      quote:quotes(id, quote_number, title)
    `)
    .order("created_at", { ascending: false });

  if (filters?.status && filters.status !== "all") {
    queryBuilder = queryBuilder.eq("status", filters.status);
  }

  const { data, error } = await queryBuilder;

  if (error) {
    return { success: false, error: error.message };
  }

  let invoices = (data as unknown as InvoiceWithDetails[]) || [];

  if (filters?.query && filters.query.trim()) {
    const q = filters.query.toLowerCase().trim();
    invoices = invoices.filter(
      (inv) =>
        inv.invoice_number.toLowerCase().includes(q) ||
        inv.customer?.name.toLowerCase().includes(q) ||
        inv.customer?.company?.toLowerCase().includes(q) ||
        inv.quote?.quote_number.toLowerCase().includes(q)
    );
  }

  return { success: true, data: invoices };
}

/**
 * Get a single invoice with full customer, quote, and item details.
 */
export async function getInvoice(id: string): Promise<ActionResult<InvoiceWithDetails>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  const { data: invoice, error } = await supabase
    .from("invoices")
    .select(`
      *,
      customer:customers(id, name, email, phone, company, address, tax_id),
      quote:quotes(id, quote_number, title)
    `)
    .eq("id", id)
    .single();

  if (error || !invoice) {
    return { success: false, error: "Invoice not found" };
  }

  let items: QuoteItem[] = [];
  if (invoice.quote_id) {
    const { data: quoteItems } = await supabase
      .from("quote_items")
      .select("*")
      .eq("quote_id", invoice.quote_id)
      .order("sort_order", { ascending: true });

    if (quoteItems) {
      items = quoteItems as QuoteItem[];
    }
  }

  return {
    success: true,
    data: {
      ...(invoice as unknown as InvoiceWithDetails),
      items,
    },
  };
}

/**
 * Update the status of an invoice (e.g. paid, unpaid, overdue, cancelled).
 */
export async function updateInvoiceStatus(
  id: string,
  status: InvoiceStatus
): Promise<ActionResult<Invoice>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  const { data, error } = await supabase
    .from("invoices")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/invoices");
  revalidatePath(`/invoices/${id}`);
  revalidatePath("/dashboard");

  return { success: true, data: data as Invoice };
}

/**
 * Delete an invoice and unlink from quote if associated.
 */
export async function deleteInvoice(id: string): Promise<ActionResult<null>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  // Find invoice to see if it links to a quote
  const { data: inv } = await supabase
    .from("invoices")
    .select("quote_id")
    .eq("id", id)
    .single();

  if (inv?.quote_id) {
    await supabase
      .from("quotes")
      .update({ invoice_id: null })
      .eq("id", inv.quote_id);
  }

  const { error } = await supabase.from("invoices").delete().eq("id", id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/invoices");
  revalidatePath("/dashboard");
  if (inv?.quote_id) {
    revalidatePath(`/quotes/${inv.quote_id}`);
  }

  return { success: true, data: null };
}
