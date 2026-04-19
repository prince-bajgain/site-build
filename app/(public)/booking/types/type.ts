import { z } from "zod";

export const RoomDetailsSchema = z.object({
  id: z.number(),
  room_number: z.string(),
  room_type: z.string(),
  price_per_night: z.string().transform(Number),
});

export const BookingSchema = z.object({
  id: z.number(),
  room: z.number(),
  room_details: RoomDetailsSchema,
  full_name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  check_in: z.string(),
  check_out: z.string(),
  guests: z.number(),
  total_price: z.string().transform(Number),
  status: z.enum(["pending", "confirmed", "cancelled"]),
  created_at: z.string(),
});

export const BookingResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: BookingSchema,
});

export type Booking = z.infer<typeof BookingSchema>;