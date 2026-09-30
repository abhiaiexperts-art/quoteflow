"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { ActionResult, Organization } from "@/types";
import { z } from "zod";

const settingsSchema = z.object({
  name: z.string().min(1, "Business name is required").max(100),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  tax_id: z.string().max(50).optional().or(z.literal("")),
  address: z.string().max(500).optional().or(z.literal("")),
  currency: z.string().min(1).max(10).default("INR"),
  quote_prefix: z.string().min(1, "Prefix is required").max(10).default("QF"),
  logo_url: z.string().optional().or(z.literal("")),
  preferred_language: z.string().optional().default("en"),
});

export async function updateOrganization(formData: FormData): Promise<ActionResult<Organization>> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    tax_id: formData.get("tax_id") as string,
    address: formData.get("address") as string,
    currency: (formData.get("currency") as string) || "INR",
    quote_prefix: ((formData.get("quote_prefix") as string) || "QF").toUpperCase(),
    logo_url: (formData.get("logo_url") as string) || "",
    preferred_language: (formData.get("preferred_language") as string) || "en",
  };

  const validated = settingsSchema.safeParse(raw);
  if (!validated.success) {
    return { success: false, error: validated.error.issues[0]?.message || "Validation failed" };
  }

  const supabase = await createClient();

  const { data: membership, error: memberErr } = await supabase
    .from("organization_members")
    .select("organization_id, role")
    .single();

  if (memberErr || !membership) {
    return { success: false, error: "Organization not found or access denied" };
  }

  if (membership.role !== "owner" && membership.role !== "admin") {
    return { success: false, error: "Only owners or admins can update business settings" };
  }

  const { data, error } = await supabase
    .from("organizations")
    .update({
      name: validated.data.name,
      email: validated.data.email || null,
      phone: validated.data.phone || null,
      tax_id: validated.data.tax_id || null,
      address: validated.data.address || null,
      currency: validated.data.currency,
      quote_prefix: validated.data.quote_prefix,
      logo_url: validated.data.logo_url || null,
      preferred_language: validated.data.preferred_language,
      updated_at: new Date().toISOString(),
    })
    .eq("id", membership.organization_id)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  try {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    cookieStore.set("NEXT_LOCALE", validated.data.preferred_language, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  } catch {
    // Ignore if running outside request context
  }

  revalidatePath("/settings");
  revalidatePath("/quotes");
  revalidatePath("/dashboard");

  return { success: true, data: data as Organization };
}
