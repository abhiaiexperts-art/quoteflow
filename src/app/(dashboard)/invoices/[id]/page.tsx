import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getInvoice } from "@/actions/invoices";
import { InvoiceActionsBar } from "@/components/invoices/invoice-actions-bar";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import { CheckCircle2, Clock, AlertCircle, XCircle } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const res = await getInvoice(id);
  if (!res.success || !res.data) {
    return { title: "Invoice Not Found" };
  }
  return {
    title: `Invoice ${res.data.invoice_number}`,
  };
}

export default async function InvoiceDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const [invoiceRes, orgRes] = await Promise.all([
    getInvoice(id),
    supabase
      .from("organizations")
      .select("name, email, phone, address, tax_id, currency, logo_url")
      .single(),
  ]);

  if (!invoiceRes.success || !invoiceRes.data) {
    notFound();
  }

  const invoice = invoiceRes.data;
  const org = orgRes.data;
  const currency = invoice.currency || org?.currency || "INR";

  const isPaid = invoice.status === "paid";
  const isCancelled = invoice.status === "cancelled";
  const isOverdue =
    !isPaid &&
    !isCancelled &&
    invoice.due_date &&
    new Date(invoice.due_date) < new Date();

  // GST Calculation breakdown
  const isIgst = invoice.gst_type === "igst";
  const taxRate = Number(invoice.tax_rate) || 0;
  const halfRate = (taxRate / 2).toFixed(2);
  const halfTaxAmount = (Number(invoice.tax_amount) || 0) / 2;

  return (
    <div className="max-w-4xl mx-auto py-2">
      {/* Interactive Actions Header */}
      <InvoiceActionsBar
        invoiceId={invoice.id}
        currentStatus={invoice.status}
        quoteId={invoice.quote_id}
        quoteNumber={invoice.quote?.quote_number}
      />

      {/* Printable Invoice Sheet */}
      <div
        id="invoice-document"
        className="bg-white dark:bg-[#1a1e26] rounded-2xl border border-[var(--color-hairline)] shadow-xl p-8 sm:p-12 text-[var(--color-ink)] transition-colors print:border-none print:shadow-none print:p-0 print:m-0"
      >
        {/* Top Header: Company vs Invoice Metadata */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-[var(--color-hairline)]">
          {/* Company Brand & Contact */}
          <div className="space-y-2">
            {org?.logo_url ? (
              <div className="mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={org.logo_url}
                  alt={org?.name || "Business Logo"}
                  className="max-h-14 max-w-[200px] object-contain"
                />
              </div>
            ) : null}
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-ink)]">
              {org?.name || "Business"}
            </h2>
            <div className="text-xs text-[var(--color-muted)] leading-relaxed space-y-0.5">
              {org?.address && <p className="whitespace-pre-line">{org.address}</p>}
              {org?.email && <p>Email: {org.email}</p>}
              {org?.phone && <p>Phone: {org.phone}</p>}
              {org?.tax_id && (
                <p className="font-medium text-[var(--color-ink)]">
                  Tax / GST ID: {org.tax_id}
                </p>
              )}
            </div>
          </div>

          {/* Invoice Meta */}
          <div className="sm:text-right space-y-2">
            <span className="inline-block text-xs uppercase tracking-wider font-bold text-[var(--color-primary)]">
              Tax Invoice
            </span>
            <h1 className="text-2xl sm:text-3xl font-mono font-bold text-[var(--color-ink)]">
              {invoice.invoice_number}
            </h1>

            {/* Status Pill */}
            <div className="sm:flex sm:justify-end">
              {isPaid ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Paid
                </span>
              ) : isOverdue ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Overdue
                </span>
              ) : isCancelled ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-500/10 text-gray-500 border border-gray-500/20">
                  <XCircle className="w-3.5 h-3.5" />
                  Cancelled
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <Clock className="w-3.5 h-3.5" />
                  Unpaid
                </span>
              )}
            </div>

            <div className="text-xs text-[var(--color-muted)] space-y-1 pt-1">
              <p>
                <span className="text-[var(--color-ink-light)]">Issue Date:</span>{" "}
                <span className="font-medium text-[var(--color-ink)]">
                  {formatDate(invoice.issue_date)}
                </span>
              </p>
              {invoice.due_date && (
                <p>
                  <span className="text-[var(--color-ink-light)]">Payment Due:</span>{" "}
                  <span
                    className={`font-medium ${
                      isOverdue
                        ? "text-red-600 dark:text-red-400 font-semibold"
                        : "text-[var(--color-ink)]"
                    }`}
                  >
                    {formatDate(invoice.due_date)}
                  </span>
                </p>
              )}
              {invoice.quote && !invoice.quote.quote_number.startsWith("INV-REF-") && (
                <p>
                  <span className="text-[var(--color-ink-light)]">Reference Quote:</span>{" "}
                  <span className="font-mono text-[var(--color-ink)]">
                    {invoice.quote.quote_number}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bill To Section */}
        <div className="py-6 border-b border-[var(--color-hairline)] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Billed To
            </span>
            <h3 className="text-base font-semibold text-[var(--color-ink)] mt-1">
              {invoice.customer?.name}
            </h3>
            {invoice.customer?.company && (
              <p className="text-xs font-medium text-[var(--color-ink-light)]">
                {invoice.customer.company}
              </p>
            )}
            <div className="text-xs text-[var(--color-muted)] mt-1.5 space-y-0.5">
              {invoice.customer?.address && (
                <p className="whitespace-pre-line">{invoice.customer.address}</p>
              )}
              {invoice.customer?.email && <p>Email: {invoice.customer.email}</p>}
              {invoice.customer?.phone && <p>Phone: {invoice.customer.phone}</p>}
              {invoice.customer?.tax_id && (
                <p className="font-medium text-[var(--color-ink)] pt-0.5">
                  Client GSTIN / Tax ID: {invoice.customer.tax_id}
                </p>
              )}
            </div>
          </div>

          <div className="sm:text-right flex flex-col justify-end">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Total Payable Amount
            </span>
            <p className="text-3xl font-extrabold text-[var(--color-ink)] mt-1">
              {formatCurrency(Number(invoice.total), currency)}
            </p>
            {isPaid && (
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                Paid in Full
              </span>
            )}
          </div>
        </div>

        {/* Line Items Table */}
        <div className="py-6 border-b border-[var(--color-hairline)]">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[var(--color-hairline)] text-[var(--color-muted)] font-semibold">
                <th className="py-2.5 pr-4">#</th>
                <th className="py-2.5 pr-4">Item & Description</th>
                <th className="py-2.5 pr-4 text-center">HSN/SAC</th>
                <th className="py-2.5 pr-4 text-center">Qty</th>
                <th className="py-2.5 pr-4 text-right">Unit Price</th>
                <th className="py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-hairline)]">
              {invoice.items && invoice.items.length > 0 ? (
                invoice.items.map((item, idx) => (
                  <tr key={item.id} className="text-[var(--color-ink)]">
                    <td className="py-3 pr-4 text-[var(--color-muted)] font-mono">
                      {idx + 1}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-medium">{item.description}</p>
                    </td>
                    <td className="py-3 pr-4 text-center font-mono text-[11px] text-[var(--color-muted)]">
                      {item.hsn_code || item.sac_code || "—"}
                    </td>
                    <td className="py-3 pr-4 text-center">
                      <span className="font-medium">{item.quantity}</span>{" "}
                      <span className="text-[10px] text-[var(--color-muted)]">
                        {item.unit || "Units"}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-medium">
                      {formatCurrency(Number(item.unit_price), currency)}
                    </td>
                    <td className="py-3 text-right font-semibold">
                      {formatCurrency(Number(item.amount), currency)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-4 text-center text-[var(--color-muted)]">
                    Original services as per agreement {invoice.quote?.quote_number || ""}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Financial Summary */}
        <div className="py-6 flex flex-col sm:flex-row justify-between gap-6 border-b border-[var(--color-hairline)]">
          {/* Notes & Terms */}
          <div className="sm:max-w-md space-y-4">
            {invoice.notes && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-1">
                  Payment Instructions & Notes
                </h4>
                <p className="text-xs text-[var(--color-ink-light)] whitespace-pre-line leading-relaxed">
                  {invoice.notes}
                </p>
              </div>
            )}
            {invoice.terms && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-1">
                  Terms & Conditions
                </h4>
                <p className="text-xs text-[var(--color-muted)] whitespace-pre-line leading-relaxed">
                  {invoice.terms}
                </p>
              </div>
            )}
          </div>

          {/* Totals Breakdown */}
          <div className="sm:w-72 space-y-2 text-xs">
            <div className="flex justify-between text-[var(--color-ink-light)]">
              <span>Subtotal</span>
              <span className="font-medium text-[var(--color-ink)]">
                {formatCurrency(Number(invoice.subtotal), currency)}
              </span>
            </div>

            {Number(invoice.discount_amount) > 0 && (
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                <span>Discount</span>
                <span>-{formatCurrency(Number(invoice.discount_amount), currency)}</span>
              </div>
            )}

            {/* GST Breakdown */}
            {taxRate > 0 && (
              <>
                {isIgst ? (
                  <div className="flex justify-between text-[var(--color-ink-light)]">
                    <span>IGST ({taxRate}%)</span>
                    <span className="font-medium text-[var(--color-ink)]">
                      {formatCurrency(Number(invoice.tax_amount), currency)}
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between text-[var(--color-ink-light)]">
                      <span>CGST ({halfRate}%)</span>
                      <span className="font-medium text-[var(--color-ink)]">
                        {formatCurrency(halfTaxAmount, currency)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[var(--color-ink-light)]">
                      <span>SGST ({halfRate}%)</span>
                      <span className="font-medium text-[var(--color-ink)]">
                        {formatCurrency(halfTaxAmount, currency)}
                      </span>
                    </div>
                  </>
                )}
              </>
            )}

            <div className="flex justify-between pt-2 border-t border-[var(--color-hairline)] text-sm font-bold text-[var(--color-ink)]">
              <span>Total Due</span>
              <span className="text-base text-[var(--color-primary)]">
                {formatCurrency(Number(invoice.total), currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[var(--color-muted)]">
          <p>Thank you for your business!</p>
          <p className="font-mono">Generated by QuoteFlow • Electronic Tax Invoice</p>
        </div>
      </div>
    </div>
  );
}
