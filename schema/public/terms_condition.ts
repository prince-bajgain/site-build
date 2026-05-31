import { z } from "zod";

export const TermsAndConditionsSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  content: z.string(),
});
export type TermsAndConditions = z.infer<typeof TermsAndConditionsSchema>;

export const TermsAndConditionsResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: TermsAndConditionsSchema,
});

export type TermsAndConditionsResponse = z.infer<
  typeof TermsAndConditionsResponseSchema
>;