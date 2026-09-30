import { z } from "zod";

// =============================================================================
// Customer Schemas
// =============================================================================

export const customerSchema = z.object({
  name: z
    .string()
    .min(1, "Customer name is required")
    .max(200, "Name is too long"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  phone: z.string().max(20, "Phone number is too long").optional().or(z.literal("")),
  company: z.string().max(200, "Company name is too long").optional().or(z.literal("")),
  address: z.string().max(500, "Address is too long").optional().or(z.literal("")),
  notes: z.string().max(2000, "Notes are too long").optional().or(z.literal("")),
});

export type CustomerInput = z.infer<typeof customerSchema>;
