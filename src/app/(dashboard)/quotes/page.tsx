import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { FileText, Plus, X } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quotes",
};

interface Props {
  searchParams: Promise<{ status?: string }>;
}

export default async function QuotesPage({ searchParams }: Props) {
  const { status: filterStatus } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("quotes")
    .select("*, customers(name, company)")
    .order("created_at", { ascending: false });

  if (filterStatus) {
    query = query.eq("status", filterStatus);
  }

  const { data: quotes, error } = await query;

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-[var(--color-error)]">
          Failed to load quotes: {error.message}
        </p>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    draft: "bg-gray-100 text-gray-700 dark:bg-stone-800 dark:text-stone-300",
    sent: "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/50",
    viewed: "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50",
    accepted: "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50",
    rejected: "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/50",
    expired: "bg-gray-100 text-gray-500 dark:bg-stone-800 dark:text-stone-400",
  };

  const statuses = [
    { label: "All", value: "" },
    { label: "Draft", value: "draft" },
    { label: "Sent", value: "sent" },
    { label: "Viewed", value: "viewed" },
    { label: "Accepted", value: "accepted" },
    { label: "Rejected", value: "rejected" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-ink)] tracking-tight">
            Quotes
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {quotes?.length ?? 0} {filterStatus ? `${filterStatus} ` : ""}quotes
          </p>
        </div>
        <Link
          href="/quotes/new"
          id="create-quote-button"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Quote
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {statuses.map((s) => {
          const isActive = (!filterStatus && s.value === "") || filterStatus === s.value;
          return (
            <Link
              key={s.label}
              href={s.value ? `/quotes?status=${s.value}` : "/quotes"}
              className={`px-3 py-1.5 rounded-[var(--radius-md)] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-[var(--color-primary)] text-white"
                  : "bg-[var(--color-dash-card)] border border-[var(--color-hairline)] text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)]"
              }`}
            >
              {s.label}
            </Link>
          );
        })}

        {filterStatus && (
          <Link
            href="/quotes"
            className="inline-flex items-center gap-1 text-[var(--color-muted)] hover:text-[var(--color-ink)] ml-2 text-xs"
          >
            <X className="w-3.5 h-3.5" />
            Clear filter
          </Link>
        )}
      </div>

      {/* Quotes List */}
      {!quotes || quotes.length === 0 ? (
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] px-6 py-16 text-center">
          <FileText className="w-10 h-10 mx-auto text-[var(--color-hairline)] mb-3" />
          <p className="text-sm font-medium text-[var(--color-ink)]">
            {filterStatus ? `No ${filterStatus} quotes found` : "No quotes yet"}
          </p>
          <p className="text-sm text-[var(--color-muted)] mt-1 max-w-sm mx-auto">
            {filterStatus
              ? "Try selecting a different status filter or create a new quote."
              : "Create your first quote to start sending professional quotations."}
          </p>
          <Link
            href="/quotes/new"
            className="inline-flex items-center gap-2 mt-4 px-4 h-9 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors"
          >
            Create your first quote
          </Link>
        </div>
      ) : (
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)]">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-dash-bg)]">
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Quote #
                  </th>
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider hidden sm:table-cell">
                    Date
                  </th>
                  <th className="text-right px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Total
                  </th>
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {quotes.map((quote) => {
                  const customer = quote.customers as { name: string; company: string | null } | null;
                  return (
                    <tr
                      key={quote.id}
                      className="hover:bg-[var(--color-dash-bg)] transition-colors"
                    >
                      <td className="px-3.5 sm:px-6 py-3.5 sm:py-4">
                        <Link
                          href={`/quotes/${quote.id}`}
                          className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors flex items-center gap-2"
                        >
                          <FileText className="w-4 h-4 text-[var(--color-muted)] shrink-0" />
                          <span className="truncate">{quote.quote_number}</span>
                        </Link>
                      </td>
                      <td className="px-3.5 sm:px-6 py-3.5 sm:py-4 text-[var(--color-body)]">
                        <div className="font-medium text-[var(--color-ink)] sm:font-normal sm:text-[var(--color-body)]">
                          {customer?.name || "—"}
                        </div>
                        {customer?.company && (
                          <div className="text-xs text-[var(--color-muted)]">
                            {customer.company}
                          </div>
                        )}
                      </td>
                      <td className="px-3.5 sm:px-6 py-3.5 sm:py-4 text-[var(--color-muted)] hidden sm:table-cell text-xs">
                        {formatDate(quote.issue_date)}
                      </td>
                      <td className="px-3.5 sm:px-6 py-3.5 sm:py-4 text-right font-semibold text-[var(--color-ink)]">
                        {formatCurrency(Number(quote.total), quote.currency || "INR")}
                      </td>
                      <td className="px-3.5 sm:px-6 py-3.5 sm:py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                            statusColors[quote.status] ?? "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {quote.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
