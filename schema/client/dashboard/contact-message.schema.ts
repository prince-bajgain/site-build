import z from "zod";

export const ContactMessageSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export type ContactMessage = z.infer<typeof ContactMessageSchema>;

export const ContactMessagesSchema = z.array(
  ContactMessageSchema
);

export type ContactMessages = z.infer<
  typeof ContactMessagesSchema
>;