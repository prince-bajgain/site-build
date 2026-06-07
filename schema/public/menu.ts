import { z } from "zod";

export const MenuItemSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  price: z.number(),
  type: z.string(),
  is_visible: z.boolean(),
  category: z.number(),
});
export type MenuItem = z.infer<typeof MenuItemSchema>;

export const MenuItemsPaginationSchema = z.object({
  count: z.number(),
  total_pages: z.number(),
  current_page: z.number(),
  next_page: z.string().nullable(),
  previous_page: z.string().nullable(),
  data: z.array(MenuItemSchema),
});
export type MenuItemsPagination = z.infer<typeof MenuItemsPaginationSchema>;

export const MenuItemsByCategoryResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: MenuItemsPaginationSchema,
});
export type MenuItemsByCategoryResponse = z.infer<typeof MenuItemsByCategoryResponseSchema>;