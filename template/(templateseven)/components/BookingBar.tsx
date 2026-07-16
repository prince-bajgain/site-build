"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type BookingBarErrors = {
  checkIn?: string;
  checkOut?: string;
  room?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p 
      className="mt-1 text-[11px] font-medium text-red-500 absolute -bottom-5 left-0"
      style={{ fontFamily: "Arial, sans-serif", fontWeight: 400, fontStyle: "normal" }}
    >
      {message}
    </p>
  );
}

export default function BookingBar() {
  const router = useRouter();

  const [checkIn, setCheckIn] = React.useState<Date | undefined>();
  const [checkOut, setCheckOut] = React.useState<Date | undefined>();
  const [room, setRoom] = React.useState<string>("");
  const [errors, setErrors] = React.useState<BookingBarErrors>({});

  const { room_types } = useAppSelector((state) => state.websiteContent);

  const clearFieldError = (field: keyof BookingBarErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const validate = (): boolean => {
    const newErrors: BookingBarErrors = {};

    if (!checkIn) newErrors.checkIn = "Select check-in date.";
    if (!checkOut) newErrors.checkOut = "Select check-out date.";
    else if (checkIn && checkOut < checkIn)
      newErrors.checkOut = "Check-out must be after check-in.";
    if (!room) newErrors.room = "Select room category.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCheckAvailability = () => {
    if (!validate()) return;

    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", format(checkIn, "yyyy-MM-dd"));
    if (checkOut) params.set("checkOut", format(checkOut, "yyyy-MM-dd"));
    if (room) params.set("room", room);

    router.push(`/booking?${params.toString()}`);
  };

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  return (
    <div className="w-full bg-white relative z-20 mt-8 md:-mt-12 lg:-mt-16" style={fontStyle}>
      <div className="container mx-auto p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-6 items-end">
          
          {/* Check-In Date */}
          <div className="flex flex-col space-y-2 relative pb-2" style={fontStyle}>
            <span className="text-xs font-bold uppercase tracking-wider text-accent/50 select-none" style={fontStyle}>
              Check-In
            </span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-12 justify-between text-left font-medium bg-transparent border-0 rounded-none shadow-none px-0 transition-colors focus:ring-0 hover:bg-transparent text-slate-800 aria-expanded:bg-transparent hover:bg-transparent",
                    !checkIn && "text-accent/50"
                  )}
                  style={fontStyle}
                >
                  <span className="text-[15px]" style={fontStyle}>
                    {checkIn ? format(checkIn, "MM/dd/yyyy") : "mm/dd/yyyy"}
                  </span>
                  <CalendarIcon className="h-4 w-4 text-accent/50 mr-1" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 border-none overflow-hidden" align="start">
                <Calendar
                  mode="single"
                  selected={checkIn}
                  onSelect={(date) => {
                    setCheckIn(date);
                    clearFieldError("checkIn");
                  }}
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                />
              </PopoverContent>
            </Popover>
            <FieldError message={errors.checkIn} />
          </div>

          {/* Check-Out Date */}
          <div className="flex flex-col space-y-2 relative pb-2" style={fontStyle}>
            <span className="text-xs font-bold uppercase tracking-wider text-accent/50 select-none" style={fontStyle}>
              Check-Out
            </span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-12 justify-between text-left font-medium bg-transparent border-0 rounded-none shadow-none px-0 transition-colors focus:ring-0 hover:bg-transparent text-slate-800 aria-expanded:bg-transparent hover:bg-transparent",
                    !checkOut && "text-accent/50"
                  )}
                  style={fontStyle}
                >
                  <span className="text-[15px]" style={fontStyle}>
                    {checkOut ? format(checkOut, "MM/dd/yyyy") : "mm/dd/yyyy"}
                  </span>
                  <CalendarIcon className="h-4 w-4 text-accent/50 mr-1" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 border-none overflow-hidden" align="start">
                <Calendar
                  mode="single"
                  selected={checkOut}
                  onSelect={(date) => {
                    setCheckOut(date);
                    clearFieldError("checkOut");
                  }}
                  disabled={(date) =>
                    date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))
                  }
                />
              </PopoverContent>
            </Popover>
            <FieldError message={errors.checkOut} />
          </div>

          <div className="flex flex-col space-y-2 relative pb-2" style={fontStyle}>
            <span className="text-xs font-bold uppercase tracking-wider text-accent/50 select-none" style={fontStyle}>
              Room Category
            </span>
            <Select
              value={room}
              onValueChange={(val) => {
                setRoom(val);
                clearFieldError("room");
              }}
            >
              <SelectTrigger
                className={cn(
                  "w-full h-12 justify-between text-left font-medium bg-transparent border-0 rounded-none shadow-none px-0 transition-colors focus:ring-0 text-slate-800",
                  !room && "text-accent/50"
                )}
                style={fontStyle}
              >
                <SelectValue placeholder="Select a room" style={fontStyle} />
              </SelectTrigger>
              <SelectContent style={fontStyle}>
                {room_types && room_types.length > 0 ? (
                  room_types.map((r) => (
                    <SelectItem key={r.id} value={String(r.id)} style={fontStyle}>
                      {r.name}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="none" disabled style={fontStyle}>
                    No rooms available
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            <FieldError message={errors.room} />
          </div>

          <div className="pt-2 md:pt-0" style={fontStyle}>
            <Button
              onClick={handleCheckAvailability}
              className="w-full lg:w-fit px-6 h-auto py-3 lg:py-4 rounded-md text-white font-semibold transition-all hover:opacity-95 shadow-md flex items-center justify-center cursor-pointer bg-secondary"
              style={fontStyle}
            >
              Check Availability
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}
