"use server";

import { createClient } from "@/lib/supabase/server";
import { customerSchema } from "@/lib/validations/customer";
import { revalidatePath } from "next/cache";
import type { ActionResult, Customer } from "@/types";

/**
 * Create a new customer.
 */
export async function createCustomer(formData: FormData): Promise<ActionResult<Customer>> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    company: formData.get("company") as string,
    address: formData.get("address") as string,
    notes: formData.get("notes") as string,
  };

  const validated = customerSchema.safeParse(raw);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  // Get user's organization
  const { data: membership } = await supabase
    .from("organization_members")
    .select("organization_id")
    .single();

  if (!membership) {
    return { success: false, error: "Organization not found" };
  }

  const { data, error } = await supabase
    .from("customers")
    .insert({
      organization_id: membership.organization_id,
      name: validated.data.name,
      email: validated.data.email || null,
      phone: validated.data.phone || null,
      company: validated.data.company || null,
      address: validated.data.address || null,
      notes: validated.data.notes || null,
    })
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/customers");
  revalidatePath("/dashboard");

  return { success: true, data: data as Customer };
}

/**
 * Update an existing customer.
 */
export async function updateCustomer(
  customerId: string,
  formData: FormData
): Promise<ActionResult<Customer>> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    company: formData.get("company") as string,
    address: formData.get("address") as string,
    notes: formData.get("notes") as string,
  };

  const validated = customerSchema.safeParse(raw);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("customers")
    .update({
      name: validated.data.name,
      email: validated.data.email || null,
      phone: validated.data.phone || null,
      company: validated.data.company || null,
      address: validated.data.address || null,
      notes: validated.data.notes || null,
    })
    .eq("id", customerId)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/customers");
  revalidatePath(`/customers/${customerId}`);
  revalidatePath("/dashboard");

  return { success: true, data: data as Customer };
}

/**
 * Delete a customer.
 */
export async function deleteCustomer(customerId: string): Promise<ActionResult> {
  const supabase = await createClient();

  // Check if customer has associated quotes
  const { count: quoteCount } = await supabase
    .from("quotes")
    .select("id", { count: "exact", head: true })
    .eq("customer_id", customerId);

  if (quoteCount && quoteCount > 0) {
    return {
      success: false,
      error: `Cannot delete this customer because they have ${quoteCount} linked quotation${quoteCount > 1 ? "s" : ""}. Please delete or archive their quotations first.`,
    };
  }

  // Check if customer has associated invoices
  try {
    const { count: invoiceCount } = await supabase
      .from("invoices")
      .select("id", { count: "exact", head: true })
      .eq("customer_id", customerId);

    if (invoiceCount && invoiceCount > 0) {
      return {
        success: false,
        error: `Cannot delete this customer because they have ${invoiceCount} linked invoice${invoiceCount > 1 ? "s" : ""}.`,
      };
    }
  } catch {}

  const { error } = await supabase
    .from("customers")
    .delete()
    .eq("id", customerId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/customers");
  revalidatePath("/dashboard");

  return { success: true };
}
