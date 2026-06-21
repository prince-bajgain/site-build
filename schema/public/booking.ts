import { z } from "zod";

export const CreateBookingSchema = z.object({
  room_type: z.number(),
  full_name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  check_in: z.string(),
  check_out: z.string(),
  guests: z.union([z.string(), z.number()]),
  special_request: z.string().optional(),
});

export const BookingSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),

  full_name: z.string(),
  email: z.string(),
  phone: z.string(),

  check_in: z.string(),
  check_out: z.string(),

  guests: z.number(),
  total_price: z.string(),

  status: z.string(),
  is_extended: z.boolean(),
  booking_type: z.string(),

  before_extended_check_out: z.string().nullable(),

  special_request: z.string().nullable(),

  room_type: z.number()
});

export const BookingResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: BookingSchema,
});