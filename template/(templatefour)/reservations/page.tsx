"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import GuestInfo from "./component/Guest_Info";
import { useCreateBooking } from "@/hooks/public/booking";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { useCommonHomePageData } from "@/hooks/public/useCommonHomePageData";


const steps = ["Room Details", "Guest Info"];

type Room = {
  id: number;
  name: string;
  room_number?: string;
  capacity?: number;

};

type Step1Errors = {
  checkIn?: string;
  checkOut?: string;
  room?: string;
  guests?: string;
};

type Step2Errors = {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

function inputClass(hasError: boolean) {
  return `w-full bg-background border rounded-xl px-4 py-3 text-sm text-secondary outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-secondary/60 ${hasError ? "border-red-400" : "border-neutral-200"
    }`;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium text-secondary/60 tracking-wide mb-2">
      {children}
    </label>
  );
}

function RoomDetails({
  checkIn, setCheckIn,
  checkOut, setCheckOut,
  room, setRoom,
  guests, setGuests,
  errors, clearError,
  onContinue,
  rooms_Type
}: {
  checkIn: Date | undefined; setCheckIn: (v: Date | undefined) => void;
  checkOut: Date | undefined; setCheckOut: (v: Date | undefined) => void;
  room: string; setRoom: (v: string) => void;
  guests: string; setGuests: (v: string) => void;
  errors: Step1Errors;
  clearError: (f: keyof Step1Errors) => void;
  onContinue: () => void;
  rooms_Type: Room[]
}) {
  const today = new Date().toISOString().split("T")[0];

  const selectedRoom = rooms_Type.find((r) => String(r.id) === room);


  return (
    <>
      <h2
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-3xl font-light text-accent mb-8"
      >
        Room Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {/* Check-In */}
        <div>
          <label className="text-[13px] tracking-[0.18em]  text-secondary font-medium mb-1.5">
            Check-In
            <span className="text-red-500">*</span>
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full h-12 cursor-pointer justify-start text-accent text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                  !checkIn && "font-medium"
                )}
              >
                <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                {checkIn ? format(checkIn, "MMM d, yyyy") : <span>Check-in</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={(date) => {
                  setCheckIn(date);
                  clearError("checkIn");
                }}
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
              />
            </PopoverContent>
          </Popover>
          <FieldError message={errors.checkIn} />
        </div>

        {/* Check-Out */}
        <div>
          <label className="text-[13px] tracking-[0.18em]  text-secondary font-medium mb-1.5">
            Check-Out
            <span className="text-red-500">*</span>
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full h-12 cursor-pointer justify-start text-accent text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                  !checkOut && "font-medium"
                )}
              >
                <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                {checkOut ? format(checkOut, "MMM d, yyyy") : <span>Check-out</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={(date) => {
                  setCheckOut(date);
                  clearError("checkOut");
                }}
                disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
              />
            </PopoverContent>
          </Popover>
          <FieldError message={errors.checkOut} />
        </div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        {/* Room */}
        <div>
          <label className="text-[13px] tracking-[0.18em]  text-secondary font-medium mb-1.5">
            Room Type
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              value={room}
              onChange={(e) => {
                setRoom(e.target.value);
                setGuests(""); // reset guests when room changes
                clearError("room");
              }}
              className="w-full bg-transparent border-b border-secondary py-2 text-sm appearance-none"
            >
              <option value="" disabled>Select Room</option>
              {rooms_Type.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>

          </div>
          <FieldError message={errors.room} />
        </div>

        {/* Guests */}
        <div>
          <label className="text-[13px] tracking-[0.18em]  text-secondary font-medium mb-1.5">
            No of guest
            <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              min={1}
              max={10}
              required
              placeholder="Enter number of guests"
              className="w-full bg-transparent border-b border-secondary py-2 text-sm outline-none"
            />
          </div>
          <FieldError message={errors.guests} />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onContinue}
          className="bg-secondary hover:bg-secondary/90 text-white px-10 py-3 text-sm font-medium rounded-full tracking-wide transition-colors cursor-pointer"
        >
          Continue
        </button>
      </div>
    </>
  );
}

