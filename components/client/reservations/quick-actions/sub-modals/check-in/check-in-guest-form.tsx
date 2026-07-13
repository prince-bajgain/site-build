"use client"

import { CalendarDays } from "lucide-react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import type { CheckInRoomDetails } from "./check-in-room-summary"

import { toast } from "sonner"
import { checkInReservation } from "@/services/client/dashboard/reservation.api"

type CheckInGuestFormProps = {
  room: CheckInRoomDetails
  onCancel: () => void
}

export function CheckInGuestForm({
  room,
  onCancel,
}: CheckInGuestFormProps) {
  const queryClient = useQueryClient()

  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    check_in: new Date().toISOString().split("T")[0],
    check_out: "",
    total_amount: Number(room.price ?? 0),
    paid_amount: 0,
    discount: 0,
    guests: 1,
  })

  const remainingAmount =
    Number(formData.total_amount) -
    Number(formData.paid_amount) -
    Number(formData.discount)

  const checkInMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        booking: null,
        room: Number(room.value),
        check_in: formData.check_in,
        check_out: formData.check_out,
        total_amount: Number(formData.total_amount),
        paid_amount: Number(formData.paid_amount),
        discount: Number(formData.discount),
        guests: Number(formData.guests),
        full_name: formData.full_name,
        phone: formData.phone,
        email: formData.email,
      }

      return checkInReservation(payload)
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["reservations"],
      })

      toast.success("Guest checked in successfully")
      onCancel()
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        error?.message ||
        "Failed to check in guest"
      )
    },
  })

  const handleSubmit = () => {
    if (!formData.full_name.trim()) {
      toast.error("Full name is required")
      return
    }

    if (!formData.phone.trim()) {
      toast.error("Phone number is required")
      return
    }

    if (!formData.email.trim()) {
      toast.error("Email is required")
      return
    }

    if (!formData.check_out) {
      toast.error("Check out date is required")
      return
    }

    checkInMutation.mutate()
  }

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
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                full_name: e.target.value,
              }))
            }
            className="h-10 rounded-none"
            placeholder="Enter guest name"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Phone Number
          </label>

          <Input
            value={formData.phone}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                phone: e.target.value,
              }))
            }
            className="h-10 rounded-none"
            placeholder="9800000000"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Email
          </label>

          <Input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                email: e.target.value,
              }))
            }
            className="h-10 rounded-none"
            placeholder="guest@example.com"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Check In Date
          </label>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-10 w-full justify-start rounded-none font-normal"
              >
                <CalendarDays className="mr-2 size-4 text-muted-foreground" />
                {formData.check_in
                  ? format(new Date(formData.check_in), "PPP")
                  : "Select date"}
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={
                  formData.check_in ? new Date(formData.check_in) : undefined
                }
                onSelect={(date) =>
                  setFormData((prev) => ({
                    ...prev,
                    check_in: date ? format(date, "yyyy-MM-dd") : "",
                  }))
                }
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">
            Check Out Date
          </label>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-10 w-full justify-start rounded-none font-normal"
              >
                <CalendarDays className="mr-2 size-4 text-muted-foreground" />
                {formData.check_out
                  ? format(new Date(formData.check_out), "PPP")
                  : "Select date"}
              </Button>
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={
                  formData.check_out ? new Date(formData.check_out) : undefined
                }
                onSelect={(date) =>
                  setFormData((prev) => ({
                    ...prev,
                    check_out: date ? format(date, "yyyy-MM-dd") : "",
                  }))
                }
                disabled={(date) =>
                  formData.check_in ? date < new Date(formData.check_in) : false
                }
              />
            </PopoverContent>
          </Popover>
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
            Rs. {remainingAmount > 0 ? remainingAmount : 0}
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
            : "Check In Guest"}
        </Button>
      </div>
    </div>
  )
}