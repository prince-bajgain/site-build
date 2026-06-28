"use client";

import { useEffect, useMemo, useState } from "react";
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
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ReservationList } from "@/schema/client/reservation/reservation.schema";
import { extendReservation } from "@/services/client/dashboard/reservation.api";

interface ExtendStayModalProps {
  open: boolean;
  allRows: ReservationList;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function ExtendStayModal({
  open,
  allRows,
  onOpenChange,
  onSuccess,
}: ExtendStayModalProps) {
  const [loading, setLoading] = useState(false);
  const [selectedReservationId, setSelectedReservationId] = useState("");
  const [extendedDate, setExtendedDate] = useState("");

  const filteredReservations = useMemo(() => {
    return (allRows ?? []).filter(
      (reservation) => reservation.status === "ongoing"
    );
  }, [allRows]);

  const handleExtendStay = async () => {
    if (!selectedReservationId) {
      toast.error("Please select a reservation.");
      return;
    }

    if (!extendedDate) {
      toast.error("Please select an extended checkout date.");
      return;
    }

    try {
      setLoading(true);

      await extendReservation(
        extendedDate,
        Number(selectedReservationId)
      );

      toast.success("Reservation extended successfully.");

      setSelectedReservationId("");
      setExtendedDate("");

      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
        error?.response?.data?.detail ||
        "Failed to extend reservation."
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
          <DialogTitle>Extend Stay</DialogTitle>
          <DialogDescription>
            Select a reservation and choose a new checkout date.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Reservation
            </label>

            <Select
              value={selectedReservationId}
              onValueChange={setSelectedReservationId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select reservation" />
              </SelectTrigger>

              <SelectContent>
                {filteredReservations.map((reservation: any) => (
                  <SelectItem
                    key={reservation.id}
                    value={String(reservation.id)}
                  >
                    {reservation.full_name} - Room{" "}
                    {reservation.room?.room_number || ": Not found"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Extended Checkout Date
            </label>

            <Input
              type="date"
              value={extendedDate}
              onChange={(e) =>
                setExtendedDate(e.target.value)
              }
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            onClick={handleExtendStay}
            disabled={
              loading ||
              !selectedReservationId ||
              !extendedDate
            }
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            Extend Stay
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}