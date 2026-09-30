import { z } from "zod";

// =============================================================================
// Quote Schemas
// =============================================================================

export const quoteItemSchema = z.object({
  id: z.string().uuid().optional(), // undefined for new items
  description: z.string().min(1, "Description is required").max(1000),
  quantity: z
    .number()
    .min(0.01, "Quantity must be greater than 0")
    .max(999999, "Quantity is too large"),
  unit_price: z
    .number()
    .min(0, "Price cannot be negative")
    .max(99999999, "Price is too large"),
  discount_percent: z
    .number()
    .min(0, "Discount cannot be negative")
    .max(100, "Discount cannot exceed 100%")
    .default(0),
  unit: z.enum(["Units", "Hours", "Days", "Pcs", "Kg"]).default("Units"),
  hsn_code: z.string().max(20).optional().or(z.literal("")),
  sac_code: z.string().max(20).optional().or(z.literal("")),
});

export const quoteSchema = z.object({
  customer_id: z.string().uuid("Please select a customer"),
  issue_date: z.string().min(1, "Issue date is required"),
  expiry_date: z.string().optional().or(z.literal("")),
  tax_rate: z
    .number()
    .min(0, "Tax rate cannot be negative")
    .max(100, "Tax rate cannot exceed 100%")
    .default(0),
  discount_amount: z
    .number()
    .min(0, "Discount cannot be negative")
    .default(0),
  gst_type: z.enum(["cgst_sgst", "igst"]).default("cgst_sgst"),
  currency: z.string().default("INR"),
  language: z.string().optional(),
  notes: z.string().max(5000, "Notes are too long").optional().or(z.literal("")),
  terms: z.string().max(5000, "Terms are too long").optional().or(z.literal("")),
  items: z
    .array(quoteItemSchema)
    .min(1, "At least one line item is required"),
});

export const sendQuoteSchema = z.object({
  quote_id: z.string().uuid(),
  subject: z.string().min(1, "Subject is required").max(200),
  message: z.string().max(5000).optional(),
});

// Quote statuses
export const QUOTE_STATUSES = [
  "draft",
  "sent",
  "viewed",
  "accepted",
  "rejected",
  "expired",
] as const;

export type QuoteStatus = (typeof QUOTE_STATUSES)[number];
export type QuoteItemInput = z.infer<typeof quoteItemSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type SendQuoteInput = z.infer<typeof sendQuoteSchema>;
