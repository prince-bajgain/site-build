import { z } from "zod";

export const RoomSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
  price: z.number(),
  main_image: z.string().nullable(),
  capacity: z.number(),
  room_number: z.string(),
  is_booked: z.boolean(),
  room_type: z.number(),
  floor: z.number(),
  facilities: z.array(z.number()),
});

export type Room = z.infer<typeof RoomSchema>;

export const RoomsPaginatedSchema = z.object({
  count: z.number(),
  total_pages: z.number(),
  current_page: z.number(),
  next_page: z.string().nullable(),
  previous_page: z.string().nullable(),
  data: z.array(RoomSchema),
});

export const RoomsResponseSchema = z.object({
  status: z.string(),
  data: RoomsPaginatedSchema,
  message: z.string(),
});

export type RoomsResponse = z.infer<typeof RoomsResponseSchema>;