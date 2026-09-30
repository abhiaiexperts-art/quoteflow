import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { FileText, Users, Send, Clock, Receipt } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  // Fetch stats and org currency in parallel
  const [customersRes, quotesRes, recentQuotesRes, recentInvoicesRes, memberRes] = await Promise.all([
    supabase.from("customers").select("id", { count: "exact", head: true }),
    supabase.from("quotes").select("id, status, total, currency"),
    supabase
      .from("quotes")
      .select("*, customers(name, company)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("invoices")
      .select("*, customer:customers(name, company)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("organization_members")
      .select("organizations(currency)")
      .maybeSingle(),
  ]);

  const totalCustomers = customersRes.count ?? 0;
  const quotes = quotesRes.data ?? [];
  const recentQuotes = recentQuotesRes.data ?? [];
  const recentInvoices = recentInvoicesRes.data ?? [];
  const orgCurrency = (memberRes?.data?.organizations as any)?.currency || "INR";

  // Calculate stats from quotes
  const totalQuotes = quotes.length;
  const sentQuotes = quotes.filter((q) => q.status === "sent").length;
  const acceptedQuotes = quotes.filter((q) => q.status === "accepted").length;
  const totalRevenue = quotes
    .filter((q) => q.status === "accepted")
    .reduce((sum, q) => sum + Number(q.total), 0);

  const stats = [
    {
      label: "Total Customers",
      value: totalCustomers,
      icon: Users,
      href: "/customers",
      color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40",
    },
    {
      label: "Total Quotes",
      value: totalQuotes,
      icon: FileText,
      href: "/quotes",
      color: "text-[var(--color-primary)] bg-[var(--color-primary)]/8 dark:bg-[var(--color-primary)]/15",
    },
    {
      label: "Quotes Sent",
      value: sentQuotes,
      icon: Send,
      href: "/quotes?status=sent",
      color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40",
    },
    {
      label: "Accepted Revenue",
      value: formatCurrency(totalRevenue, orgCurrency),
      icon: Clock,
      href: "/quotes?status=accepted",
      color: "text-[var(--color-success)] bg-[var(--color-success-bg)]",
    },
  ];

  const statusColors: Record<string, string> = {
    draft: "bg-gray-100 text-gray-600 dark:bg-stone-800 dark:text-stone-300",
    sent: "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 dark:border dark:border-blue-900/50",
    viewed: "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 dark:border dark:border-amber-900/50",
    accepted: "bg-[var(--color-success-bg)] text-[var(--color-success)]",
    rejected: "bg-[var(--color-error-bg)] text-[var(--color-error)]",
    expired: "bg-gray-100 text-gray-500 dark:bg-stone-800 dark:text-stone-400",
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[var(--color-ink)] tracking-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Overview of your business activity
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="flex items-center gap-4 p-5 bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] hover:shadow-[var(--shadow-md)] transition-shadow duration-200"
          >
            <div
              className={`w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center ${stat.color}`}
            >
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="text-xl font-semibold text-[var(--color-ink)] mt-0.5">
                {stat.value}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Quotes and Recent Invoices Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Quotes */}
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
            <h2 className="text-base font-semibold text-[var(--color-ink)]">
              Recent Quotes
            </h2>
            <Link
              href="/quotes"
              className="text-xs font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
            >
              View all
            </Link>
          </div>

          {recentQuotes.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <FileText className="w-10 h-10 mx-auto text-[var(--color-hairline)] mb-3" />
              <p className="text-sm font-medium text-[var(--color-ink)]">
                No quotes yet
              </p>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                Create your first quote to get started.
              </p>
              <Link
                href="/quotes/new"
                className="inline-flex items-center gap-2 mt-4 px-4 h-9 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-xs font-medium hover:bg-[var(--color-primary-hover)] transition-colors"
              >
                Create Quote
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-border)]">
              {recentQuotes.map((quote) => {
                const customer = quote.customers as { name: string; company: string | null } | null;
                return (
                  <Link
                    key={quote.id}
                    href={`/quotes/${quote.id}`}
                    className="flex items-center justify-between px-5 py-3.5 gap-3 hover:bg-[var(--color-dash-bg)] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--color-ink)] truncate font-mono">
                        {quote.quote_number}
                      </p>
                      {customer && (
                        <p className="text-[11px] text-[var(--color-muted)] truncate">
                          {customer.name}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-semibold text-[var(--color-ink)]">
                        {formatCurrency(Number(quote.total), quote.currency || orgCurrency)}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${statusColors[quote.status] ?? ""}`}
                      >
                        {quote.status}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Invoices */}
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
            <h2 className="text-base font-semibold text-[var(--color-ink)]">
              Recent Invoices
            </h2>
            <Link
              href="/invoices"
              className="text-xs font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
            >
              View all
            </Link>
          </div>

          {recentInvoices.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <Receipt className="w-10 h-10 mx-auto text-[var(--color-hairline)] mb-3" />
              <p className="text-sm font-medium text-[var(--color-ink)]">
                No invoices yet
              </p>
              <p className="text-xs text-[var(--color-muted)] mt-1">
                Convert accepted quotes to invoices.
              </p>
              <Link
                href="/quotes"
                className="inline-flex items-center gap-2 mt-4 px-4 h-9 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-xs font-medium hover:bg-[var(--color-primary-hover)] transition-colors"
              >
                Go to Quotes
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--color-border)]">
              {recentInvoices.map((inv: any) => {
                const customer = inv.customer as { name: string; company: string | null } | null;
                const isPaid = inv.status === "paid";
                return (
                  <Link
                    key={inv.id}
                    href={`/invoices/${inv.id}`}
                    className="flex items-center justify-between px-5 py-3.5 gap-3 hover:bg-[var(--color-dash-bg)] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--color-ink)] truncate font-mono">
                        {inv.invoice_number}
                      </p>
                      {customer && (
                        <p className="text-[11px] text-[var(--color-muted)] truncate">
                          {customer.name}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs font-semibold text-[var(--color-ink)]">
                        {formatCurrency(Number(inv.total), inv.currency || orgCurrency)}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${
                          isPaid
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
