import { z } from "zod";

export const invoiceSchema = z.object({
  id: z.number(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  amount: z.number(),
  invoice_type: z.enum(["income", "expense"]),
  message: z.string().nullable(),
  reservation: z.number(),
});

export const invoicesSchema = z.array(invoiceSchema);

export type Invoice = z.infer<typeof invoiceSchema>;


export type Invoices = z.infer<typeof invoicesSchema>;