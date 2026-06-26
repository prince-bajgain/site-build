"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Reservation } from "@/schema/client/reservation/reservation.schema";

import {
  addExpense,
  addIncome,
} from "@/services/client/dashboard/invoice.api";

type RoomServiceModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  allRows: Reservation[];
};

export function RoomServiceModal({
  open,
  onOpenChange,
  allRows,
}: RoomServiceModalProps) {
  const queryClient = useQueryClient();

  const [selectedReservationId, setSelectedReservationId] = useState<number | null>(null);

  const [type, setType] = useState<"expense" | "income">("expense");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  useEffect(()=>{
    console.log("All Rows of reservations:",allRows)
  },[allRows])

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!selectedReservationId) {
        throw new Error("Please select a reservation.");
      }

      const payload = {
        reservation: selectedReservationId,
        amount: Number(amount),
        message,
      };

      if (type === "expense") {
        return addExpense(payload);
      }

      return addIncome(payload);
    },

    onSuccess: () => {
      toast.success(
        `${type === "expense" ? "Expense" : "Income"} added successfully.`
      );

      queryClient.invalidateQueries({
        queryKey: ["reservations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["invoices"],
      });

      setSelectedReservationId(null);
      setType("expense");
      setAmount("");
      setMessage("");

      onOpenChange(false);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        error?.message ||
        "Failed to add room service."
      );
    },
  });

  const handleSubmit = () => {
    if (!selectedReservationId) {
      toast.error("Please select a reservation.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }

    if (!message.trim()) {
      toast.error("Please enter a description.");
      return;
    }

    mutate();
  };

  const activeReservations = allRows.filter((reservation) =>
    ["confirmed", "checked-in", "ongoing"].includes(reservation.status)
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Room Service</DialogTitle>
          <DialogDescription>
            Add a room service charge or income to a reservation.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Reservation */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Reservation</label>

            <Select
              value={selectedReservationId?.toString()}
              onValueChange={(value) =>
                setSelectedReservationId(Number(value))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select reservation" />
              </SelectTrigger>

              <SelectContent>
                {activeReservations.map((reservation) => (
                  <SelectItem
                    key={reservation.id}
                    value={reservation.id.toString()}
                  >
                    #{reservation.id} • {reservation.full_name} • Room{" "}
                    {reservation.room.room_number}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Transaction Type</label>

            <Select
              value={type}
              onValueChange={(value) =>
                setType(value as "expense" | "income")
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="expense">
                  Expense (Guest Charge)
                </SelectItem>

                <SelectItem value="income">
                  Income
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Amount</label>

            <Input
              type="number"
              min="0"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>

            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Room service, Laundry, Mini bar, Food..."
              rows={4}
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Close
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={isPending}
          >
            {isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}

            Add {type === "expense" ? "Expense" : "Income"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}