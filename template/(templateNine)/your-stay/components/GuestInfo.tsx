"use client";

import { useCreateBooking } from "@/hooks/public/booking";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type GuestInfoProps = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  specialRequests: string;

  setFirstName: (val: string) => void;
  setEmail: (val: string) => void;
  setLastName: (val: string) => void;
  setPhoneNumber: (val: string) => void;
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
  email,
  specialRequests,
  setFirstName,
  setEmail,
  setLastName,
  setPhoneNumber,
  setSpecialRequests,
  room,
  checkIn,
  checkOut,
  guests,
  onBack,
}: GuestInfoProps) {
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();
  const { roomData: rooms = [] } = useCommonRoomPageData();

  const [errors, setErrors] = useState<FieldErrors>({});

  const roomTypeId = Number(room);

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

    if (!Number.isFinite(roomTypeId) || roomTypeId <= 0) {
      toast.error("Room details are still loading. Please try again.");
      return;
    }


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
      onSuccess: (response) => {
        const booking = response.data;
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
          roomPrice: booking.total_price ?? "",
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
    `border-b py-2 text-sm outline-none ${errors[field] ? "border-red-400" : "border-neutral-9"
    }`;

  return (
    <>
      <h2 className="text-xl font-bold text-accent mb-7 font-serif">
        Guest Information
      </h2>

      {/* NAME */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold text-accent">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            value={firstName}
            onChange={(e) => { setFirstName(e.target.value); clearFieldError("firstName"); }}
            className={inputClass("firstName")}
          />
          <FieldError message={errors.firstName} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold text-accent">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            value={lastName}
            onChange={(e) => { setLastName(e.target.value); clearFieldError("lastName"); }}
            className={inputClass("lastName")}
          />
          <FieldError message={errors.lastName} />
        </div>
      </div>

      {/* PHONE + EMAIL + SPECIAL REQUESTS */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold text-accent">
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
          <label className="text-[10px] uppercase font-bold text-accent">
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

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold text-accent">
            Special Requests
          </label>
          <textarea
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            rows={1}
            className="w-full border-b border-neutral-9 py-2 text-sm outline-none resize-none block"
          />
        </div>
      </div>


      {/* BUTTONS */}
      <div className="flex justify-end gap-2">
        <button
          onClick={onBack}
          className="border cursor-pointer border-light-4 text-neutral-1 px-7 py-2 text-[16px] font-serif"
        >
          Back
        </button>
        <button
          onClick={handleContinueClick}
          disabled={isPending}
          className="bg-light-4 cursor-pointer text-neutral-1 px-7 py-2 text-[16px] font-serif"
        >
          {isPending ? "Saving..." : "Continue"}
        </button>
      </div>
    </>
  );
}