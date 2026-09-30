import { createAdminClient } from "@/lib/supabase/admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PublicQuoteResponse } from "@/components/quotes/public-quote-response";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { getMessages, normalizeLocale } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n/server";
import type { Metadata } from "next";
import type { Organization, Customer, QuoteItem, QuoteStatus } from "@/types";

interface Props {
  params: Promise<{ token: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  
  try {
    const supabase = createAdminClient();
    const { data: quote } = await supabase
      .from("quotes")
      .select("quote_number, language, organizations(name, preferred_language)")
      .eq("view_token", token)
      .single();

    const org = quote?.organizations as unknown as { name?: string; preferred_language?: string };
    const orgName = org?.name || "QuoteFlow";
    const loc = normalizeLocale(quote?.language || org?.preferred_language || "en");
    const m = getMessages(loc);

    return {
      title: quote?.quote_number ? `${m.pdf.quotation} ${quote.quote_number} | ${orgName}` : m.pdf.quotation,
      robots: {
        index: false,
        follow: false,
      },
    };
  } catch {
    return {
      title: "Quotation | QuoteFlow",
      robots: { index: false, follow: false },
    };
  }
}

export default async function PublicQuotePage({ params }: Props) {
  const { token } = await params;
  const supabase = createAdminClient();

  // Load quote by view token (bypasses authenticated-only RLS via admin client using random capability token)
  const { data: quote, error } = await supabase
    .from("quotes")
    .select("*, customer:customers(*), organization:organizations(*)")
    .eq("view_token", token)
    .single();

  if (error || !quote) {
    notFound();
  }

  // If status is "sent", automatically track view
  let currentStatus = quote.status as QuoteStatus;
  if (currentStatus === "sent") {
    await supabase
      .from("quotes")
      .update({
        status: "viewed",
        viewed_at: new Date().toISOString(),
      })
      .eq("id", quote.id);

    currentStatus = "viewed";
  }

  // Load line items
  const { data: items } = await supabase
    .from("quote_items")
    .select("*")
    .eq("quote_id", quote.id)
    .order("sort_order", { ascending: true });

  const lineItems = (items as QuoteItem[]) || [];
  const org = quote.organization as Organization | null;
  const customer = quote.customer as Customer | null;
  const currency = quote.currency || org?.currency || "USD";

  // Determine locale priority: quote document language > org preferred language > user cookie/header
  const serverLoc = await getServerLocale();
  const effectiveLocale = normalizeLocale(quote.language || org?.preferred_language || serverLoc);
  const m = getMessages(effectiveLocale);

  return (
    <main className="min-h-screen bg-[var(--color-sand)] py-6 sm:py-10 px-3 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
        {/* Top Header Bar with Language Switcher and Theme Toggle */}
        <div className="flex items-center justify-between print:hidden">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" />
            QuoteFlow
          </Link>
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>

        {/* Customer Response Actions Bar */}
        <PublicQuoteResponse viewToken={token} status={currentStatus} signatureImage={quote.signature_image} />

        {/* Quotation Document Sheet */}
        <div className="quote-paper bg-white rounded-[var(--radius-lg)] border border-[var(--color-border)] p-4 sm:p-8 md:p-12 shadow-[var(--shadow-md)] print:border-none print:shadow-none print:p-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-[var(--color-border)]">
            <div>
              {org?.logo_url ? (
                <div className="mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={org.logo_url}
                    alt={org.name || "Company Logo"}
                    className="max-h-14 max-w-[200px] object-contain"
                  />
                </div>
              ) : null}
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)]">
                {m.pdf.quotation}
              </span>
              <h1 className="text-2xl font-bold text-[var(--color-ink)] mt-1">
                {org?.name || "QuoteFlow Vendor"}
              </h1>
              {org?.tax_id && (
                <p className="text-xs text-[var(--color-muted)] mt-0.5">
                  {m.settings.taxId}: {org.tax_id}
                </p>
              )}
              {org?.email && (
                <p className="text-xs text-[var(--color-muted)]">{org.email}</p>
              )}
              {org?.phone && (
                <p className="text-xs text-[var(--color-muted)]">{org.phone}</p>
              )}
              {org?.address && (
                <p className="text-xs text-[var(--color-muted)] mt-1 max-w-xs whitespace-pre-line">
                  {org.address}
                </p>
              )}
            </div>

