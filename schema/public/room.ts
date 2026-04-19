
import { z } from "zod";

export const RoomSchema = z.object({
  id: z.number(),
  room_number: z.string(),
  floor: z.string().optional(),
  room_type: z.enum(["single", "double", "suite"]).optional(), 
  status: z.enum(["available", "occupied", "maintenance"]).optional(),
  max_occupancy: z.number().optional(),
  price_per_night: z.string(), 
  room_facilities: z.array(z.any()).optional(),
  food_and_dining: z.array(z.any()).optional(),
  leisure_and_wellness: z.array(z.any()).optional(),
  images: z.array(z.any()).optional(),
 created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export const RoomsSchema = z.array(RoomSchema);

export type Room = z.infer<typeof RoomSchema>;