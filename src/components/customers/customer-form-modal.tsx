"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { createCustomer, updateCustomer } from "@/actions/customers";
import { X } from "lucide-react";
import { toast } from "@/components/ui/toast";
import type { Customer } from "@/types";

interface Props {
  children?: ReactNode; // The trigger button (optional if controlled)
  customer?: Customer; // Optional: If provided, modal operates in Edit mode
  onSuccess?: (customer?: Customer) => void;
  isOpen?: boolean; // Controlled open state
  onClose?: () => void; // Controlled close callback
}

export function CustomerFormModal({
  children,
  customer,
  onSuccess,
  isOpen,
  onClose,
}: Props) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isControlled = isOpen !== undefined;
  const showModal = isControlled ? isOpen : open;
  const isEdit = Boolean(customer);

  function handleClose() {
    setError(null);
    if (isControlled) {
      onClose?.();
    } else {
      setOpen(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();

    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = isEdit && customer
      ? await updateCustomer(customer.id, formData)
      : await createCustomer(formData);

    if (!result.success) {
      setError(result.error || `Failed to ${isEdit ? "update" : "create"} customer`);
      toast.error(result.error || `Failed to ${isEdit ? "update" : "create"} customer`);
      setLoading(false);
      return;
    }

    toast.success(`Customer "${result.data?.name || ""}" ${isEdit ? "updated" : "created"}`);
    handleClose();
    setLoading(false);
    onSuccess?.(result.data);
  }

  const modalDialog = showModal ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 backdrop-blur-xs px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      {/* Modal Card */}
      <div
        className="w-full max-w-lg bg-[var(--color-surface-card)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
          <h2 className="text-lg font-semibold text-[var(--color-ink)]">
            {isEdit ? "Edit Customer" : "Add Customer"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded-[var(--radius-sm)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form
          key={showModal ? "modal-open" : "modal-closed"}
          onSubmit={handleSubmit}
          className="px-6 py-5 space-y-4"
        >
          {error && (
            <div className="rounded-[var(--radius-md)] bg-[var(--color-error-bg)] border border-[var(--color-error)]/20 px-4 py-3 text-sm text-[var(--color-error)]">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="customer-name" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
              Name <span className="text-[var(--color-error)]">*</span>
            </label>
            <input
              id="customer-name"
              name="name"
              type="text"
              required
              defaultValue={customer?.name ?? ""}
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
              placeholder="Customer name"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="customer-email" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                Email
              </label>
              <input
                id="customer-email"
                name="email"
                type="email"
                defaultValue={customer?.email ?? ""}
                className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label htmlFor="customer-phone" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                Phone
              </label>
              <input
                id="customer-phone"
                name="phone"
                type="tel"
                defaultValue={customer?.phone ?? ""}
                className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div>
            <label htmlFor="customer-company" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
              Company
            </label>
            <input
              id="customer-company"
              name="company"
              type="text"
              defaultValue={customer?.company ?? ""}
              className="w-full h-10 px-3.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow]"
              placeholder="Company name"
            />
          </div>

          <div>
            <label htmlFor="customer-address" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
              Address
            </label>
            <textarea
              id="customer-address"
              name="address"
              rows={2}
              defaultValue={customer?.address ?? ""}
              className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] resize-none"
              placeholder="Street address, city, state"
            />
          </div>

          <div>
            <label htmlFor="customer-notes" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
              Notes
            </label>
            <textarea
              id="customer-notes"
              name="notes"
              rows={2}
              defaultValue={customer?.notes ?? ""}
              className="w-full px-3.5 py-2.5 rounded-[var(--radius-md)] border border-[var(--color-hairline)] bg-[var(--color-surface-card)] text-[var(--color-ink)] text-sm outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15 transition-[border-color,box-shadow] resize-none"
              placeholder="Internal notes about this customer"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="h-10 px-4 rounded-[var(--radius-md)] text-sm font-medium text-[var(--color-ink)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] hover:bg-[var(--color-dash-bg)] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="h-10 px-5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-medium hover:bg-[var(--color-primary-hover)] disabled:bg-[var(--color-primary-disabled)] disabled:text-[var(--color-muted)] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {loading ? (isEdit ? "Saving…" : "Adding…") : isEdit ? "Save Changes" : "Add Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  ) : null;

  return (
    <>
      {/* Trigger */}
      {children && (
        <div onClick={() => setOpen(true)} className="inline-block">
          {children}
        </div>
      )}

      {/* Modal Dialog portaled to document.body */}
      {mounted && modalDialog ? createPortal(modalDialog, document.body) : null}
    </>
  );
}
