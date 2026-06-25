"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { QuickActionModalShell } from "../quick-action-modal-shell";
import { CheckInGuestForm } from "../sub-modals/check-in/check-in-guest-form";
import {
  CheckInRoomSummary,
  type CheckInRoomDetails,
} from "../sub-modals/check-in/check-in-room-summary";

import { getRoomFacilityItems } from "@/services/client/website-builder/rooms/room-facility-item.api";

import type { RoomApiItem } from "@/types/client/website-builder/room-payload.types";
import type { BookingRow } from "@/types/client/dashboard/booking-table.types";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type CheckInModalProps = {
  open: boolean;
  rooms: RoomApiItem[];
  booking: BookingRow | null;
  onOpenChange: (open: boolean) => void;
};

export function CheckInModal({
  open,
  rooms,
  booking,
  onOpenChange,
}: CheckInModalProps) {
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");

  useEffect(()=>{
    console.log("Selected Booking:",booking);
    console.log("Selected Room:",selectedRoom)
    console.log("Rooms:",rooms)
  },[booking,selectedRoom,rooms])


  const { data: facilityItems = [] } = useQuery({
    queryKey: ["client", "dashboard", "facility-items"],
    queryFn: getRoomFacilityItems,
    enabled: open,
  });

  useEffect(() => {
    if (!open || !booking) return;

    setSelectedRoom("");

    const roomTypeSlug =
      (booking as any)?.roomType?.slug ??
      (booking as any)?.room_type?.slug ??
      "";

    setSelectedRoomType(roomTypeSlug);
  }, [booking, open]);

  const facilityMap = useMemo(() => {
    const map = new Map<number | string, string>();

    facilityItems.forEach((item) => {
      map.set(item.id, item.name);
      map.set(String(item.id), item.name);
    });

    return map;
  }, [facilityItems]);

  const filteredRooms = useMemo(() => {
    if (!selectedRoomType) return [];

    return rooms.filter(
      (room) =>
        room.room_type?.slug === selectedRoomType &&
        !(room as any).is_booked
    );
  }, [rooms, selectedRoomType]);

  const roomOptions: CheckInRoomDetails[] = useMemo(() => {
    return filteredRooms.map((room) => ({
      value: String(room.id),
      label: `Room ${room.room_number}`,
      price: room.price,
      roomType: room.room_type?.name ?? "",
      floor: {
        name: `${room.floor.name}`
      },
      nightlyRate: `Rs ${room.price}`,
      maxOccupancy: String(room.capacity),
      status: "Available",

      facilities: room.facilities.map(
        (facility) =>
          facilityMap.get(facility.id) ??
          facilityMap.get(String(facility.id)) ??
          String(facility.id)
      ),

      totalAmount: `Rs ${room.price}`,
      amountLeftToPay: `Rs ${room.price}`,
    }));
  }, [filteredRooms, facilityMap]);

  const selectedRoomDetails = roomOptions.find(
    (room) => room.value === selectedRoom
  );

  const handleModalOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setSelectedRoom("");
      setSelectedRoomType("");
    }

    onOpenChange(nextOpen);
  };

  const roomTypeName =
    (booking as any)?.roomType?.name ??
    (booking as any)?.room_type?.name ??
    "N/A";


  useEffect(()=>{
    console.log("Room Options:",roomOptions)
  },[roomOptions])

  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={handleModalOpenChange}
      title="Check In Guest"
      description="Select an available room and complete check in."
    >
      <div className="space-y-5">
        <div className="rounded-none border bg-muted/20 p-4">
          <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Guest
          </div>

          <div className="mt-2 text-sm font-medium">
            {(booking as any)?.full_name ?? "-"}
          </div>

          <div className="text-xs text-muted-foreground">
            Guest ID: {(booking as any)?.guestId ?? "-"}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Room Type
          </label>

          <div className="flex h-10 items-center rounded-none border bg-muted/30 px-3 text-sm">
            {roomTypeName}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Room Number
          </label>

          <Select value={selectedRoom} onValueChange={setSelectedRoom}>
            <SelectTrigger className="w-full rounded-none">
              <SelectValue placeholder="Select available room" />
            </SelectTrigger>

            <SelectContent>
              {roomOptions.map((room) => (
                <SelectItem key={room.value} value={room.value}>
                  {room.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedRoomDetails && (
          <div className="space-y-4 border-t pt-4">
            <CheckInRoomSummary room={selectedRoomDetails} />

            <CheckInGuestForm
              key={`${selectedRoom}-${booking?.id}`}
              booking={booking}
              room={selectedRoomDetails}
              selectedRoomId={Number(selectedRoom)}
              onCancel={() => handleModalOpenChange(false)}
            />
          </div>
        )}
      </div>
    </QuickActionModalShell>
  );
}