            <div className="sm:text-right space-y-1">
              <p className="text-lg font-bold text-[var(--color-ink)]">
                {quote.quote_number}
              </p>
              <div className="text-xs text-[var(--color-muted)] space-y-0.5">
                <p>
                  <span className="font-medium text-[var(--color-ink)]">{m.pdf.date}: </span>
                  {formatDate(quote.issue_date, effectiveLocale)}
                </p>
                {quote.expiry_date && (
                  <p>
                    <span className="font-medium text-[var(--color-ink)]">{m.pdf.validUntil}: </span>
                    {formatDate(quote.expiry_date, effectiveLocale)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Recipient */}
          <div className="py-6 border-b border-[var(--color-border)]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] block mb-1">
              {m.pdf.preparedFor}:
            </span>
            <p className="text-base font-bold text-[var(--color-ink)]">
              {customer?.name}
            </p>
            {customer?.company && (
              <p className="text-xs font-medium text-[var(--color-muted)]">
                {customer.company}
              </p>
            )}
            {customer?.email && (
              <p className="text-xs text-[var(--color-muted)]">{customer.email}</p>
            )}
            {customer?.phone && (
              <p className="text-xs text-[var(--color-muted)]">{customer.phone}</p>
            )}
            {customer?.address && (
              <p className="text-xs text-[var(--color-muted)] mt-1 max-w-xs">
                {customer.address}
              </p>
            )}
          </div>

          {/* Line Items */}
          <div className="py-6 overflow-x-auto -mx-2 sm:mx-0 px-2 sm:px-0">
            <table className="w-full text-sm min-w-[480px] sm:min-w-0">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-muted)] text-xs uppercase tracking-wider">
                  <th className="text-left py-3 font-semibold">#</th>
                  <th className="text-left py-3 font-semibold">{m.pdf.itemDescription}</th>
                  <th className="text-center py-3 font-semibold">{m.pdf.qty}</th>
                  <th className="text-center py-3 font-semibold">Unit</th>
                  <th className="text-right py-3 font-semibold">{m.pdf.unitPrice}</th>
                  <th className="text-right py-3 font-semibold">{m.pdf.discount}</th>
                  <th className="text-right py-3 font-semibold">{m.pdf.amount}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {lineItems.map((item, index) => (
                  <tr key={item.id || index}>
                    <td className="py-4 text-xs text-[var(--color-muted)] align-top w-8">
                      {index + 1}
                    </td>
                    <td className="py-4 pr-4 align-top">
                      <p className="font-medium text-[var(--color-ink)] whitespace-pre-line text-xs">
                        {item.description}
                      </p>
                      {(item.hsn_code || item.sac_code) && (
                        <p className="text-[11px] text-[var(--color-muted)] mt-1">
                          {item.hsn_code ? `HSN: ${item.hsn_code} ` : ""}
                          {item.sac_code ? `SAC: ${item.sac_code}` : ""}
                        </p>
                      )}
                    </td>
                    <td className="py-4 text-center text-xs text-[var(--color-ink)] align-top w-14 whitespace-nowrap">
                      {item.quantity}
                    </td>
                    <td className="py-4 text-center text-xs text-[var(--color-muted)] align-top w-16 whitespace-nowrap">
                      {item.unit || "Units"}
                    </td>
                    <td className="py-4 text-right text-xs text-[var(--color-ink)] align-top w-28 whitespace-nowrap font-mono">
                      {formatCurrency(Number(item.unit_price), currency, effectiveLocale)}
                    </td>
                    <td className="py-4 text-right text-xs text-[var(--color-muted)] align-top w-20 whitespace-nowrap">
                      {Number(item.discount_percent) > 0 ? `${item.discount_percent}%` : "—"}
                    </td>
                    <td className="py-4 text-right font-semibold text-xs text-[var(--color-ink)] align-top w-28 whitespace-nowrap font-mono">
                      {formatCurrency(Number(item.amount), currency, effectiveLocale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Summary */}
          <div className="flex flex-col sm:flex-row justify-between gap-8 pt-4 border-t border-[var(--color-border)]">
            <div className="flex-1 space-y-4 max-w-md">
              {quote.notes && (
                <div>
                  <h4 className="text-xs font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-1">
                    {m.pdf.notes}
                  </h4>
                  <p className="text-xs text-[var(--color-muted)] whitespace-pre-line leading-relaxed">
                    {quote.notes}
                  </p>
                </div>
              )}
              {quote.terms && (
                <div>
                  <h4 className="text-xs font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-1">
                    {m.pdf.termsAndConditions}
                  </h4>
                  <p className="text-xs text-[var(--color-muted)] whitespace-pre-line leading-relaxed font-mono">
                    {quote.terms}
                  </p>
                </div>
              )}

              {/* Digital Signature Verification Display */}
              {quote.signature_image && (
                <div className="pt-4 border-t border-[var(--color-border)]">
                  <h4 className="text-xs font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-1.5">
                    {m.pdf.digitalSignature}
                  </h4>
                  <div className="inline-block p-2.5 bg-gray-50 border border-gray-200 rounded-[var(--radius-md)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={quote.signature_image}
                      alt="Authorized Client Signature"
                      className="h-14 max-w-xs object-contain"
                    />
                  </div>
                  <p className="text-[11px] text-emerald-700 font-medium mt-1">
                    ✓ Verified acceptance on {formatDate(quote.responded_at || quote.updated_at, effectiveLocale)}
                  </p>
                </div>
              )}
            </div>

            <div className="w-full sm:w-72 space-y-2 text-sm shrink-0">
              <div className="flex justify-between text-xs text-[var(--color-muted)]">
                <span>{m.pdf.subtotal}</span>
                <span className="font-medium text-[var(--color-ink)]">
                  {formatCurrency(Number(quote.subtotal), currency, effectiveLocale)}
                </span>
              </div>

              {Number(quote.discount_amount) > 0 && (
                <div className="flex justify-between text-xs text-emerald-600">
                  <span>{m.quotes.discount}</span>
                  <span>-{formatCurrency(Number(quote.discount_amount), currency, effectiveLocale)}</span>
                </div>
              )}

              {Number(quote.tax_rate) > 0 && (
                quote.gst_type === "igst" ? (
                  <div className="flex justify-between text-xs text-[var(--color-muted)]">
                    <span>IGST ({quote.tax_rate}%)</span>
                    <span>{formatCurrency(Number(quote.tax_amount), currency, effectiveLocale)}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between text-xs text-[var(--color-muted)]">
                      <span>CGST ({Number(quote.tax_rate) / 2}%)</span>
                      <span>{formatCurrency(Number(quote.tax_amount) / 2, currency, effectiveLocale)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-[var(--color-muted)]">
                      <span>SGST ({Number(quote.tax_rate) / 2}%)</span>
                      <span>{formatCurrency(Number(quote.tax_amount) / 2, currency, effectiveLocale)}</span>
                    </div>
                  </>
                )
              )}

              <div className="pt-3 border-t border-[var(--color-border)] flex justify-between items-baseline">
                <span className="font-bold text-[var(--color-ink)]">{m.pdf.totalAmount}</span>
                <span className="text-2xl font-bold text-[var(--color-primary)]">
                  {formatCurrency(Number(quote.total), currency, effectiveLocale)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Brand & Viral Backlink */}
        <div className="space-y-2 text-center text-xs text-[var(--color-muted)] print:hidden">
          <p>
            Powered securely by <span className="font-semibold text-[var(--color-ink)]">QuoteFlow</span>
          </p>
          <p>
            Share this quote:{" "}
            <Link href="/" className="underline hover:text-[var(--color-primary)] font-medium">
              Back to Trial QuoteFlow
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
