import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, CheckCircle2, XCircle, Send, Eye, Calendar, Building2 } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { SendQuoteModal } from "@/components/quotes/send-quote-modal";
import { QuoteActionsBar } from "@/components/quotes/quote-actions-bar";
import { getServerLocale, getServerTranslations } from "@/lib/i18n/server";
import type { Locale } from "@/lib/i18n/config";
import type { Metadata } from "next";
import type { QuoteWithDetails, Organization, Customer, FollowUp } from "@/types";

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
    title: quote?.quote_number ? `Quote ${quote.quote_number}` : "Quote Details",
  };
}

export default async function QuoteDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const [quoteRes, itemsRes, followUpsRes, memberRes] = await Promise.all([
    supabase
      .from("quotes")
      .select("*, customer:customers(*)")
      .eq("id", id)
      .single(),
    supabase
      .from("quote_items")
      .select("*")
      .eq("quote_id", id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("follow_ups")
      .select("*")
      .eq("quote_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("organization_members")
      .select("organizations(*)")
      .single(),
  ]);

  if (quoteRes.error || !quoteRes.data) {
    notFound();
  }

  const quote = quoteRes.data;
  const items = itemsRes.data ?? [];
  const followUps = (followUpsRes.data as FollowUp[]) ?? [];
  const org = (memberRes.data?.organizations as unknown as Organization) ?? null;

  const serverLocale = await getServerLocale();
  const effectiveLocale = (quote.language as Locale) || (org?.preferred_language as Locale) || serverLocale;
  const { t } = await getServerTranslations(effectiveLocale);

  const quoteWithDetails: QuoteWithDetails = {
    ...quote,
    customer: quote.customer as Customer,
    items,
    organization: org || undefined,
  };

  const currency = quote.currency || org?.currency || "USD";

  const statusBadgeClasses: Record<string, string> = {
    draft: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700",
    sent: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/50",
    viewed: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50",
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50",
    rejected: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/50",
    expired: "bg-gray-100 text-gray-500 border-gray-200 dark:bg-stone-800 dark:text-stone-400 dark:border-stone-700",
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <Link
            href="/quotes"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t("common.back")}
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">
              {quote.quote_number}
            </h1>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${
                statusBadgeClasses[quote.status] ?? "bg-gray-100 text-gray-700"
              }`}
            >
              {quote.status}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <QuoteActionsBar
            quoteId={quote.id}
            currentStatus={quote.status}
            viewToken={quote.view_token}
          />
          <SendQuoteModal
            quote={quoteWithDetails}
            businessName={org?.name || "Our Business"}
          />
        </div>
      </div>

      {/* Printable Quotation Document Container */}
      <div className="quote-paper bg-white rounded-[var(--radius-lg)] border border-[var(--color-border)] p-4 sm:p-8 md:p-12 shadow-[var(--shadow-sm)] print:border-none print:shadow-none print:p-0">
        {/* Quotation Header */}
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
              {t("pdf.quotation")}
            </span>
            <h2 className="text-2xl font-bold text-[var(--color-ink)] mt-1">
              {org?.name || "QuoteFlow"}
            </h2>
            {org?.tax_id && (
              <p className="text-xs text-[var(--color-muted)] mt-0.5">
                Tax ID / VAT: {org.tax_id}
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

          <div className="sm:text-right space-y-1.5">
            <p className="text-lg font-bold text-[var(--color-ink)]">
              {quote.quote_number}
            </p>
            <div className="text-xs text-[var(--color-muted)] space-y-1">
              <p>
                <span className="font-medium text-[var(--color-ink)]">{t("pdf.date")}: </span>
                {formatDate(quote.issue_date, effectiveLocale)}
              </p>
              {quote.expiry_date && (
                <p>
                  <span className="font-medium text-[var(--color-ink)]">{t("pdf.validUntil")}: </span>
                  {formatDate(quote.expiry_date, effectiveLocale)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Customer / Bill To Information */}
        <div className="py-6 border-b border-[var(--color-border)]">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] block mb-2">
            {t("pdf.preparedFor")}:
          </span>
          <p className="text-base font-bold text-[var(--color-ink)]">
            {quote.customer?.name}
          </p>
          {quote.customer?.company && (
            <p className="text-xs font-medium text-[var(--color-muted)]">
              {quote.customer.company}
            </p>
          )}
          {quote.customer?.email && (
            <p className="text-xs text-[var(--color-muted)] mt-0.5">
              {quote.customer.email}
            </p>
          )}
          {quote.customer?.phone && (
            <p className="text-xs text-[var(--color-muted)]">
              {quote.customer.phone}
            </p>
          )}
          {quote.customer?.address && (
            <p className="text-xs text-[var(--color-muted)] mt-1 max-w-xs">
              {quote.customer.address}
            </p>
          )}
        </div>

        {/* Line Items Table */}
        <div className="py-6 overflow-x-auto -mx-2 sm:mx-0 px-2 sm:px-0">
          <table className="w-full text-sm min-w-[480px] sm:min-w-0">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-muted)] text-xs uppercase tracking-wider">
                <th className="text-left py-3 font-semibold w-8">#</th>
                <th className="text-left py-3 font-semibold">{t("pdf.itemDescription")}</th>
                <th className="text-center py-3 font-semibold w-16 whitespace-nowrap">{t("pdf.qty")}</th>
                <th className="text-right py-3 font-semibold w-28 whitespace-nowrap">{t("pdf.unitPrice")}</th>
                <th className="text-right py-3 font-semibold w-20 whitespace-nowrap">{t("pdf.discount")}</th>
                <th className="text-right py-3 font-semibold w-28 whitespace-nowrap">{t("pdf.amount")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {items.map((item, index) => (
                <tr key={item.id || index}>
                  <td className="py-4 text-xs text-[var(--color-muted)] align-top w-8">
                    {index + 1}
                  </td>
                  <td className="py-4 pr-4 align-top">
                    <p className="font-medium text-[var(--color-ink)] whitespace-pre-line text-xs">
                      {item.description}
                    </p>
                  </td>
                  <td className="py-4 text-center text-xs text-[var(--color-ink)] align-top w-16 whitespace-nowrap">
                    {item.quantity}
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
                  {t("pdf.notes")}
                </h4>
                <p className="text-xs text-[var(--color-muted)] whitespace-pre-line leading-relaxed">
                  {quote.notes}
                </p>
              </div>
            )}
            {quote.terms && (
              <div>
                <h4 className="text-xs font-semibold text-[var(--color-ink)] uppercase tracking-wider mb-1">
                  {t("pdf.termsAndConditions")}
                </h4>
                <p className="text-xs text-[var(--color-muted)] whitespace-pre-line leading-relaxed font-mono">
                  {quote.terms}
                </p>
              </div>
            )}
          </div>

          <div className="w-full sm:w-72 space-y-2 text-sm shrink-0">
            <div className="flex justify-between text-xs text-[var(--color-muted)]">
              <span>{t("pdf.subtotal")}</span>
              <span className="font-medium text-[var(--color-ink)]">
                {formatCurrency(Number(quote.subtotal), currency, effectiveLocale)}
              </span>
            </div>

            {Number(quote.discount_amount) > 0 && (
              <div className="flex justify-between text-xs text-emerald-600">
                <span>{t("pdf.discount")}</span>
                <span>-{formatCurrency(Number(quote.discount_amount), currency, effectiveLocale)}</span>
              </div>
            )}

            {Number(quote.tax_rate) > 0 && (
              <div className="flex justify-between text-xs text-[var(--color-muted)]">
                <span>{t("pdf.tax")} ({quote.tax_rate}%)</span>
                <span>{formatCurrency(Number(quote.tax_amount), currency, effectiveLocale)}</span>
              </div>
            )}

            <div className="pt-3 border-t border-[var(--color-border)] flex justify-between items-baseline">
              <span className="font-bold text-[var(--color-ink)]">{t("pdf.totalAmount")}</span>
              <span className="text-xl font-bold text-[var(--color-primary)]">
                {formatCurrency(Number(quote.total), currency, effectiveLocale)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Follow-up & Activity History */}
      {followUps.length > 0 && (
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-sm)] print:hidden">
          <h3 className="text-sm font-semibold text-[var(--color-ink)] mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[var(--color-primary)]" />
            Automated Follow-Up Schedule
          </h3>

          <div className="space-y-3">
            {followUps.map((fu) => (
              <div
                key={fu.id}
                className="flex items-center justify-between p-3.5 rounded-[var(--radius-md)] bg-[var(--color-dash-bg)] border border-[var(--color-border)] text-xs"
              >
                <div className="flex items-center gap-3">
                  {fu.status === "sent" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : fu.status === "pending" ? (
                    <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-gray-400 shrink-0" />
                  )}
                  <div>
                    <p className="font-medium text-[var(--color-ink)]">
                      Follow-up #{fu.follow_up_number} ({fu.status})
                    </p>
                    <p className="text-[var(--color-muted)] text-[11px] mt-0.5">
                      {fu.status === "sent"
                        ? `Sent on ${formatDate(fu.sent_at || fu.created_at)}`
                        : `Scheduled for ${formatDate(fu.scheduled_at)}`}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-medium capitalize ${
                    fu.status === "sent"
                      ? "bg-emerald-50 text-emerald-700"
                      : fu.status === "pending"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {fu.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
