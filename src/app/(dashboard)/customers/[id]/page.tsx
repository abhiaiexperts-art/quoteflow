import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  Plus, 
  Edit3,
  Calendar,
  CheckCircle2,
  Clock,
  Receipt
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CustomerFormModal } from "@/components/customers/customer-form-modal";
import { DeleteCustomerButton } from "@/components/customers/delete-customer-button";
import type { Metadata } from "next";
import type { Customer } from "@/types";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const { data: customer } = await supabase
    .from("customers")
    .select("name")
    .eq("id", id)
    .single();

  return {
    title: customer?.name ? `${customer.name} | Customer` : "Customer Details",
  };
}

export default async function CustomerDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  // Load customer, quotes, invoices, and org currency in parallel
  const [customerRes, quotesRes, invoicesRes, memberRes] = await Promise.all([
    supabase.from("customers").select("*").eq("id", id).single(),
    supabase
      .from("quotes")
      .select("*")
      .eq("customer_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("invoices")
      .select("*")
      .eq("customer_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("organization_members")
      .select("organizations(currency)")
      .maybeSingle(),
  ]);

  if (customerRes.error || !customerRes.data) {
    notFound();
  }

  const customer = customerRes.data as Customer;
  const quotes = quotesRes.data ?? [];
  const invoices = invoicesRes.data ?? [];
  const currency = (memberRes?.data?.organizations as any)?.currency || "INR";

  const totalQuotes = quotes.length;
  const acceptedQuotes = quotes.filter((q) => q.status === "accepted");
  const acceptedRevenue = acceptedQuotes.reduce(
    (sum, q) => sum + Number(q.total),
    0
  );
  const pendingQuotes = quotes.filter(
    (q) => q.status === "sent" || q.status === "viewed"
  ).length;

  const statusColors: Record<string, string> = {
    draft: "bg-gray-100 text-gray-700 dark:bg-stone-800 dark:text-stone-300",
    sent: "bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/50",
    viewed: "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50",
    accepted: "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50",
    rejected: "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/50",
    expired: "bg-gray-100 text-gray-500 dark:bg-stone-800 dark:text-stone-400",
  };

  return (
    <div className="space-y-6">
      {/* Back link & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/customers"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Customers
        </Link>

        <div className="flex items-center gap-2">
          <CustomerFormModal customer={customer}>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-dash-card)] text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Customer
            </button>
          </CustomerFormModal>

          <Link
            href={`/quotes/new?customerId=${customer.id}`}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Quote
          </Link>
        </div>
      </div>

      {/* Customer Header Card */}
      <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6 shadow-[var(--shadow-sm)]">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <h1 className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">
              {customer.name}
            </h1>
            {customer.company && (
              <p className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-muted)] mt-1">
                <Building2 className="w-4 h-4" />
                {customer.company}
              </p>
            )}

            <div className="flex flex-wrap gap-y-2 gap-x-6 mt-4 text-sm text-[var(--color-ink)]">
              {customer.email && (
                <a
                  href={`mailto:${customer.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--color-muted)]" />
                  {customer.email}
                </a>
              )}
              {customer.phone && (
                <a
                  href={`tel:${customer.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--color-primary)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--color-muted)]" />
                  {customer.phone}
                </a>
              )}
              {customer.address && (
                <span className="inline-flex items-center gap-1.5 text-[var(--color-muted)]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  {customer.address}
                </span>
              )}
            </div>

            {customer.notes && (
              <div className="mt-4 p-3 bg-[var(--color-dash-bg)] rounded-[var(--radius-md)] text-xs text-[var(--color-muted)] max-w-xl">
                <span className="font-semibold text-[var(--color-ink)]">Notes: </span>
                {customer.notes}
              </div>
            )}
          </div>

          {/* Customer KPI stats */}
          <div className="flex sm:grid sm:grid-cols-3 gap-3 bg-[var(--color-dash-bg)] p-4 rounded-[var(--radius-md)] shrink-0">
            <div className="text-center px-3">
              <span className="text-xs font-medium text-[var(--color-muted)] block uppercase">Quotes</span>
              <span className="text-lg font-bold text-[var(--color-ink)]">{totalQuotes}</span>
            </div>
            <div className="text-center px-3 border-x border-[var(--color-border)]">
              <span className="text-xs font-medium text-[var(--color-muted)] block uppercase">Pending</span>
              <span className="text-lg font-bold text-amber-600">{pendingQuotes}</span>
            </div>
            <div className="text-center px-3">
              <span className="text-xs font-medium text-[var(--color-muted)] block uppercase">Accepted</span>
              <span className="text-lg font-bold text-emerald-600">{formatCurrency(acceptedRevenue, currency)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--color-border)] flex justify-between items-center text-xs text-[var(--color-muted)]">
          <span>Customer created on {formatDate(customer.created_at)}</span>
          <DeleteCustomerButton customerId={customer.id} customerName={customer.name} />
        </div>
      </div>

      {/* Customer Quotes History */}
      <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden shadow-[var(--shadow-sm)]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
          <div>
            <h2 className="text-base font-semibold text-[var(--color-ink)]">
              Quotation History
            </h2>
            <p className="text-xs text-[var(--color-muted)] mt-0.5">
              All quotes issued to {customer.name}
            </p>
          </div>
          <Link
            href={`/quotes/new?customerId=${customer.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
          >
            <Plus className="w-3.5 h-3.5" />
            New Quote
          </Link>
        </div>

        {quotes.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <FileText className="w-10 h-10 mx-auto text-[var(--color-hairline)] mb-2" />
            <p className="text-sm font-medium text-[var(--color-ink)]">No quotes yet for this customer</p>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Issue a quotation to start winning business.
            </p>
            <Link
              href={`/quotes/new?customerId=${customer.id}`}
              className="inline-flex items-center gap-1.5 mt-4 px-4 h-9 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-xs font-medium hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Create First Quote
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-dash-bg)]">
                  <th className="text-left px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Quote #
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {quotes.map((quote) => (
                  <tr
                    key={quote.id}
                    className="hover:bg-[var(--color-dash-bg)] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/quotes/${quote.id}`}
                        className="font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors flex items-center gap-2"
                      >
                        <FileText className="w-4 h-4 text-[var(--color-muted)]" />
                        {quote.quote_number}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-muted)] text-xs">
                      {formatDate(quote.issue_date)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                          statusColors[quote.status] ?? "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {quote.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-[var(--color-ink)]">
                      {formatCurrency(Number(quote.total), quote.currency || currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Invoices Section */}
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-card)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-ink)]">Invoices</h2>
            <p className="text-xs text-[var(--color-muted)] mt-0.5">
              {invoices.length} invoice{invoices.length === 1 ? "" : "s"} generated
            </p>
          </div>
          <Link
            href="/invoices"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
          >
            <span>View All</span>
          </Link>
        </div>

        {invoices.length === 0 ? (
          <div className="px-6 py-8 text-center">
            <Receipt className="w-8 h-8 mx-auto text-[var(--color-hairline)] mb-2" />
            <p className="text-xs font-medium text-[var(--color-ink)]">No invoices generated yet</p>
            <p className="text-[11px] text-[var(--color-muted)] mt-0.5">
              Convert an accepted quote to generate an official invoice.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-dash-bg)]">
                  <th className="text-left px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Invoice #
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Date
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {invoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="hover:bg-[var(--color-dash-bg)] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <Link
                        href={`/invoices/${inv.id}`}
                        className="font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors flex items-center gap-2"
                      >
                        <Receipt className="w-4 h-4 text-[var(--color-muted)]" />
                        {inv.invoice_number}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-muted)] text-xs">
                      {formatDate(inv.issue_date)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                          inv.status === "paid"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : inv.status === "cancelled"
                            ? "bg-gray-500/10 text-gray-500"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-[var(--color-ink)]">
                      {formatCurrency(Number(inv.total), inv.currency || currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
