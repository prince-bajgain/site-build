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

  total_price: z.string().optional(),
  is_extended: z.boolean().optional(),
  booking_type: z.string().optional(),
  before_extended_check_out: z.string().nullable().optional(),
  special_request: z.string().nullable().optional(),

  checkout_type: z.string().nullable().optional(),
  room: z.number().nullable().optional(),

  status: z.string(),
  room_type: z.number().nullable().optional(),
});

export const BookingResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: BookingSchema,
});