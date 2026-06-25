"use client";

import { CalendarDays } from "lucide-react";
import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { CheckInRoomDetails } from "./check-in-room-summary";
import type { BookingRow } from "@/types/client/dashboard/booking-table.types";

import { toast } from "sonner";

import {
  createReservationWithBooking,
} from "@/services/client/dashboard/reservation.api";

type CheckInGuestFormProps = {
  booking: BookingRow | null;
  room: CheckInRoomDetails;
  selectedRoomId: number;
  onCancel: () => void;
};

export function CheckInGuestForm({
  booking,
  room,
  selectedRoomId,
  onCancel,
}: CheckInGuestFormProps) {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    full_name: booking?.full_name,
    phone: booking?.phone,
    email: booking?.email,
    check_in: booking?.checkIn || new Date().toISOString().split("T")[0],
    check_out: booking?.checkOut || "",
    total_amount: Number(room.price ?? 0),
    paid_amount: 0,
    discount: 0,
    guests: 1,
  });

  useEffect(() => {
    if (!booking) return;

    setFormData((prev) => ({
      ...prev,
      full_name: booking.raw.full_name,
      phone: booking.raw.phone,
      email: booking.raw.email,
      check_in: booking.raw.check_in.split("T")[0],
      check_out: booking.raw.check_out.split("T")[0],
      guests: booking.guestCount,
    }));
  }, [booking]);

  const remainingAmount =
    Number(formData.total_amount) -
    Number(formData.paid_amount) -
    Number(formData.discount);

  const checkInMutation = useMutation({
    mutationFn: async () => {
      if (!booking) {
        throw new Error("Booking not found");
      }

      return createReservationWithBooking({
        booking: Number(booking.raw.id),
        room: selectedRoomId,
        check_in: formData.check_in,
        check_out: formData.check_out,
        guests: Number(formData.guests),
        total_amount: Number(formData.total_amount),
        paid_amount: Number(formData.paid_amount),
        discount: Number(formData.discount),
      });
    },

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["reservations"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["bookings"],
        }),
      ]);

      toast.success("Guest checked in successfully");

      onCancel();
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        error?.message ||
        "Failed to check in guest"
      );
    },
  });

  const handleSubmit = () => {
    if (!booking) {
      toast.error("Booking not found");
      return;
    }

    if (!selectedRoomId) {
      toast.error("Please select a room");
      return;
    }

    if (!formData.check_out) {
      toast.error("Check out date is required");
      return;
    }

    checkInMutation.mutate();
  };

  return (
    <div className="space-y-4 border-t border-border pt-3">
      <h3 className="text-base font-medium text-neutral-8">
        Check In Information
      </h3>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Full Name
          </label>

          <Input
            value={formData.full_name}
            disabled
            className="h-10 rounded-none bg-muted/40"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Phone Number
          </label>

          <Input
            value={formData.phone}
            disabled
            className="h-10 rounded-none bg-muted/40"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Email
          </label>

          <Input
            value={formData.email}
            disabled
            className="h-10 rounded-none bg-muted/40"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Check In Date
          </label>

          <div className="relative">
            <Input
              type="date"
              value={formData.check_in}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  check_in: e.target.value,
                }))
              }
              className="h-10 rounded-none pr-8"
            />

            <CalendarDays className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Check Out Date
          </label>

          <div className="relative">
            <Input
              type="date"
              value={formData.check_out}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  check_out: e.target.value,
                }))
              }
              className="h-10 rounded-none pr-8"
            />

            <CalendarDays className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Guests
          </label>

          <Input
            type="number"
            min={1}
            value={formData.guests}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                guests: Number(e.target.value),
              }))
            }
            className="h-10 rounded-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Total Amount
          </label>

          <Input
            type="number"
            value={formData.total_amount}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                total_amount: Number(e.target.value),
              }))
            }
            className="h-10 rounded-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Paid Amount
          </label>

          <Input
            type="number"
            value={formData.paid_amount}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                paid_amount: Number(e.target.value),
              }))
            }
            className="h-10 rounded-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Discount
          </label>

          <Input
            type="number"
            value={formData.discount}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                discount: Number(e.target.value),
              }))
            }
            className="h-10 rounded-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between bg-warning-2 px-3 py-2">
          <span className="font-medium text-warning-9">
            Paid Amount
          </span>

          <span className="font-semibold text-warning-9">
            Rs. {formData.paid_amount}
          </span>
        </div>

        <div className="flex items-center justify-between bg-primary-6 px-3 py-2 text-white">
          <span className="font-medium">
            Remaining Amount
          </span>

          <span className="font-semibold">
            Rs. {Math.max(remainingAmount, 0)}
          </span>
        </div>

        <div className="flex items-center justify-between border px-3 py-2">
          <span className="font-medium">
            Total Amount
          </span>

          <span className="font-semibold">
            Rs. {formData.total_amount}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          className="h-10 min-w-28 rounded-none"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button
          type="button"
          disabled={checkInMutation.isPending}
          className="h-10 min-w-40 rounded-none bg-primary-6 text-white hover:bg-primary-7"
          onClick={handleSubmit}
        >
          {checkInMutation.isPending
            ? "Checking In..."
            : "Confirm Check In"}
        </Button>
      </div>
    </div>
  );
}