import { z } from "zod";

//Get All Room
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

//Get Single Room
export const RoomTypeSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
  starting_price: z.number(),
  image: z.string().nullable(),
});


export const FloorSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});


export const FacilitySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  category: z.number(),
});


export const RoomDetailSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  price: z.number(),
  capacity: z.number(),
  room_number: z.string(),
  main_image: z.string().nullable(),

  room_type: RoomTypeSchema,
  floor: FloorSchema,

  facilities: z.array(FacilitySchema),
  room_image: z.array(z.any()),
});


export const RoomDetailResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: RoomDetailSchema,
});

export type RoomDetail = z.infer<typeof RoomDetailSchema>;

//Get All Room Facility Category

export const RoomFacilityCategorySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

export const RoomFacilityCategoryListSchema = z.array(
  RoomFacilityCategorySchema
);

export const RoomFacilityCategoryResponseSchema = z.object({
  status: z.string(),
  message: z.string().optional(),
  data: RoomFacilityCategoryListSchema,
});

export type RoomFacilityCategory = z.infer<
  typeof RoomFacilityCategorySchema
>;