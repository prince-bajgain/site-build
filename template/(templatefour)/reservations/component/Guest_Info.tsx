"use client";

import { useCreateBooking } from "@/hooks/public/booking";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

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

type FieldErrors = {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-0.5">{message}</p>;
}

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

  const [errors, setErrors] = useState<FieldErrors>({});

  const clearFieldError = (field: keyof FieldErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const validate = (): boolean => {
    const newErrors: FieldErrors = {};

    if (!firstName.trim())
      newErrors.firstName = "First name is required.";

    if (!lastName.trim())
      newErrors.lastName = "Last name is required.";

    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (!/^(\+977)?[9][6-9]\d{8}$/.test(phoneNumber)) {
      newErrors.phoneNumber = "Enter a valid Nepali phone number (e.g. 9801234567).";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address (e.g. name@example.com).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinueClick = () => {
    if (!validate()) return;

    const payload = {
      room_type: Number(room),
      full_name: `${firstName} ${lastName}`,
      email,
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
          checkIn,
          checkOut,
          nights: `${nights} night${nights > 1 ? "s" : ""}`,
          roomPrice: data.data.total_price ?? "",
          specialRequests,
        });

        router.push(`/booking/BookingConformation?${params.toString()}`);
      },
      onError: () => {
        toast.error("Failed to save guest info");
      },
    });
  };

  const inputClass = (field: keyof FieldErrors) =>
    `border px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 focus:border-primary transition-colors ${
      errors[field] ? "border-red-400" : "border-neutral-4"
    }`;

  return (
    <>
      <h2 className="text-xl font-bold text-accent mb-7 font-serif">
        Guest Information
      </h2>

      {/* NAME ROW */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-accent">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            value={firstName}
            onChange={(e) => { setFirstName(e.target.value); clearFieldError("firstName"); }}
            placeholder="John"
            className={inputClass("firstName")}
          />
          <FieldError message={errors.firstName} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-accent">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            value={lastName}
            onChange={(e) => { setLastName(e.target.value); clearFieldError("lastName"); }}
            placeholder="Doe"
            className={inputClass("lastName")}
          />
          <FieldError message={errors.lastName} />
        </div>
      </div>

      {/* PHONE + EMAIL ROW */}
      <div className="grid grid-cols-2 gap-6 mb-8">

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-accent">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            value={phoneNumber}
            onChange={(e) => { setPhoneNumber(e.target.value); clearFieldError("phoneNumber"); }}
            placeholder="9801234567"
            className={inputClass("phoneNumber")}
          />
          <FieldError message={errors.phoneNumber} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[9px] uppercase font-bold tracking-widest text-accent">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            value={email}
            onChange={(e) => { setEmail(e.target.value); clearFieldError("email"); }}
            placeholder="name@example.com"
            className={inputClass("email")}
          />
          <FieldError message={errors.email} />
        </div>
      </div>

      {/* SPECIAL REQUESTS */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[9px] uppercase font-bold tracking-widest text-accent">
          Special Requests
        </label>
        <textarea
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Write special requests...."
          rows={2}
          className="border border-neutral-4 px-4 py-2 text-sm outline-none bg-transparent placeholder:text-foreground/5 resize-none transition-colors"
        />
      </div>

      {/* BUTTONS */}
      <div className="flex justify-end mt-5 gap-5">
        <button
          onClick={onBack}
          className="border border-secondary cursor-pointer text-secondary px-8 py-2 text-xs rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-secondary/90 hover:text-background transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleContinueClick}
          disabled={isPending}
          className="bg-secondary cursor-pointer text-neutral-1 px-8 py-3 text-xs rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-secondary/90 disabled:opacity-60 transition-colors"
        >
          {isPending ? "Saving..." : "Continue"}
        </button>
      </div>
    </>
  );
}