"use client";

import React from "react";
import { Label, Field, fieldFont } from "./FormFields";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RoomDetailsStepProps {
  checkIn: string;
  checkOut: string;
  selectedRoomId: number | string;
  selectedGuests: number;
  roomsList: any[];
  roomCapacity: number;
  today: string;
  errors: Record<string, string>;
  setCheckIn: (val: string) => void;
  setCheckOut: (val: string) => void;
  setRoomId: (id: number) => void;
  setGuests: (count: number) => void;
  clearError: (field: string) => void;
  onContinue: () => void;
}

export default function RoomDetailsStep({
  checkIn,
  checkOut,
  selectedRoomId,
  selectedGuests,
  roomsList,
  roomCapacity,
  today,
  errors,
  setCheckIn,
  setCheckOut,
  setRoomId,
  setGuests,
  clearError,
  onContinue,
}: RoomDetailsStepProps) {
  // Generate options for guests based on room capacity (at least 1 option)
  const guestOptions = Array.from({ length: Math.max(1, roomCapacity) }, (_, i) => i + 1);

  return (
    <div>
      <h2
        className="text-lg font-bold tracking-widest uppercase text-[#0d0d0d] mb-8"
        style={fieldFont}
      >
        Room Details
      </h2>
      
      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
        <Field>
          <Label>Check-in Date</Label>
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => {
              setCheckIn(e.target.value);
              clearError("checkIn");
            }}
            className="w-full border-b border-zinc-300 pb-2 pt-1 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-primary transition-colors placeholder:text-zinc-300"
            style={fieldFont}
          />
          {errors.checkIn && <p className="text-xs text-red-500 mt-0.5">{errors.checkIn}</p>}
        </Field>
        <Field>
          <Label>Checked-out Date</Label>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => {
              setCheckOut(e.target.value);
              clearError("checkOut");
            }}
            className="w-full border-b border-zinc-300 pb-2 pt-1 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-primary transition-colors placeholder:text-zinc-300"
            style={fieldFont}
          />
          {errors.checkOut && <p className="text-xs text-red-500 mt-0.5">{errors.checkOut}</p>}
        </Field>
      </div>

      {/* Room & Guests Custom Select Dropdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
        <Field>
          <Label>Room</Label>
          <Select
            value={selectedRoomId ? String(selectedRoomId) : undefined}
            onValueChange={(val) => setRoomId(Number(val))}
          >
            <SelectTrigger
              className="w-full border-0 border-b border-zinc-300 rounded-none shadow-none pb-2 pt-1 px-0 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-primary focus-visible:ring-0 focus-visible:border-primary focus:border-primary transition-colors [&_svg]:text-zinc-500 [&_svg]:size-4"
              style={fieldFont}
            >
              <SelectValue placeholder="Select Room" />
            </SelectTrigger>
            <SelectContent className="bg-white text-[#0d0d0d] border border-zinc-200 shadow-md font-sans">
              {roomsList.length === 0 ? (
                <div className="p-2 text-xs text-zinc-500">Loading rooms...</div>
              ) : (
                roomsList.map((r: any) => (
                  <SelectItem key={r.id} value={String(r.id)}>
                    {r.name || "Standard Room"} - Room {r.room_number}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <Label>No of Guests</Label>
          <Select
            value={String(selectedGuests)}
            onValueChange={(val) => setGuests(Number(val))}
          >
            <SelectTrigger
              className="w-full border-0 border-b border-zinc-300 rounded-none shadow-none pb-2 pt-1 px-0 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-primary focus-visible:ring-0 focus-visible:border-primary focus:border-primary transition-colors [&_svg]:text-zinc-500 [&_svg]:size-4"
              style={fieldFont}
            >
              <SelectValue placeholder="Select Guests" />
            </SelectTrigger>
            <SelectContent className="bg-white text-[#0d0d0d] border border-zinc-200 shadow-md font-sans">
              {guestOptions.map((g) => (
                <SelectItem key={g} value={String(g)}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onContinue}
          className="bg-primary hover:bg-primary/90 text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-3.5 cursor-pointer transition-colors"
          style={fieldFont}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
