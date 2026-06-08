import { z } from "zod";

//room details schema
export const RoomDetailsSchema = z.object({
  id: z.number(),
  room_number: z.string(),
  room_type: z.string(),
  price_per_night: z.string(), 
});
export type RoomDetails = z.infer<typeof RoomDetailsSchema>;

//booking request schema
export const BookingRequestSchema = z.object({
  room: z.number(),
  full_name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  check_in: z.string(),
  check_out: z.string(),
  guests: z.number(),
});
export type BookingRequest = z.infer<typeof BookingRequestSchema>;

//booking schema
export const BookingSchema = z.object({
  id: z.number(),
  room: z.number(),
  room_details: RoomDetailsSchema,

  full_name: z.string(),
  email: z.string(),
  phone: z.string(),

  check_in: z.string(),
  check_out: z.string(),

  guests: z.number(),

  total_price: z.string(),
  status: z.enum(["pending", "confirmed", "canceled", "completed","cancelled"]),
  created_at: z.string().optional().nullable(),
});
export type Booking = z.infer<typeof BookingSchema>;

//root response schema
export const BookingResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: BookingSchema,
});
export type BookingResponse = z.infer<typeof BookingResponseSchema>;

