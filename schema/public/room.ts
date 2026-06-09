import { z } from "zod";

//Get All Room
export const RoomSchema = z.object({
  id: z.number(),
  created_at: z.string().nullish(),
  updated_at: z.string().nullish(),

  name: z.string(),
  image: z.string(),
  slug: z.string(),
  price: z.number(),
  main_image: z.string().nullish(),

  capacity: z.number(),
  room_number: z.string(),

  is_booked: z.boolean(),

  room_type: z.object({
    id: z.number(),
    name: z.string(),
    slug: z.string(),
  }).or(z.number()),
  floor: z.number(),

  facilities: z.array(z.number()),
});

export type Room = z.infer<typeof RoomSchema>;



export const RoomsResponseSchema = z.object({
  status: z.string(),
  message: z.string(),

  data: z.object({
    count: z.number(),
    total_pages: z.number().optional(),
    current_page: z.number().optional(),
    next_page: z.string().nullable().optional(),
    previous_page: z.string().nullable().optional(),
    next: z.string().nullable().optional(),
    previous: z.string().nullable().optional(),
    results: z.array(RoomSchema),
  }),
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

//Room Type
export const RoomTypeResponseSchema = z.object({
  id: z.number(),
  created_at: z.string().nullish(),
  updated_at: z.string().nullish(),

  name: z.string(),
  slug: z.string(),

  starting_price: z.number(),

  image: z.string().nullable(),
});

export const RoomTypesListSchema = z.object({
  id: z.number(),
  created_at: z.string().nullish(),
  updated_at: z.string().nullish(),
  name: z.string(),
  slug: z.string(),
  starting_price: z.number(),
  image: z.string().nullable(),
});

export const RoomTypesResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.object({
    count: z.number().optional(),
    results: z.array(RoomTypesListSchema).optional(),
  }),
});

export type RoomType = z.infer<typeof RoomTypesListSchema>;

//Room Facility Schema

export const RoomFacilityItemSchema = z.object({
  id: z.number(),
  created_at: z.string().nullish(),
  updated_at: z.string().nullish(),

  name: z.string(),
  category: z.number(),
});

export const RoomFacilityItemsResponseSchema = z.array(
  RoomFacilityItemSchema
);

export type RoomFacilityItem = z.infer<
  typeof RoomFacilityItemSchema
>;