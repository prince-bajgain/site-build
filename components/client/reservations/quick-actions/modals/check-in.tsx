"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { QuickActionModalShell } from "../quick-action-modal-shell";
import { CheckInGuestForm } from "../sub-modals/check-in/check-in-guest-form";
import {
  CheckInRoomSummary,
  type CheckInRoomDetails,
} from "../sub-modals/check-in/check-in-room-summary";

import { getRoomsbyParams } from "@/services/client/website-builder/rooms/room.api";
import { getRoomFacilityItems } from "@/services/client/website-builder/rooms/room-facility-item.api";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";



type CheckInModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CheckInModal({
  open,
  onOpenChange,
}: CheckInModalProps) {
  const [selectedRoomType, setSelectedRoomType] =
    useState("");

  const [selectedRoom, setSelectedRoom] =
    useState("");

  const { data: rooms = [] } = useQuery({
    queryKey: ["client", "dashboard", "rooms"],
    queryFn: () => getRoomsbyParams(false),
    enabled: open,
  });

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
    const unique = new Map();

    rooms.forEach((room: any) => {
      if (!unique.has(room.room_type)) {
        unique.set(room.room_type, {
          value: String(room.room_type),
          label: room.name,
        });
      }
    });

    return Array.from(unique.values()) as {
      value: string;
      label: string;
    }[];
  }, [rooms]);

  const filteredRooms = useMemo(() => {
    if (!selectedRoomType) return [];

    return rooms.filter(
      (room: any) =>
        String(room.room_type) === selectedRoomType
    );
  }, [rooms, selectedRoomType]);

  useEffect(()=>{
    console.log("Filtered Rooms:",filteredRooms);
    
  },[filteredRooms])

  const roomOptions: CheckInRoomDetails[] =
    useMemo(() => {
      return filteredRooms.map((room: any) => ({
        value: String(room.id),
        label: `Room ${room.room_number}`,
        price: room.price,
        roomType: room.name,
        floor: `Floor ${room.floor}`,
        nightlyRate: `Rs ${room.price}`,
        maxOccupancy: String(room.capacity),
        status: room.is_booked
          ? "Occupied"
          : "Available",

        facilities:
          room.facilities?.map(
            (facilityId: number | string) =>
              facilityMap.get(facilityId) ??
              facilityMap.get(String(facilityId)) ??
              String(facilityId)
          ) ?? [],

        totalAmount: `Rs ${room.price}`,
        amountLeftToPay: `Rs ${room.price}`,
      }));
    }, [filteredRooms, facilityMap]);

  const selectedRoomDetails = roomOptions.find(
    (room) => room.value === selectedRoom
  );

  const handleModalOpenChange = (
    nextOpen: boolean
  ) => {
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
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Room Type
        </label>

        <Select
          value={selectedRoomType}
          onValueChange={(value) => {
            setSelectedRoomType(value);
            setSelectedRoom("");
          }}
        >
          <SelectTrigger className="rounded-none">
            <SelectValue placeholder="Select room type" />
          </SelectTrigger>

          <SelectContent>
            {roomTypeOptions.map((type) => (
              <SelectItem
                key={type.value}
                value={type.value}
              >
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedRoomType && (
        <div className="space-y-2">
          <label className="text-sm font-medium">
            Room
          </label>

          <Select
            value={selectedRoom}
            onValueChange={setSelectedRoom}
          >
            <SelectTrigger className="rounded-none">
              <SelectValue placeholder="Select room" />
            </SelectTrigger>

            <SelectContent>
              {roomOptions.map((room) => (
                <SelectItem
                  key={room.value}
                  value={room.value}
                >
                  {room.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {selectedRoomDetails && (
        <div className="space-y-4">
          <CheckInRoomSummary
            room={selectedRoomDetails}
          />

          <CheckInGuestForm
            key={selectedRoom}
            room={selectedRoomDetails}
            onCancel={() =>
              handleModalOpenChange(false)
            }
          />
        </div>
      )}
    </QuickActionModalShell>
  );
}