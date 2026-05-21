import { z } from "zod"

export const ResetPasswordLinkResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.null(),
})

export type ResetPasswordLinkResponse = z.infer<
  typeof ResetPasswordLinkResponseSchema
>