export default function BookingPage() {
  const { data: bannerData } = useBanners();
  const [currentStep, setCurrentStep] = useState(0);
  const { commonHomePageData } = useCommonHomePageData();
  const room_types = commonHomePageData?.room_types || [];

  const searchParams = useSearchParams();

  // Step 1
  const [checkIn, setCheckIn] = useState<Date | undefined>(() => {
    const param = searchParams.get("checkIn");
    return param ? new Date(param) : undefined;
  });
  const [checkOut, setCheckOut] = useState<Date | undefined>(() => {
    const param = searchParams.get("checkOut");
    return param ? new Date(param) : undefined;
  });
  const [room, setRoom] = useState(() => searchParams.get("room") || "");
  const [guests, setGuests] = useState("");

  // Step 2
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
  const [step2Errors, setStep2Errors] = useState<Step2Errors>({});

  const { mutate } = useCreateBooking();

  const clearStep1Error = (field: keyof Step1Errors) =>
    setStep1Errors((prev) => ({ ...prev, [field]: undefined }));

  const clearStep2Error = (field: keyof Step2Errors) =>
    setStep2Errors((prev) => ({ ...prev, [field]: undefined }));

  const validateStep1 = (): boolean => {
    const errors: Step1Errors = {};
    if (!checkIn) errors.checkIn = "Check-in date is required.";
    if (!checkOut) errors.checkOut = "Check-out date is required.";
    else if (checkIn && checkOut <= checkIn)
      errors.checkOut = "Check-out must be after check-in.";
    if (!room) errors.room = "Please select a room.";
    if (!guests) errors.guests = "Please select number of guests.";
    setStep1Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errors: Step2Errors = {};
    if (!firstName.trim()) errors.firstName = "First name is required.";
    if (!lastName.trim()) errors.lastName = "Last name is required.";
    if (!phoneNumber.trim()) errors.phoneNumber = "Phone number is required.";
    if (!email.trim()) errors.email = "Email is required.";
    setStep2Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContinue = () => {
    if (currentStep === 0) {
      if (!validateStep1()) return;
      setCurrentStep(1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    mutate(
      {
        room_type: Number(room),
        full_name: `${firstName} ${lastName}`,
        email: email,
        phone: phoneNumber,
        check_in: checkIn ? format(checkIn, "yyyy-MM-dd") : "",
        check_out: checkOut ? format(checkOut, "yyyy-MM-dd") : "",
        guests: Number(guests),
        special_request: specialRequests,
      },
      {
        onSuccess: () => {
          toast.success("Booking Confirmed!");
          setCurrentStep(0);
          setCheckIn(new Date()); setCheckOut(new Date());
          setRoom(""); setGuests("");
          setFirstName(""); setLastName(""); setPhoneNumber(""); setEmail(""); setSpecialRequests("");
          setStep1Errors({}); setStep2Errors({});
        },
        onError: () => {
          toast.error("Booking failed. Please try again.");
        },
      }
    );
  };

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
        <Image
          src={getImageUrl(bannerData?.booking_page) || "/goa_baech.jpg"}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/38 z-10" />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background text-5xl md:text-6xl lg:text-7xl font-light"
          >
            Book Your Stay
          </h1>
        </div>
      </section>

      <div className="min-h-screen py-14 px-4">
        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((label, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
            ${i === currentStep
                      ? "bg-secondary text-white border border-secondary"
                      : i < currentStep
                        ? " text-accent border border-accent"
                        : "border border-accent text-accent "
                    }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`text-[12px] tracking-[0.18em]  font-medium
            ${i === currentStep ? "text-accent" : "text-accent"}`}
                >
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-24 md:w-36 h-px bg-accent mb-6 mx-1" />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="max-w-2xl mx-auto bg-background rounded-2xl p-8 lg:p-10 shadow-sm">
          {currentStep === 0 && (
            <RoomDetails
              checkIn={checkIn} setCheckIn={setCheckIn}
              checkOut={checkOut} setCheckOut={setCheckOut}
              room={room} setRoom={setRoom}
              guests={guests} setGuests={setGuests}
              errors={step1Errors}
              clearError={clearStep1Error}
              onContinue={handleContinue}
              rooms_Type={room_types}
            />
          )}

          {currentStep === 1 && (
            <GuestInfo
              firstName={firstName}
              lastName={lastName}
              phoneNumber={phoneNumber}
              email={email}
              specialRequests={specialRequests}
              setFirstName={(val: string) => { setFirstName(val); clearStep2Error("firstName"); }}
              setLastName={(val: string) => { setLastName(val); clearStep2Error("lastName"); }}
              setPhoneNumber={(val: string) => { setPhoneNumber(val); clearStep2Error("phoneNumber"); }}
              setEmail={(val: string) => { setEmail(val); clearStep2Error("email"); }}
              setSpecialRequests={setSpecialRequests}
              onBack={handleBack}
              onContinue={handleContinue}
              room={room}
              checkIn={checkIn ? format(checkIn, "yyyy-MM-dd") : ""}
              checkOut={checkOut ? format(checkOut, "yyyy-MM-dd") : ""}
              guests={guests}

            />
          )}
        </div>
      </div>
    </div>
  );
}