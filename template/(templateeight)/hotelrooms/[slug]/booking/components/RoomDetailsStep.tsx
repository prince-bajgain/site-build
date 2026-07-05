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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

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

// Helpers to bridge between the string dates this component is fed/returns
// and the Date objects the Calendar component works with.
function toDate(value: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

function toDateString(date: Date | undefined): string {
  if (!date) return "";
  // yyyy-MM-dd, matching what the old <input type="date"> produced
  return format(date, "yyyy-MM-dd");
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

  const checkInDate = toDate(checkIn);
  const checkOutDate = toDate(checkOut);
  const todayDate = toDate(today) ?? new Date(new Date().setHours(0, 0, 0, 0));

  const handleCheckInSelect = (date: Date | undefined) => {
    setCheckIn(toDateString(date));
    clearError("checkIn");

    // If the chosen check-out is now before the new check-in, clear it
    // so the user isn't left with an invalid range.
    if (date && checkOutDate && checkOutDate <= date) {
      setCheckOut("");
    }
  };

  const handleCheckOutSelect = (date: Date | undefined) => {
    setCheckOut(toDateString(date));
    clearError("checkOut");
  };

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
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="w-full flex items-center justify-between border-0 border-b border-zinc-300 pb-2 pt-1 text-sm text-left bg-transparent outline-none focus:border-secondary transition-colors"
                style={fieldFont}
              >
                <span className={checkInDate ? "text-[#0d0d0d]" : "text-zinc-400"}>
                  {checkInDate ? format(checkInDate, "PPP") : "Select check-in date"}
                </span>
                <CalendarIcon className="size-4 text-zinc-500" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white border border-zinc-200 shadow-md" align="start">
              <Calendar
                mode="single"
                selected={checkInDate}
                onSelect={handleCheckInSelect}
                disabled={(date) => date < todayDate}
              />
            </PopoverContent>
          </Popover>
          {errors.checkIn && <p className="text-xs text-red-500 mt-0.5">{errors.checkIn}</p>}
        </Field>

        <Field>
          <Label>Check-out Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                disabled={!checkInDate}
                className="w-full flex items-center justify-between border-0 border-b border-zinc-300 pb-2 pt-1 text-sm text-left bg-transparent outline-none focus:border-secondary transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                style={fieldFont}
              >
                <span className={checkOutDate ? "text-[#0d0d0d]" : "text-zinc-400"}>
                  {checkOutDate
                    ? format(checkOutDate, "PPP")
                    : checkInDate
                    ? "Select check-out date"
                    : "Select check-in date first"}
                </span>
                <CalendarIcon className="size-4 text-zinc-500" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white border border-zinc-200 shadow-md" align="start">
              <Calendar
                mode="single"
                selected={checkOutDate}
                onSelect={handleCheckOutSelect}
                // Check-out must be strictly after check-in (or today, if no check-in yet)
                disabled={(date) =>
                  date < (checkInDate ? new Date(checkInDate.getTime() + 86400000) : todayDate)
                }
              />
            </PopoverContent>
          </Popover>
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
              className="w-full border-0 border-b border-zinc-300 rounded-none shadow-none pb-2 pt-1 px-0 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-secondary focus-visible:ring-0 focus-visible:border-secondary transition-colors [&_svg]:text-zinc-500 [&_svg]:size-4"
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
              className="w-full border-0 border-b border-zinc-300 rounded-none shadow-none pb-2 pt-1 px-0 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-secondary focus-visible:ring-0 focus-visible:border-secondary transition-colors [&_svg]:text-zinc-500 [&_svg]:size-4"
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

      <div className="flex">
        <button
          onClick={onContinue}
          className="w-full bg-secondary hover:bg-secondary/90 text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-3.5 cursor-pointer transition-colors"
          style={fieldFont}
        >
          Continue
        </button>
      </div>
    </div>
  );
}