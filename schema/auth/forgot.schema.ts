import { z } from "zod";

export const ForgotSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export type ForgotSchemaType = z.infer<typeof ForgotSchema>;
