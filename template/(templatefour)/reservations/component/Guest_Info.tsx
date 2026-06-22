"use client";

import { useCreateBooking } from "@/hooks/public/booking";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type GuestInfoProps = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  specialRequests: string;

  setFirstName: (val: string) => void;
  setLastName: (val: string) => void;
  setPhoneNumber: (val: string) => void;
  setEmail: (val: string) => void;
  setSpecialRequests: (val: string) => void;


  room: string;
  checkIn: string;
  checkOut: string;
  guests: string;

  onBack: () => void;
  onContinue: () => void;
};

export default function GuestInfo({
  firstName,
  lastName,
  phoneNumber,
  specialRequests,
  setFirstName,
  setLastName,
  setPhoneNumber,
  setSpecialRequests,
  email,
  setEmail,
  room,
  checkIn,
  checkOut,
  guests,
  onBack,
  onContinue,
}: GuestInfoProps) {

  const router = useRouter();

  const { mutate, isPending } = useCreateBooking();
  const { roomData: rooms = [] } = useCommonRoomPageData();

  const [touched, setTouched] = useState({
    firstName: false,
    lastName: false,
    phoneNumber: false,
    email: false,
  });

  const isPhoneValid = /^(\+977)?[9][6-9]\d{8}$/.test(phoneNumber);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleContinueClick = () => {
    // validation
    if (!firstName || !lastName || !phoneNumber || !isPhoneValid || !email || !isEmailValid) {
      setTouched({
        firstName: true,
        lastName: true,
        phoneNumber: true,
        email: true,
      });
      return;
    }

    //  CREATE PARTIAL BOOKING IN API
    const payload = {
      room_type: Number(room),
      full_name: `${firstName} ${lastName}`,
      email: email,
      phone: phoneNumber,
      check_in: checkIn,
      check_out: checkOut,
      guests: Number(guests),
      special_request: specialRequests,
    };

    mutate(payload, {
      onSuccess: (data) => {
        toast.success("Booking confirmed!");

        const roomData = rooms.find((r: any) => String(r.id) === String(room));
        const roomName = roomData ? `${roomData.name}` : room;

        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const nights = Math.ceil(
          (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        const params = new URLSearchParams({
          guestName: `${firstName} ${lastName}`,
          phone: phoneNumber,
          room: roomName,
          checkIn: checkIn,
          checkOut: checkOut,
          nights: `${nights} night${nights > 1 ? "s" : ""}`,
          roomPrice: data.data.total_price ?? "",
          specialRequests: specialRequests,
        });
        router.push(`/booking/BookingConformation?${params.toString()}`);
      },
      onError: () => {
        toast.error("Failed to save guest info");
      },
    });
  };

  const showError = (field: keyof typeof touched, value: string) =>
    touched[field] && !value;

  return (
    <>
      <h2 className="text-xl font-bold text-foreground mb-7 font-serif">
        Guest Information
      </h2>

      {/* NAME ROW */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-neutral-11">
            First Name
          </label>
          <input
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
            placeholder="John"
            className="border border-neutral-4 px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 focus:border-primary transition-colors"
          />
          {showError("firstName", firstName) && (
            <p className="text-red-500 text-xs">Required</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-neutral-11">
            Last Name
          </label>
          <input
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
            placeholder="Doe"
            className="border border-neutral-4 px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 focus:border-primary transition-colors"
          />
          {showError("lastName", lastName) && (
            <p className="text-red-500 text-xs">Required</p>
          )}
        </div>
      </div>

      {/* PHONE + SPECIAL REQUESTS ROW */}
      <div className="grid grid-cols-2 gap-6 mb-8">

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-neutral-11">
            Phone Number
          </label>
          <input
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
            placeholder="9XXXXXXXXX"
            className="border border-neutral-4 px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 focus:border-primary transition-colors"
          />
          {touched.phoneNumber && !phoneNumber && (
            <p className="text-red-500 text-xs">Required</p>
          )}
          {touched.phoneNumber && phoneNumber && !isPhoneValid && (
            <p className="text-red-500 text-xs">Invalid phone number</p>
          )}
        </div>

        {/* Email */}

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-neutral-11">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            placeholder="[EMAIL_ADDRESS]"
            className="border border-neutral-4 px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 focus:border-primary transition-colors"
          />
          {showError("email", email) && (
            <p className="text-red-500 text-xs">Required</p>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-[9px] uppercase font-bold tracking-widest text-neutral-11">
          Special Requests
        </label>
        <textarea
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Write special requests...."
          rows={2}
          className="border border-neutral-4 px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 resize-none  transition-colors"
        />
      </div>

      {/* BUTTONS */}
      <div className="flex justify-end mt-5 gap-5">
        <button
          onClick={onBack}
          className="border border-primary cursor-pointer text-primary px-8 py-2 text-xs rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-primary/90 hover:text-background transition-colors"
        >
          Back
        </button>

        <button
          onClick={handleContinueClick}
          disabled={isPending}
          className="bg-primary cursor-pointer text-neutral-1 px-8 py-3 text-xs rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-primary/90 disabled:opacity-60 transition-colors"
        >
          {isPending ? "Saving..." : "Continue"}
        </button>
      </div>
    </>
  );
}