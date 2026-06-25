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
  onOpenChange: (open: boolean) => void;
};

export function CheckInModal({
  open,
  rooms,
  onOpenChange,
}: CheckInModalProps) {
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");

  const { data: facilityItems = [] } = useQuery({
    queryKey: ["client", "dashboard", "facility-items"],
    queryFn: getRoomFacilityItems,
    enabled: open,
  });

  const facilityMap = useMemo(() => {
    const map = new Map<number | string, string>();

    facilityItems.forEach((item) => {
      map.set(item.id, item.name);
      map.set(String(item.id), item.name);
    });

    return map;
  }, [facilityItems]);

  const roomTypeOptions = useMemo(() => {
    const unique = new Map<string, { value: string; label: string }>();

    (rooms ?? []).forEach((room) => {
      const slug = room.room_type?.slug;
      const name = room.room_type?.name;

      if (!slug || !name) return;

      if (!unique.has(slug)) {
        unique.set(slug, { value: slug, label: name });
      }
    });

    return Array.from(unique.values());
  }, [rooms]);

  
  const filteredRooms = useMemo(() => {
    if (!selectedRoomType) return [];

    return rooms.filter(
      (room) => room.room_type?.slug === selectedRoomType
    );
  }, [rooms, selectedRoomType]);

  const roomOptions: CheckInRoomDetails[] = useMemo(() => {
    return filteredRooms.map((room) => ({
      value: String(room.id),
      label: `Room ${room.room_number}`,
      price: room.price,
      roomType: room.room_type?.name ?? "",
      floor: `Floor ${room.floor}`,
      nightlyRate: `Rs ${room.price}`,
      maxOccupancy: String(room.capacity),
      status: "Available",

      facilities: room.facilities.map(
        (facility) =>
          facilityMap.get(facility.name) ??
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


  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={handleModalOpenChange}
      title="Check In"
      description="Select room type and room."
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Room Type
          </label>

          <Select
            value={selectedRoomType}
            onValueChange={(value) => {
              setSelectedRoomType(value);
              setSelectedRoom("");
            }}
          >
            <SelectTrigger className="w-full rounded-none">
              <SelectValue placeholder="Select room type" />
            </SelectTrigger>

            <SelectContent>
              {roomTypeOptions.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedRoomType && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Room
            </label>

            <Select value={selectedRoom} onValueChange={setSelectedRoom}>
              <SelectTrigger className="w-full rounded-none">
                <SelectValue placeholder="Select room" />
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
        )}

        {selectedRoomDetails && (
          <div className="space-y-4 border-t pt-4">
            <CheckInRoomSummary room={selectedRoomDetails} />

            <CheckInGuestForm
              key={selectedRoom}
              room={selectedRoomDetails}
              onCancel={() => handleModalOpenChange(false)}
            />
          </div>
        )}
      </div>
    </QuickActionModalShell>
  );
}