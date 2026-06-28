"use client";

import { useState } from "react";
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
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Reservation } from "@/schema/client/reservation/reservation.schema";
import { cancelReservation } from "@/services/client/dashboard/reservation.api";

type CancelReservationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  allRows: Reservation[];
};

export function CancelReservationModal({
  open,
  onOpenChange,
  allRows,
}: CancelReservationModalProps) {
  const queryClient = useQueryClient();

  const [selectedReservationId, setSelectedReservationId] = useState<
    number | null
  >(null);

  const [message, setMessage] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!selectedReservationId) {
        throw new Error("Please select a reservation.");
      }

      return cancelReservation(message, selectedReservationId);
    },

    onSuccess: () => {
      toast.success("Reservation cancelled successfully.");

      queryClient.invalidateQueries({
        queryKey: ["reservations"],
      });

      setSelectedReservationId(null);
      setMessage("");

      onOpenChange(false);
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to cancel reservation."
      );
    },
  });

  const handleSubmit = () => {
    if (!selectedReservationId) {
      toast.error("Please select a reservation.");
      return;
    }

    if (!message.trim()) {
      toast.error("Please enter cancellation reason.");
      return;
    }

    mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Cancel Reservation</DialogTitle>
          <DialogDescription>
            Select a reservation and provide a cancellation reason.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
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
              {allRows
                .filter(
                  (reservation) =>
                    reservation.status !== "cancelled"
                )
                .map((reservation) => (
                  <SelectItem
                    key={reservation.id}
                    value={reservation.id.toString()}
                  >
                    #{reservation.id} - {reservation.full_name} - Room{" "}
                    {reservation.room?.room_number || "not found"}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>

          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter cancellation reason..."
            rows={5}
          />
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
            variant="destructive"
            onClick={handleSubmit}
            disabled={isPending}
          >
            {isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Cancel Reservation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}