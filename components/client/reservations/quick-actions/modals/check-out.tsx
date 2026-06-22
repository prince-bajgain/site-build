"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  checkOutReservation,
} from "@/services/client/dashboard/check-in.api";
import { ReservationList } from "@/schema/client/reservation/reservation.schema";


interface CheckOutModalProps {
  open: boolean;
  allRows: ReservationList,
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function CheckOutModal({
  open,
  onOpenChange,
  allRows,
  onSuccess,
}: CheckOutModalProps) {
  const [loading, setLoading] = useState(false);
  const [fetchingReservations, setFetchingReservations] = useState(false);
  const [reservations, setReservations] = useState<ReservationList>([]);
  const [selectedReservationId, setSelectedReservationId] =
    useState<string>("");

  useEffect(() => {
    if (!open) return;

    setReservations(allRows)
  }, [open,allRows]);

  const handleCheckout = async () => {
    if (!selectedReservationId) {
      toast.error("Please select a reservation.");
      return;
    }

    try {
      setLoading(true);

      await checkOutReservation(Number(selectedReservationId));

      toast.success("Guest has been checked out successfully.");

      setSelectedReservationId("");
      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.detail ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!loading) {
          onOpenChange(value);
        }
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Check Out Guest</DialogTitle>
          <DialogDescription>
            Select a checked-in reservation to checkout.
          </DialogDescription>
        </DialogHeader>

        {fetchingReservations ? (
          <div className="flex items-center justify-center py-6">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        ) : (
          <Select
            value={selectedReservationId}
            onValueChange={setSelectedReservationId}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select reservation" />
            </SelectTrigger>

            <SelectContent>
              {reservations.map((reservation) => (
                <SelectItem
                  key={reservation.id}
                  value={String(reservation.id)}
                >
                  {reservation.id} - Room {reservation.room.id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            onClick={handleCheckout}
            disabled={
              loading ||
              fetchingReservations ||
              !selectedReservationId
            }
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Checkout
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}