import { z } from "zod";

export const clientSchema = z.object({
  id: z.string(),
  name: z.string(),
  plan: z.enum(["Starter", "Pro", "Enterprise"]),
  purchaseDate: z.string(),
  expiryDate: z.string(),
  phone: z.string(),
  email: z.string(),
  amount: z.number(),
  status: z.enum(["Pending", "Live", "Expired", "Cancelled"]),
});

export type Client = z.infer<typeof clientSchema>;