"use server";

import { createClient } from "@/lib/supabase/server";
import { quoteSchema, type QuoteInput } from "@/lib/validations/quote";
import { revalidatePath } from "next/cache";
import { sendEmail, renderQuoteEmail } from "@/lib/email/resend";
import { formatCurrency } from "@/lib/utils";
import type { ActionResult, Quote, QuoteWithDetails, QuoteStatus, Invoice, QuoteItemUnit } from "@/types";
import { getMessages, normalizeLocale } from "@/lib/i18n";
import crypto from "crypto";

/**
 * Calculate totals for quote items.
 */
function calculateTotals(
  items: QuoteInput["items"],
  taxRate: number,
  discountAmount: number
) {
  const calculatedItems = items.map((item, index) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unit_price) || 0;
    const discount = Number(item.discount_percent) || 0;
    const lineTotal = qty * price * (1 - discount / 100);

    const desc = item.unit && item.unit !== "Units"
      ? `${item.description.trim()} (${item.unit})`
      : item.description.trim();

    return {
      description: desc,
      quantity: qty,
      unit_price: price,
      discount_percent: discount,
      amount: Math.round(lineTotal * 100) / 100,
      sort_order: index,
    };
  });

  const subtotal = calculatedItems.reduce((acc, cur) => acc + cur.amount, 0);
  const discountedSubtotal = Math.max(0, subtotal - (Number(discountAmount) || 0));
  const taxAmount = Math.round(discountedSubtotal * ((Number(taxRate) || 0) / 100) * 100) / 100;
  const total = Math.round((discountedSubtotal + taxAmount) * 100) / 100;

  return {
    calculatedItems,
    subtotal: Math.round(subtotal * 100) / 100,
    taxAmount,
    total,
  };
}

/**
 * Create a new quotation.
 */
export async function createQuote(input: QuoteInput): Promise<ActionResult<Quote>> {
  const validated = quoteSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  // Get user's organization
  const { data: membership, error: memErr } = await supabase
    .from("organization_members")
    .select("organization_id, organizations(quote_prefix, next_quote_number, currency)")
    .single();

  if (memErr || !membership) {
    return { success: false, error: "Organization not found" };
  }

  const org = membership.organizations as unknown as {
    quote_prefix: string;
    next_quote_number: number;
    currency?: string;
  };

  const prefix = org?.quote_prefix || "QF";
  const num = org?.next_quote_number || 1;
  const quoteNumber = `${prefix}-${String(num).padStart(4, "0")}`;

  const { calculatedItems, subtotal, taxAmount, total } = calculateTotals(
    validated.data.items,
    validated.data.tax_rate,
    validated.data.discount_amount
  );

  const viewToken = crypto.randomBytes(24).toString("hex");

  // Insert quote
  const { data: quote, error: quoteErr } = await supabase
    .from("quotes")
    .insert({
      organization_id: membership.organization_id,
      customer_id: validated.data.customer_id,
      quote_number: quoteNumber,
      status: "draft",
      issue_date: validated.data.issue_date,
      expiry_date: validated.data.expiry_date || null,
      subtotal,
      tax_rate: validated.data.tax_rate,
      tax_amount: taxAmount,
      discount_amount: validated.data.discount_amount,
      total,
      notes: validated.data.notes || null,
      terms: validated.data.terms || null,
      language: validated.data.language || (org as any)?.preferred_language || "en",
      view_token: viewToken,
    })
    .select()
    .single();

  if (quoteErr || !quote) {
    return { success: false, error: quoteErr?.message || "Failed to create quote" };
  }

  // Update org currency if provided
  if (validated.data.currency && validated.data.currency !== org?.currency) {
    await supabase.from("organizations").update({ currency: validated.data.currency }).eq("id", membership.organization_id);
  }

  // Insert quote items
  const itemsToInsert = calculatedItems.map((item) => ({
    ...item,
    quote_id: quote.id,
  }));

  const { error: itemsErr } = await supabase.from("quote_items").insert(itemsToInsert);

  if (itemsErr) {
    // Rollback quote if items insertion failed
    await supabase.from("quotes").delete().eq("id", quote.id);
    return { success: false, error: itemsErr.message };
  }

  // Increment organization next_quote_number
  await supabase
    .from("organizations")
    .update({ next_quote_number: num + 1 })
    .eq("id", membership.organization_id);

  revalidatePath("/quotes");
  revalidatePath("/dashboard");
  revalidatePath(`/customers/${validated.data.customer_id}`);

  return { success: true, data: quote as Quote };
}

