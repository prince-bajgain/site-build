

import { z } from "zod";

//Menu Item Schemas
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

export const MenuItemsResponseSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(MenuItemSchema),
});

export type MenuItem = z.infer<typeof MenuItemSchema>;
export type MenuItemsResponse = z.infer<typeof MenuItemsResponseSchema>;


//Menu Category Schemas
export const MenuCategorySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

export const MenuCategoryListSchema = z.array(MenuCategorySchema);

export type MenuCategory = z.infer<typeof MenuCategorySchema>;