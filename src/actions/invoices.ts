"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import type { ActionResult, Invoice, InvoiceStatus, QuoteItem } from "@/types";

export interface CreateInvoiceInput {
  customerId?: string;
  customerData?: {
    name: string;
    email?: string | null;
    phone?: string | null;
    company?: string | null;
    address?: string | null;
    tax_id?: string | null;
  };
  invoiceNumber?: string;
  status?: InvoiceStatus;
  issueDate?: string;
  dueDate?: string | null;
  currency?: string;
  gstType?: "cgst_sgst" | "igst" | string;
  taxRate?: number;
  discountAmount?: number;
  notes?: string | null;
  terms?: string | null;
  items: Array<{
    description: string;
    quantity: number;
    unit_price: number;
    discount_percent?: number;
    unit?: string;
    hsn_code?: string | null;
    sac_code?: string | null;
  }>;
}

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

/**
 * Create a new invoice directly with line items and customer association.
 */
export async function createInvoice(
  input: CreateInvoiceInput
): Promise<ActionResult<InvoiceWithDetails>> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  // Get user's organization
  const { data: membership, error: memErr } = await supabase
    .from("organization_members")
    .select("organization_id, organizations(id, name, quote_prefix, currency, next_quote_number)")
    .eq("user_id", user.id)
    .single();

  if (memErr || !membership) {
    return { success: false, error: "Organization not found" };
  }

  const orgId = membership.organization_id;
  const org = membership.organizations as unknown as {
    id: string;
    name: string;
    quote_prefix: string;
    currency: string;
    next_quote_number: number;
  };

  // 1. Resolve Customer ID
  let customerId = input.customerId;

  if (!customerId && input.customerData?.name) {
    // Check if customer with this email already exists in organization
    if (input.customerData.email) {
      const { data: existingCust } = await supabase
        .from("customers")
        .select("id")
        .eq("organization_id", orgId)
        .eq("email", input.customerData.email.trim().toLowerCase())
        .maybeSingle();

      if (existingCust) {
        customerId = existingCust.id;
      }
    }

    if (!customerId) {
      const { data: newCust, error: custErr } = await supabase
        .from("customers")
        .insert({
          organization_id: orgId,
          name: input.customerData.name.trim(),
          email: input.customerData.email?.trim() || null,
          phone: input.customerData.phone?.trim() || null,
          company: input.customerData.company?.trim() || null,
          address: input.customerData.address?.trim() || null,
          tax_id: input.customerData.tax_id?.trim() || null,
        })
        .select("id")
        .single();

      if (custErr || !newCust) {
        return { success: false, error: custErr?.message || "Failed to create customer" };
      }
      customerId = newCust.id;
    }
  }

  if (!customerId) {
    return { success: false, error: "Customer information is required" };
  }

  // 2. Calculate Item Totals
  const calculatedItems = (input.items && input.items.length > 0 ? input.items : [
    { description: "General Services", quantity: 1, unit_price: 0, discount_percent: 0 }
  ]).map((item, idx) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unit_price) || 0;
    const discount = Number(item.discount_percent) || 0;
    const lineTotal = qty * price * (1 - discount / 100);

    return {
      description: item.description.trim() || `Item ${idx + 1}`,
      quantity: qty,
      unit_price: price,
      discount_percent: discount,
      amount: Math.round(lineTotal * 100) / 100,
      sort_order: idx,
      unit: item.unit || "Units",
      hsn_code: item.hsn_code || null,
      sac_code: item.sac_code || null,
    };
  });

  const subtotal = Math.round(calculatedItems.reduce((acc, cur) => acc + cur.amount, 0) * 100) / 100;
  const discountAmount = Math.max(0, Math.round((Number(input.discountAmount) || 0) * 100) / 100);
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const taxRate = Math.max(0, Number(input.taxRate) || 0);
  const taxAmount = Math.round(discountedSubtotal * (taxRate / 100) * 100) / 100;
  const total = Math.round((discountedSubtotal + taxAmount) * 100) / 100;

  // 3. Invoice Number
  let invoiceNumber = input.invoiceNumber?.trim();
  if (!invoiceNumber) {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    invoiceNumber = `INV-${new Date().getFullYear()}-${randomSuffix}`;
  }

  const issueDate = input.issueDate || new Date().toISOString().split("T")[0];
  const dueDate = input.dueDate || null;
  const currency = input.currency || org?.currency || "INR";
  const gstType = input.gstType || "cgst_sgst";

  // 4. Create Backing Quote to hold items in quote_items table
  const viewToken = crypto.randomBytes(24).toString("hex");
  const quoteRef = `INV-REF-${Date.now().toString().slice(-6)}`;

  const { data: quote, error: quoteErr } = await supabase
    .from("quotes")
    .insert({
      organization_id: orgId,
      customer_id: customerId,
      quote_number: quoteRef,
      status: "accepted",
      issue_date: issueDate,
      expiry_date: dueDate,
      subtotal,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      discount_amount: discountAmount,
      total,
      notes: input.notes || null,
      terms: input.terms || null,
      currency,
      gst_type: gstType,
      view_token: viewToken,
    })
    .select()
    .single();

  if (quoteErr || !quote) {
    return { success: false, error: quoteErr?.message || "Failed to create quote backing record" };
  }

  // Insert quote items
  const itemsToInsert = calculatedItems.map((item) => ({
    ...item,
    quote_id: quote.id,
  }));

  const { error: itemsErr } = await supabase.from("quote_items").insert(itemsToInsert);
  if (itemsErr) {
    await supabase.from("quotes").delete().eq("id", quote.id);
    return { success: false, error: itemsErr.message };
  }

  // 5. Insert Invoice
  const { data: invoice, error: invErr } = await supabase
    .from("invoices")
    .insert({
      organization_id: orgId,
      customer_id: customerId,
      quote_id: quote.id,
      invoice_number: invoiceNumber,
      status: input.status || "unpaid",
      issue_date: issueDate,
      due_date: dueDate,
      subtotal,
      tax_rate: taxRate,
      tax_amount: taxAmount,
      discount_amount: discountAmount,
      total,
      notes: input.notes || null,
      terms: input.terms || null,
      gst_type: gstType,
      currency,
    })
    .select(`
      *,
      customer:customers(id, name, email, phone, company, address, tax_id),
      quote:quotes(id, quote_number, title)
    `)
    .single();

  if (invErr || !invoice) {
    return { success: false, error: invErr?.message || "Failed to record invoice" };
  }

  // 6. Link invoice_id back to quote
  await supabase.from("quotes").update({ invoice_id: invoice.id }).eq("id", quote.id);

  revalidatePath("/invoices");
  revalidatePath("/dashboard");
  revalidatePath("/quotes");
  revalidatePath(`/customers/${customerId}`);

  return {
    success: true,
    data: {
      ...(invoice as unknown as InvoiceWithDetails),
      items: calculatedItems as unknown as QuoteItem[],
    },
  };
}
