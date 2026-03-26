import { z } from "zod";

export const VerifyOtpSchema = z.object({
  email: z.email("Invalid email address"),
  otp: z.string().length(5, "OTP must be exactly 5 digits").regex(/^\d+$/, "OTP must contain only numbers"),
});

export type VerifyOtpSchemaType = z.infer<typeof VerifyOtpSchema>;
