import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Users, Plus } from "lucide-react";
import { CustomerFormModal } from "@/components/customers/customer-form-modal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customers",
};

export default async function CustomersPage() {
  const supabase = await createClient();

  const { data: customers, error } = await supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-[var(--color-error)]">
          Failed to load customers: {error.message}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-ink)] tracking-tight">
            Customers
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {customers?.length ?? 0} total customers
          </p>
        </div>
        <CustomerFormModal>
          <button
            type="button"
            id="add-customer-button"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Customer
          </button>
        </CustomerFormModal>
      </div>

      {/* Customer List */}
      {!customers || customers.length === 0 ? (
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] px-6 py-16 text-center">
          <Users className="w-10 h-10 mx-auto text-[var(--color-hairline)] mb-3" />
          <p className="text-sm font-medium text-[var(--color-ink)]">
            No customers yet
          </p>
          <p className="text-sm text-[var(--color-muted)] mt-1 max-w-sm mx-auto">
            Add your first customer to start creating quotes.
          </p>
        </div>
      ) : (
        <div className="bg-[var(--color-dash-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-dash-bg)]">
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider">
                    Name
                  </th>
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider hidden sm:table-cell">
                    Company
                  </th>
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider hidden md:table-cell">
                    Email
                  </th>
                  <th className="text-left px-3.5 sm:px-6 py-3 text-xs font-medium text-[var(--color-muted)] uppercase tracking-wider hidden lg:table-cell">
                    Phone
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="hover:bg-[var(--color-dash-bg)] transition-colors"
                  >
                    <td className="px-3.5 sm:px-6 py-3.5 sm:py-4">
                      <Link
                        href={`/customers/${customer.id}`}
                        className="font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] transition-colors block"
                      >
                        {customer.name}
                      </Link>
                      {customer.company && (
                        <span className="sm:hidden text-xs text-[var(--color-muted)] block">
                          {customer.company}
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 sm:px-6 py-3.5 sm:py-4 text-[var(--color-muted)] hidden sm:table-cell">
                      {customer.company || "—"}
                    </td>
                    <td className="px-3.5 sm:px-6 py-3.5 sm:py-4 text-[var(--color-muted)] hidden md:table-cell">
                      {customer.email || "—"}
                    </td>
                    <td className="px-3.5 sm:px-6 py-3.5 sm:py-4 text-[var(--color-muted)] hidden lg:table-cell">
                      {customer.phone || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
