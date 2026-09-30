/**
 * Application-level type definitions.
 * Database types will be auto-generated from Supabase later.
 * These types represent the shapes used in the UI and business logic.
 */

// =============================================================================
// Organization
// =============================================================================
export interface Organization {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  logo_url: string | null;
  tax_id: string | null;
  currency: string;
  quote_prefix: string;
  next_quote_number: number;
  preferred_language?: string;
  created_at: string;
  updated_at: string;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: "owner" | "admin" | "member";
  created_at: string;
}

// =============================================================================
// Customer
// =============================================================================
export interface Customer {
  id: string;
  organization_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  address: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// =============================================================================
// Quote
// =============================================================================
export type QuoteStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "accepted"
  | "rejected"
  | "expired";

export interface Quote {
  id: string;
  organization_id: string;
  customer_id: string;
  quote_number: string;
  status: QuoteStatus;
  issue_date: string;
  expiry_date: string | null;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  discount_amount: number;
  total: number;
  notes: string | null;
  terms: string | null;
  view_token: string;
  sent_at: string | null;
  viewed_at: string | null;
  responded_at: string | null;
  gst_type?: "cgst_sgst" | "igst" | string;
  currency?: string;
  signature_image?: string | null;
  invoice_id?: string | null;
  language?: string;
  created_at: string;
  updated_at: string;
}

export type QuoteItemUnit = "Units" | "Hours" | "Days" | "Pcs" | "Kg";

export interface QuoteItem {
  id: string;
  quote_id: string;
  description: string;
  quantity: number;
  unit_price: number;
  discount_percent: number;
  amount: number;
  sort_order: number;
  unit?: string;
  hsn_code?: string | null;
  sac_code?: string | null;
  created_at: string;
}

/** Quote with related data for display */
export interface QuoteWithDetails extends Quote {
  customer: Customer;
  items: QuoteItem[];
  organization?: Organization;
}

// =============================================================================
// Invoice
// =============================================================================
export type InvoiceStatus = "draft" | "unpaid" | "paid" | "overdue" | "cancelled";

export interface Invoice {
  id: string;
  organization_id: string;
  quote_id: string | null;
  customer_id: string;
  invoice_number: string;
  status: InvoiceStatus;
  issue_date: string;
  due_date: string | null;
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  discount_amount: number;
  total: number;
  notes: string | null;
  terms: string | null;
  gst_type?: string;
  currency?: string;
  created_at: string;
  updated_at: string;
}

// =============================================================================
// Follow-up
// =============================================================================
export type FollowUpStatus = "pending" | "sent" | "cancelled" | "failed";

export interface FollowUp {
  id: string;
  organization_id: string;
  quote_id: string;
  follow_up_number: number;
  status: FollowUpStatus;
  scheduled_at: string;
  sent_at: string | null;
  subject: string | null;
  body: string | null;
  created_at: string;
}

// =============================================================================
// Email Log
// =============================================================================
export interface EmailLog {
  id: string;
  organization_id: string;
  quote_id: string | null;
  follow_up_id: string | null;
  recipient_email: string;
  subject: string;
  status: string;
  resend_id: string | null;
  sent_at: string;
}

// =============================================================================
// UI / Action Result Types
// =============================================================================

/** Standard result type for server actions */
export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

/** Dashboard stats */
export interface DashboardStats {
  totalCustomers: number;
  totalQuotes: number;
  quotesByStatus: Record<QuoteStatus, number>;
  recentQuotes: QuoteWithDetails[];
  totalRevenue: number;
}