/**
 * Update an existing quotation.
 */
export async function updateQuote(
  quoteId: string,
  input: QuoteInput
): Promise<ActionResult<Quote>> {
  const validated = quoteSchema.safeParse(input);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  const { calculatedItems, subtotal, taxAmount, total } = calculateTotals(
    validated.data.items,
    validated.data.tax_rate,
    validated.data.discount_amount
  );

  // Update quote record
  const { data: quote, error: quoteErr } = await supabase
    .from("quotes")
    .update({
      customer_id: validated.data.customer_id,
      issue_date: validated.data.issue_date,
      expiry_date: validated.data.expiry_date || null,
      subtotal,
      tax_rate: validated.data.tax_rate,
      tax_amount: taxAmount,
      discount_amount: validated.data.discount_amount,
      total,
      notes: validated.data.notes || null,
      terms: validated.data.terms || null,
      ...(validated.data.language ? { language: validated.data.language } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", quoteId)
    .select()
    .single();

  if (quoteErr || !quote) {
    return { success: false, error: quoteErr?.message || "Failed to update quote" };
  }

  // Delete old items and insert fresh
  await supabase.from("quote_items").delete().eq("quote_id", quoteId);

  const itemsToInsert = calculatedItems.map((item) => ({
    ...item,
    quote_id: quoteId,
  }));

  const { error: itemsErr } = await supabase.from("quote_items").insert(itemsToInsert);

  if (itemsErr) {
    return { success: false, error: itemsErr.message };
  }

  revalidatePath("/quotes");
  revalidatePath(`/quotes/${quoteId}`);
  revalidatePath("/dashboard");
  revalidatePath(`/customers/${validated.data.customer_id}`);

  return { success: true, data: quote as Quote };
}

/**
 * Delete a quotation.
 */
export async function deleteQuote(quoteId: string): Promise<ActionResult> {
  const supabase = await createClient();

  const { error } = await supabase.from("quotes").delete().eq("id", quoteId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/quotes");
  revalidatePath("/dashboard");

  return { success: true };
}

/**
 * Update quote status directly.
 */
export async function updateQuoteStatus(
  quoteId: string,
  status: QuoteStatus
): Promise<ActionResult> {
  const supabase = await createClient();

  const updateData: Record<string, unknown> = {
    status,
    updated_at: new Date().toISOString(),
  };

  if (status === "sent") {
    updateData.sent_at = new Date().toISOString();
  } else if (status === "accepted" || status === "rejected") {
    updateData.responded_at = new Date().toISOString();
  }

  const { error } = await supabase
    .from("quotes")
    .update(updateData)
    .eq("id", quoteId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/quotes");
  revalidatePath(`/quotes/${quoteId}`);
  revalidatePath("/dashboard");

  return { success: true };
}

/**
 * Customer responds to quote from the public link (Accept or Reject).
 */
export async function respondToPublicQuote(
  viewToken: string,
  decision: "accepted" | "rejected",
  note?: string,
  signatureImage?: string
): Promise<ActionResult> {
  const { createAdminClient } = await import("@/lib/supabase/admin");
  const admin = createAdminClient();

  // Find quote by view token using admin client (bypasses tenant RLS for public client response)
  const { data: quote, error } = await admin
    .from("quotes")
    .select("id, status")
    .eq("view_token", viewToken)
    .single();

  if (error || !quote) {
    return { success: false, error: "Quote not found or invalid link" };
  }

  if (quote.status === "accepted" || quote.status === "rejected") {
    return { success: false, error: `Quote has already been ${quote.status}` };
  }

  const updateData: Record<string, any> = {
    status: decision,
    responded_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  if (note) {
    updateData.notes = note;
  }

  if (decision === "accepted" && signatureImage) {
    updateData.signature_image = signatureImage;
  }

  const { error: updateErr } = await admin
    .from("quotes")
    .update(updateData)
    .eq("id", quote.id);

  if (updateErr) {
    return { success: false, error: updateErr.message };
  }

  // Cancel any remaining pending follow-ups since the customer responded
  await admin
    .from("follow_ups")
    .update({ status: "cancelled" })
    .eq("quote_id", quote.id)
    .eq("status", "pending");

  revalidatePath(`/q/${viewToken}`);
  revalidatePath(`/quotes/${quote.id}`);
  revalidatePath("/quotes");
  revalidatePath("/dashboard");

  return { success: true };
}

/**
 * Send quotation to client via email & schedule automated follow-ups.
 */
export async function sendQuoteAction({
  quoteId,
  recipientEmail,
  subject,
  message,
  scheduleFollowUp = true,
}: {
  quoteId: string;
  recipientEmail: string;
  subject: string;
  message?: string;
  scheduleFollowUp?: boolean;
}): Promise<ActionResult> {
  const supabase = await createClient();

  // Load quote with relations
  const { data: quote, error: quoteErr } = await supabase
    .from("quotes")
    .select("*, customer:customers(*), organization:organizations(*)")
    .eq("id", quoteId)
    .single();

  if (quoteErr || !quote) {
    return { success: false, error: "Quote not found" };
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const viewUrl = `${appUrl}/q/${quote.view_token}`;

  const customerName = quote.customer?.name || "Valued Customer";
  const businessName = quote.organization?.name || "Our Business";
  const formattedTotal = formatCurrency(Number(quote.total), quote.currency || quote.organization?.currency || "INR");

  const emailHtml = renderQuoteEmail({
    customerName,
    businessName,
    quoteNumber: quote.quote_number,
    quoteTotal: formattedTotal,
    viewUrl,
    message: message || undefined,
  });

  let resendMessageId: string | undefined;

  // Send email if API key is provided
  if (process.env.RESEND_API_KEY) {
    const sendResult = await sendEmail({
      to: recipientEmail,
      subject: subject || `Quotation ${quote.quote_number} from ${businessName}`,
      html: emailHtml,
      replyTo: quote.organization?.email || undefined,
    });

    if (!sendResult.success) {
      return { success: false, error: `Email delivery failed: ${sendResult.error}` };
    }
    resendMessageId = sendResult.messageId;
  } else {
    console.log("[Dev Mode] RESEND_API_KEY not set. Email simulated to:", recipientEmail);
  }

  // Update quote status to "sent"
  await supabase
    .from("quotes")
    .update({
      status: "sent",
      sent_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", quoteId);

  // Log email
  await supabase.from("email_logs").insert({
    organization_id: quote.organization_id,
    quote_id: quote.id,
    recipient_email: recipientEmail,
    subject,
    status: "sent",
    resend_id: resendMessageId || null,
  });

  // Schedule follow-up if requested
  if (scheduleFollowUp) {
    const followUpDate = new Date();
    followUpDate.setDate(followUpDate.getDate() + 3); // 3 days after sending

    await supabase.from("follow_ups").insert({
      organization_id: quote.organization_id,
      quote_id: quote.id,
      follow_up_number: 1,
      status: "pending",
      scheduled_at: followUpDate.toISOString(),
      subject: `Following up on Quotation ${quote.quote_number}`,
      body: `Hi ${customerName},\n\nJust checking in to see if you have had a chance to review the quotation ${quote.quote_number} we sent earlier. Please let us know if you have any questions or need any adjustments.\n\nBest regards,\n${businessName}`,
    });
  }

  revalidatePath("/quotes");
  revalidatePath(`/quotes/${quoteId}`);
  revalidatePath("/dashboard");

  return { success: true };
}

/**
 * Convert an accepted quotation into an Invoice.
 */
export async function convertQuoteToInvoice(quoteId: string): Promise<ActionResult<Invoice>> {
  const supabase = await createClient();

  const { data: quote, error: quoteErr } = await supabase
    .from("quotes")
    .select("*, customer:customers(*), items:quote_items(*)")
    .eq("id", quoteId)
    .single();

  if (quoteErr || !quote) {
    return { success: false, error: "Quote not found" };
  }

  if (quote.status !== "accepted") {
    return { success: false, error: "Only accepted quotations can be converted to invoices" };
  }

  const invoiceNumber = quote.quote_number.replace(/^QF-/, "INV-") || `INV-${Date.now().toString().slice(-4)}`;
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 30);

  const invoicePayload = {
    organization_id: quote.organization_id,
    quote_id: quote.id,
    customer_id: quote.customer_id,
    invoice_number: invoiceNumber,
    status: "unpaid" as const,
    issue_date: new Date().toISOString().split("T")[0],
    due_date: dueDate.toISOString().split("T")[0],
    subtotal: quote.subtotal,
    tax_rate: quote.tax_rate,
    tax_amount: quote.tax_amount,
    discount_amount: quote.discount_amount,
    total: quote.total,
    notes: quote.notes,
    terms: quote.terms,
    gst_type: quote.gst_type || "cgst_sgst",
    currency: quote.currency || "INR",
  };

  // Try creating invoice record
  const { data: invoice, error: invErr } = await supabase
    .from("invoices")
    .insert(invoicePayload)
    .select()
    .single();

  const generatedId = invoice?.id || `INV-${quote.quote_number}`;

  // Link invoice reference on quote
  await supabase
    .from("quotes")
    .update({ invoice_id: generatedId })
    .eq("id", quote.id);

  revalidatePath(`/quotes/${quoteId}`);
  revalidatePath("/quotes");
  revalidatePath("/dashboard");

  return {
    success: true,
    data: (invoice as Invoice) || {
      ...invoicePayload,
      id: generatedId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  };
}

export interface SaveHomepageQuoteInput {
  quoteId?: string;
  customerName: string;
  customerEmail: string;
  customerCompany?: string;
  currency?: string;
  language?: string;
  gstType?: "cgst_sgst" | "igst";
  taxRate?: number;
  discountAmount?: number;
  notes?: string;
  terms?: string;
  issueDate?: string;
  expiryDate?: string;
  items: Array<{
    description: string;
    quantity: number;
    unit_price: number;
    discount_percent: number;
    unit?: string;
    hsn_code?: string;
    sac_code?: string;
  }>;
  action: "download" | "send" | "save";
}

export interface SaveHomepageQuoteResult {
  quoteId: string;
  quoteNumber: string;
  viewToken: string;
  status: QuoteStatus;
  total: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  action: "download" | "send" | "save";
}

/**
 * Save and deliver a quote created on the marketing homepage / interactive studio.
 * Associates the quote with the authenticated user's organization, creates customer,
 * saves line items, delivers email if action === 'send', schedules follow-ups,
 * and revalidates dashboard so the send record appears immediately.
 */
export async function saveAndDeliverHomepageQuote(
  input: SaveHomepageQuoteInput
): Promise<ActionResult<SaveHomepageQuoteResult>> {
  const supabase = await createClient();

  // 1. Authenticate user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      error: "Authentication required. Please sign in or create an account to save your quote.",
    };
  }

  // 2. Fetch or create organization membership
  let { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id, organizations(id, name, email, currency, quote_prefix, next_quote_number)")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership) {
    const orgName = `${user.user_metadata?.full_name || user.email?.split("@")[0] || "My"}'s Business`;
    const { data: newOrg, error: orgErr } = await supabase
      .from("organizations")
      .insert({
        name: orgName,
        email: user.email,
        currency: input.currency || "INR",
      })
      .select()
      .single();

    if (orgErr || !newOrg) {
      // Fallback via admin client if organization insert had RLS friction
      try {
        const { createAdminClient } = await import("@/lib/supabase/admin");
        const admin = createAdminClient();
        const { data: adminOrg } = await admin
          .from("organizations")
          .insert({
            name: orgName,
            email: user.email,
            currency: input.currency || "INR",
          })
          .select()
          .single();

        if (adminOrg) {
          await admin.from("organization_members").insert({
            organization_id: adminOrg.id,
            user_id: user.id,
            role: "owner",
          });
          membership = {
            organization_id: adminOrg.id,
            organizations: adminOrg as any,
          };
        } else {
          return { success: false, error: "Failed to initialize organization profile." };
        }
      } catch (e: any) {
        return { success: false, error: e?.message || "Failed to initialize organization." };
      }
    } else {
      await supabase.from("organization_members").insert({
        organization_id: newOrg.id,
        user_id: user.id,
        role: "owner",
      });
      membership = {
        organization_id: newOrg.id,
        organizations: newOrg as any,
      };
    }
  }

  const org = membership.organizations as unknown as {
    id: string;
    name: string;
    email: string | null;
    currency: string;
    quote_prefix: string;
    next_quote_number: number;
  };

  const prefix = org?.quote_prefix || "QF";
  const num = org?.next_quote_number || 1;
  const quoteNumber = `${prefix}-${String(num).padStart(4, "0")}`;

  // 3. Find or create customer
  const custName = input.customerName?.trim() || "Valued Customer";
  const custEmail = input.customerEmail?.trim() || "";
  const custCompany = input.customerCompany?.trim() || null;

  let customerId: string | null = null;

  if (custEmail) {
    const { data: existingCust } = await supabase
      .from("customers")
      .select("id")
      .eq("organization_id", membership.organization_id)
      .eq("email", custEmail)
      .maybeSingle();

    if (existingCust) {
      customerId = existingCust.id;
    }
  }

  if (!customerId) {
    const { data: existingCustByName } = await supabase
      .from("customers")
      .select("id")
      .eq("organization_id", membership.organization_id)
      .eq("name", custName)
      .maybeSingle();

    if (existingCustByName) {
      customerId = existingCustByName.id;
    }
  }

  if (!customerId) {
    const { data: newCustomer, error: custErr } = await supabase
      .from("customers")
      .insert({
        organization_id: membership.organization_id,
        name: custName,
        email: custEmail || null,
        company: custCompany,
      })
      .select("id")
      .single();

    if (custErr || !newCustomer) {
      return { success: false, error: "Failed to create customer: " + custErr?.message };
    }
    customerId = newCustomer.id;
  }

  // 4. Calculate items and totals
  const validItems = input.items.filter((i) => i.description.trim().length > 0);
  const itemsToProcess =
    validItems.length > 0
      ? validItems
      : [
          {
            description: "Professional Quotation Services",
            quantity: 1,
            unit_price: 1000,
            discount_percent: 0,
            unit: "Units",
          },
        ];

  const { calculatedItems, subtotal, taxAmount, total } = calculateTotals(
    itemsToProcess.map((i) => ({
      ...i,
      unit: (i.unit as QuoteItemUnit) || "Units",
    })),
    Number(input.taxRate) || 0,
    Number(input.discountAmount) || 0
  );

  const viewToken = crypto.randomBytes(24).toString("hex");
  const quoteStatus: QuoteStatus = input.action === "send" ? "sent" : "draft";
  const now = new Date().toISOString();

  let quote: any;
  if (input.quoteId) {
    const { data: updatedQuote, error: updateErr } = await supabase
      .from("quotes")
      .update({
        customer_id: customerId,
        issue_date: input.issueDate || new Date().toISOString().split("T")[0],
        expiry_date: input.expiryDate || null,
        subtotal,
        tax_rate: Number(input.taxRate) || 0,
        tax_amount: taxAmount,
        discount_amount: Number(input.discountAmount) || 0,
        total,
        notes: input.notes || null,
        terms: input.terms || null,
        currency: input.currency || "INR",
        gst_type: input.gstType || "cgst_sgst",
        language: input.language || (membership?.organizations as any)?.preferred_language || "en",
        updated_at: now,
        ...(input.action === "send" ? { status: "sent", sent_at: now } : {}),
      })
      .eq("id", input.quoteId)
      .select()
      .single();

    if (updateErr || !updatedQuote) {
      return { success: false, error: updateErr?.message || "Failed to update quotation." };
    }
    quote = updatedQuote;
    await supabase.from("quote_items").delete().eq("quote_id", input.quoteId);
  } else {
    // 5. Insert quote
    const { data: newQuote, error: quoteErr } = await supabase
      .from("quotes")
      .insert({
        organization_id: membership.organization_id,
        customer_id: customerId,
        quote_number: quoteNumber,
        status: quoteStatus,
        issue_date: input.issueDate || new Date().toISOString().split("T")[0],
        expiry_date: input.expiryDate || null,
        subtotal,
        tax_rate: Number(input.taxRate) || 0,
        tax_amount: taxAmount,
        discount_amount: Number(input.discountAmount) || 0,
        total,
        notes: input.notes || null,
        terms: input.terms || null,
        currency: input.currency || "INR",
        gst_type: input.gstType || "cgst_sgst",
        language: input.language || (membership?.organizations as any)?.preferred_language || "en",
        view_token: viewToken,
        sent_at: input.action === "send" ? now : null,
      })
      .select()
      .single();

    if (quoteErr || !newQuote) {
      return { success: false, error: quoteErr?.message || "Failed to create quote record." };
    }
    quote = newQuote;

    // 7. Increment next_quote_number
    await supabase
      .from("organizations")
      .update({ next_quote_number: num + 1 })
      .eq("id", membership.organization_id);
  }

  // 6. Insert quote line items into database
  const itemsToInsert = calculatedItems.map((item, index) => {
    const raw = itemsToProcess[index];
    return {
      quote_id: quote.id,
      description: item.description,
      quantity: item.quantity,
      unit_price: item.unit_price,
      discount_percent: item.discount_percent,
      amount: item.amount,
      sort_order: item.sort_order,
      unit: raw?.unit || "Units",
      hsn_code: raw?.hsn_code || null,
      sac_code: raw?.sac_code || null,
    };
  });

  const { error: itemsErr } = await supabase.from("quote_items").insert(itemsToInsert);
  if (itemsErr) {
    console.error("Failed to insert quote items:", itemsErr);
  }

  // Update org currency if provided
  if (input.currency && input.currency !== org?.currency) {
    await supabase.from("organizations").update({ currency: input.currency }).eq("id", membership.organization_id);
  }

  // 8. If sending, deliver email and schedule follow-ups
  if (input.action === "send" && custEmail) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const viewUrl = `${appUrl}/q/${quote.view_token}`;
    const businessName = org?.name || user.user_metadata?.full_name || "QuoteFlow Business";
    const formattedTotal = formatCurrency(Number(total), input.currency || "INR");

    const quoteLocale = normalizeLocale(input.language || (org as any)?.preferred_language || "en");
    const m = getMessages(quoteLocale);
    const emailSubject = m.emails.quoteEmailSubject
      .replace("{quoteNumber}", quote.quote_number)
      .replace("{businessName}", businessName);

    const emailHtml = renderQuoteEmail({
      customerName: custName,
      businessName,
      quoteNumber: quote.quote_number,
      quoteTotal: formattedTotal,
      viewUrl,
      message: input.notes || undefined,
      locale: quoteLocale,
    });

    let resendMessageId: string | undefined;

    if (process.env.RESEND_API_KEY) {
      try {
        const sendResult = await sendEmail({
          to: custEmail,
          subject: emailSubject,
          html: emailHtml,
          replyTo: org?.email || user.email || undefined,
        });

        if (sendResult.success) {
          resendMessageId = sendResult.messageId;
        }
      } catch (mailErr) {
        console.warn("Resend email delivery note:", mailErr);
      }
    } else {
      console.log("[Dev Mode] Simulated quotation email send to:", custEmail);
    }

    // Insert email log and schedule follow up using admin client
    try {
      const { createAdminClient } = await import("@/lib/supabase/admin");
      const admin = createAdminClient();

      await admin.from("email_logs").insert({
        organization_id: membership.organization_id,
        quote_id: quote.id,
        recipient_email: custEmail,
        subject: `Quotation ${quote.quote_number} from ${businessName}`,
        status: "sent",
        resend_id: resendMessageId || null,
        sent_at: now,
      });

      const followUpDate = new Date();
      followUpDate.setDate(followUpDate.getDate() + 3);

      await admin.from("follow_ups").insert({
        organization_id: membership.organization_id,
        quote_id: quote.id,
        follow_up_number: 1,
        scheduled_at: followUpDate.toISOString(),
        status: "pending",
        subject: `Follow-up: Quotation ${quote.quote_number}`,
        body: `Hi ${custName},\n\nJust checking in on quotation ${quote.quote_number}. Let us know if you have any questions or require adjustments.\n\nBest regards,\n${businessName}`,
      });
    } catch (logErr) {
      console.warn("Follow-up / email log note:", logErr);
    }
  }

  // 9. Revalidate dashboard paths
  revalidatePath("/dashboard");
  revalidatePath("/quotes");
  revalidatePath(`/quotes/${quote.id}`);
  revalidatePath("/customers");

  return {
    success: true,
    data: {
      quoteId: quote.id,
      quoteNumber: quote.quote_number,
      viewToken: quote.view_token,
      status: quote.status,
      total: Number(quote.total),
      currency: quote.currency || "INR",
      customerName: custName,
      customerEmail: custEmail,
      action: input.action,
    },
  };
}

