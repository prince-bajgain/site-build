import { z } from "zod";

export const ReservationStatusSchema = z.enum([
  "pending",
  "booked",
  "checked-in",
  "checked-out",
  "canceled",
  "cancelled",
  "completed",
  "ongoing",
]);

export const BookingSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  full_name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  check_in: z.string(),
  check_out: z.string(),
  guests: z.number(),
  status: z.string(),
  room_type: z.number().nullable(),
});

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
  menu_items: z.array(z.number()),
});

export const ReservationSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  check_in: z.string(),
  check_out: z.string(),
  total_amount: z.number(),
  full_name: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  status: ReservationStatusSchema,
  paid_amount: z.number(),
  discount: z.number(),
  remaining_amount: z.number().nullable(),
  is_extended: z.boolean(),
  extended_date: z.string().nullable(),
  guests: z.number().nullable(),
  booking: BookingSchema.nullable(),
  room: RoomSchema.nullable(),
});

export const ReservationDashboardSchema = z.object({
  total_guests: z.number(),
  total_bookings: z.number(),
  total_completed: z.number(),
  total_ongoing: z.number(),
});

export const ReservationListSchema = z.array(ReservationSchema);

export type ReservationDashboard = z.infer<typeof ReservationDashboardSchema>;
export type ReservationStatus =
  z.infer<typeof ReservationStatusSchema>;
export type ReservationList = z.infer<typeof ReservationListSchema>;
export type Reservation = z.infer<typeof ReservationSchema>;