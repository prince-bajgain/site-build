import { z } from "zod";

//Single Template Schema
export const templateSchema = z.object({
  id: z.coerce.number(),

  name: z.string(),

  content: z.string().optional().nullable(),

  image: z.string().optional().nullable(),

  is_active: z.boolean().optional().nullable(),

  unique_identifier: z.string().optional().nullable(),

  slug: z.string().optional().nullable(),

  version: z.string().optional().nullable(),

  used_by: z.number().optional().default(0),

  created_at: z.string(),

  updated_at: z.string().optional().nullable(),
});

export type Template = z.infer<typeof templateSchema>;


//Pagination Schema
export const paginationSchema = z.object({
  count: z.number(),

  next: z.string().nullable(),

  previous: z.string().nullable(),
});

export type Pagination = z.infer<typeof paginationSchema>;


export const templatesResponseSchema = paginationSchema.extend({
  results: z.array(templateSchema),
});

export type TemplatesResponse = z.infer<typeof templatesResponseSchema>;
