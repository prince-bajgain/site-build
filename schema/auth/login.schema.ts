import { z } from "zod";

export const LoginSchema = z.object({
  username: z.string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().optional(),
});

export type LoginSchemaType = z.infer<typeof LoginSchema>;
