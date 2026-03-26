import { z } from "zod";

export const baseResetPasswordSchema = z.object({
  new_password: z
    .string()
    .min(8, "New password must be at least 8 characters")
    .regex(/[A-Z]/, "New password must contain an uppercase letter")
    .regex(/[0-9]/, "New password must contain a number")
    .regex(/[@$!%*?&]/, "New password must contain a special character (@$!%*?&)")
});

export const ResetPasswordSchema = baseResetPasswordSchema.extend({
  confirmPassword: z.string().min(1, { message: "Please confirm your password" })
}).refine((data) => data.new_password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type ResetPasswordSchemaType = z.infer<typeof ResetPasswordSchema>;
export type ResetPasswordPayloadType = z.infer<typeof baseResetPasswordSchema>;
