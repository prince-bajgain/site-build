import { z } from "zod";

export const ChangePasswordSchema = z.object({
  old_password: z.string().min(1, "Old password is required"),
  new_password: z
    .string()
    .min(8, "New password must be at least 8 characters")
    .regex(/[A-Z]/, "New password must contain an uppercase letter")
    .regex(/[0-9]/, "New password must contain a number")
    .regex(/[@$!%*?&]/, "New password must contain a special character (@$!%*?&)")
});

export type ChangePasswordSchemaType = z.infer<typeof ChangePasswordSchema>;
