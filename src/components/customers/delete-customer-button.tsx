"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteCustomer } from "@/actions/customers";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

interface Props {
  customerId: string;
  customerName: string;
}

export function DeleteCustomerButton({ customerId, customerName }: Props) {
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    setLoading(true);
    const result = await deleteCustomer(customerId);
    setLoading(false);

    if (result.success) {
      toast.success(`Customer "${customerName}" deleted`);
      router.push("/customers");
    } else {
      toast.error(result.error || "Failed to delete customer");
      setConfirming(false);
    }
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-[var(--color-muted)]">Are you sure?</span>
        <button
          type="button"
          onClick={handleDelete}
          disabled={loading}
          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-[var(--radius-md)] bg-[var(--color-error)] text-white text-xs font-medium hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
        >
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Yes, delete"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          disabled={loading}
          className="h-8 px-2 rounded-[var(--radius-md)] text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setConfirming(true)}
      className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[var(--radius-md)] text-xs font-medium text-[var(--color-error)] hover:bg-[var(--color-error-bg)] transition-colors cursor-pointer"
      title={`Delete ${customerName}`}
    >
      <Trash2 className="w-3.5 h-3.5" />
      Delete Customer
    </button>
  );
}
