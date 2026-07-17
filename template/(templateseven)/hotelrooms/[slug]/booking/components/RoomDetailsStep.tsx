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

function toDate(value: string): Date | undefined {
  if (!value) return undefined;
  const parts = value.split("-");
  if (parts.length === 3) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    return new Date(year, month, day);
  }
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

function toDateString(date: Date | undefined): string {
  if (!date) return "";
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
  const guestOptions = Array.from({ length: Math.max(1, roomCapacity) }, (_, i) => i + 1);

  const checkInDate = toDate(checkIn);
  const checkOutDate = toDate(checkOut);
  const todayDate = toDate(today) ?? new Date(new Date().setHours(0, 0, 0, 0));

  const checkInTomorrow = checkInDate ? new Date(checkInDate) : undefined;
  if (checkInTomorrow) {
    checkInTomorrow.setDate(checkInTomorrow.getDate() + 1);
  }

  const handleCheckInSelect = (date: Date | undefined) => {
    setCheckIn(toDateString(date));
    clearError("checkIn");

    if (date && checkOutDate && checkOutDate <= date) {
      setCheckOut("");
    }
  };

  const handleCheckOutSelect = (date: Date | undefined) => {
    setCheckOut(toDateString(date));
    clearError("checkOut");
  };

  return (
    <div style={fontStyle}>
      <h2 className="text-xl font-bold text-accent mb-8" style={fontStyle}>
        Room Details
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <Field>
          <Label>Check-In Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="w-full bg-white border border-accent/20 rounded-xl px-4 h-12 text-sm text-left flex items-center justify-between outline-none focus:border-secondary transition-all cursor-pointer"
                style={fontStyle}
              >
                <span className={checkInDate ? "text-accent font-medium" : "text-accent/40"}>
                  {checkInDate ? format(checkInDate, "MM/dd/yyyy") : "MM/DD/YYYY"}
                </span>
                <CalendarIcon className="size-4 text-accent/40" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white border border-accent/10 shadow-md" align="start">
              <Calendar
                mode="single"
                selected={checkInDate}
                onSelect={handleCheckInSelect}
                disabled={(date) => date < todayDate}
              />
            </PopoverContent>
          </Popover>
          {errors.checkIn && <p className="text-xs text-red-500 mt-1" style={fontStyle}>{errors.checkIn}</p>}
        </Field>

        <Field>
          <Label>Check-Out Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                disabled={!checkInDate}
                className="w-full bg-white border border-accent/20 rounded-xl px-4 h-12 text-sm text-left flex items-center justify-between outline-none focus:border-secondary transition-all disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                style={fontStyle}
              >
                <span className={checkOutDate ? "text-accent font-medium" : "text-accent/40"}>
                  {checkOutDate
                    ? format(checkOutDate, "MM/dd/yyyy")
                    : checkInDate
                    ? "MM/DD/YYYY"
                    : "Select check-in first"}
                </span>
                <CalendarIcon className="size-4 text-accent/40" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-white border border-accent/10 shadow-md" align="start">
              <Calendar
                mode="single"
                selected={checkOutDate}
                onSelect={handleCheckOutSelect}
                disabled={(date) =>
                  date < (checkInTomorrow ?? todayDate)
                }
              />
            </PopoverContent>
          </Popover>
          {errors.checkOut && <p className="text-xs text-red-500 mt-1" style={fontStyle}>{errors.checkOut}</p>}
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <Field>
          <Label>Room</Label>
          <Select
            value={selectedRoomId ? String(selectedRoomId) : undefined}
            onValueChange={(val) => setRoomId(Number(val))}
          >
            <SelectTrigger
              className="!w-full bg-white border border-accent/20 rounded-xl px-4 !h-12 text-sm !text-gray-800 outline-none focus:border-secondary focus-visible:ring-0 focus-visible:border-secondary transition-all shadow-none [&_svg]:text-accent/40 [&_svg]:size-4"
              style={fontStyle}
            >
              <SelectValue placeholder="Select Room" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-accent/10 shadow-md font-sans">
              {roomsList.length === 0 ? (
                <div className="p-2 text-xs text-accent/40">Loading rooms...</div>
              ) : (
                roomsList.map((r: any) => (
                  <SelectItem className="!text-gray-800" key={r.id} value={String(r.id)}>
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
              className="!w-full bg-white border border-accent/20 rounded-xl px-4 !h-12 text-sm !text-gray-800 outline-none focus:border-secondary focus-visible:ring-0 focus-visible:border-secondary transition-all shadow-none [&_svg]:text-accent/40 [&_svg]:size-4"
              style={fontStyle}
            >
              <SelectValue placeholder="Select Guests" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-accent/10 shadow-md font-sans">
              {guestOptions.map((g) => (
                <SelectItem className="!text-gray-800" key={g} value={String(g)}>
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
          className="w-full sm:w-auto bg-secondary hover:opacity-95 text-white text-sm font-bold tracking-wider uppercase px-12 py-3.5 rounded-lg cursor-pointer transition-all text-center"
          style={fontStyle}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

const fontStyle = {
  fontFamily: "Arial, sans-serif",
  fontWeight: 400,
  fontStyle: "normal",
};
