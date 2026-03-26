import { z } from "zod";

export const baseRegisterSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),

  first_name: z
    .string()
    .min(1, { message: "First name is required" }),

  last_name: z
    .string()
    .min(1, { message: "Last name is required" }),

  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[A-Z]/, { message: "Password must contain an uppercase letter" })
    .regex(/[0-9]/, { message: "Password must contain a number" })
    .regex(/[@$!%*?&]/, {
      message: "Password must contain a special character (@$!%*?&)",
    }),
});

export const RegisterSchema = baseRegisterSchema.extend({
  confirmPassword: z.string().min(1, { message: "Please confirm your password" })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type RegisterSchemaType = z.infer<typeof RegisterSchema>;
export type RegisterPayloadType = z.infer<typeof baseRegisterSchema>;
