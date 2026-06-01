import { z } from "zod";

export const PrivacyPolicySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  content: z.string(),
});
export type PrivacyPolicy = z.infer<typeof PrivacyPolicySchema>;

export const PrivacyPolicyResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: PrivacyPolicySchema,
});

export type PrivacyPolicyResponse = z.infer<
  typeof PrivacyPolicyResponseSchema
>;