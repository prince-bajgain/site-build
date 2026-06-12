"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const steps = ["Room Details", "Guest Info", "Payment"];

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
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

function inputClass(hasError: boolean) {
  return `w-full bg-background border rounded-xl px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/60 ${
    hasError ? "border-red-400" : "border-neutral-200"
  }`;
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium text-foreground/60 tracking-wide mb-2">
      {children}
    </label>
  );
}

// ─── Step 1: Room Details ───────────────────────────────────────────────────
function RoomDetails({
  checkIn, setCheckIn,
  checkOut, setCheckOut,
  room, setRoom,
  guests, setGuests,
  errors, clearError,
  onContinue,
}: {
  checkIn: string; setCheckIn: (v: string) => void;
  checkOut: string; setCheckOut: (v: string) => void;
  room: string; setRoom: (v: string) => void;
  guests: string; setGuests: (v: string) => void;
  errors: Step1Errors;
  clearError: (f: keyof Step1Errors) => void;
  onContinue: () => void;
}) {
  const today = new Date().toISOString().split("T")[0];
  return (
    <>
      <h2
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-3xl font-light text-foreground mb-8"
      >
        Room Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {/* Check-In */}
        <div>
          <Label>Check-In Date <span className="text-red-500">*</span></Label>
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => { setCheckIn(e.target.value); clearError("checkIn"); }}
            className={inputClass(!!errors.checkIn)}
          />
          <FieldError message={errors.checkIn} />
        </div>

        {/* Check-Out */}
        <div>
          <Label>Check-Out Date <span className="text-red-500">*</span></Label>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => { setCheckOut(e.target.value); clearError("checkOut"); }}
            className={inputClass(!!errors.checkOut)}
          />
          <FieldError message={errors.checkOut} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        {/* Room */}
        <div>
          <Label>Room <span className="text-red-500">*</span></Label>
          <div className="relative">
            <select
              value={room}
              onChange={(e) => { setRoom(e.target.value); clearError("room"); }}
              className={`${inputClass(!!errors.room)} appearance-none pr-10`}
            >
              <option value="" disabled>Select Room</option>
              <option value="1">Standard Room – Room 101</option>
              <option value="2">Deluxe Room – Room 202</option>
              <option value="3">Junior Suite – Room 303</option>
              <option value="4">Executive Suite – Room 404</option>
              <option value="5">Presidential Suite – Room 505</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/60 pointer-events-none" />
          </div>
          <FieldError message={errors.room} />
        </div>

        {/* Guests */}
        <div>
          <Label>No of Guests <span className="text-red-500">*</span></Label>
          <div className="relative">
            <select
              value={guests}
              onChange={(e) => { setGuests(e.target.value); clearError("guests"); }}
              className={`${inputClass(!!errors.guests)} appearance-none pr-10`}
            >
              <option value="" disabled>Select Guests</option>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/60 pointer-events-none" />
          </div>
          <FieldError message={errors.guests} />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onContinue}
          className="bg-primary hover:bg-primary text-background px-10 py-3 text-sm font-medium rounded-full tracking-wide transition-colors cursor-pointer"
        >
          Continue
        </button>
      </div>
    </>
  );
}

// ─── Step 2: Guest Info ─────────────────────────────────────────────────────
function GuestInfo({
  firstName, setFirstName,
  lastName, setLastName,
  phoneNumber, setPhoneNumber,
  specialRequests, setSpecialRequests,
  errors,
  onBack, onContinue,
}: {
  firstName: string; setFirstName: (v: string) => void;
  lastName: string; setLastName: (v: string) => void;
  phoneNumber: string; setPhoneNumber: (v: string) => void;
  specialRequests: string; setSpecialRequests: (v: string) => void;
  errors: Step2Errors;
  onBack: () => void;
  onContinue: () => void;
}) {
  return (
    <>
      <h2
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-3xl font-light text-foreground mb-8"
      >
        Guest Info
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <Label>First Name <span className="text-red-500">*</span></Label>
          <input
            type="text"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={inputClass(!!errors.firstName)}
          />
          <FieldError message={errors.firstName} />
        </div>
        <div>
          <Label>Last Name <span className="text-red-500">*</span></Label>
          <input
            type="text"
            placeholder="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className={inputClass(!!errors.lastName)}
          />
          <FieldError message={errors.lastName} />
        </div>
      </div>

      <div className="mb-6">
        <Label>Phone Number <span className="text-red-500">*</span></Label>
        <input
          type="tel"
          placeholder="+1 000 000 0000"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className={inputClass(!!errors.phoneNumber)}
        />
        <FieldError message={errors.phoneNumber} />
      </div>

      <div className="mb-10">
        <Label>Special Requests</Label>
        <textarea
          rows={4}
          placeholder="Any special requests or preferences..."
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          className={`${inputClass(false)} resize-none`}
        />
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="border border-primary text-primary hover:bg-primary hover:text-background px-10 py-3 text-sm font-medium rounded-full tracking-wide transition-colors cursor-pointer"
        >
          Back
        </button>
        <button
          onClick={onContinue}
          className="bg-primary hover:bg-primary text-background px-10 py-3 text-sm font-medium rounded-full tracking-wide transition-colors cursor-pointer"
        >
          Continue
        </button>
      </div>
    </>
  );
}

// ─── Step 3: Payment ────────────────────────────────────────────────────────
function PaymentInfo({
  onBack, onSubmit,
}: {
  onBack: () => void;
  onSubmit: () => void;
}) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  return (
    <>
      <h2
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
        className="text-3xl font-light text-foreground mb-8"
      >
        Payment
      </h2>

      <div className="mb-6">
        <Label>Name on Card</Label>
        <input
          type="text"
          placeholder="John Doe"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          className={inputClass(false)}
        />
      </div>

      <div className="mb-6">
        <Label>Card Number</Label>
        <input
          type="text"
          placeholder="0000 0000 0000 0000"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          className={inputClass(false)}
        />
      </div>

      <div className="grid grid-cols-2 gap-6 mb-10">
        <div>
          <Label>Expiry Date</Label>
          <input
            type="text"
            placeholder="MM / YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className={inputClass(false)}
          />
        </div>
        <div>
          <Label>CVV</Label>
          <input
            type="password"
            placeholder="•••"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            className={inputClass(false)}
          />
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="border border-primary text-primary hover:bg-primary hover:text-background px-10 py-3 text-sm font-medium rounded-full tracking-wide transition-colors cursor-pointer"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          className="bg-primary hover:bg-primary text-background px-10 py-3 text-sm font-medium rounded-full tracking-wide transition-colors cursor-pointer"
        >
          Confirm Booking
        </button>
      </div>
    </>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────
export default function BookingPage() {
  const {data: bannerData} = useBanners();
  const [currentStep, setCurrentStep] = useState(0);

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [room, setRoom] = useState("");
  const [guests, setGuests] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
  const [step2Errors, setStep2Errors] = useState<Step2Errors>({});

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
    setStep2Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContinue = () => {
    if (currentStep === 0 && !validateStep1()) return;
    if (currentStep === 1 && !validateStep2()) return;
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    alert("Booking confirmed! Thank you for choosing Easy Stay.");
    setCurrentStep(0);
    setCheckIn(""); setCheckOut(""); setRoom(""); setGuests("");
    setFirstName(""); setLastName(""); setPhoneNumber(""); setSpecialRequests("");
    setStep1Errors({}); setStep2Errors({});
  };

  return (
    <div className="bg-[#FBF0E7]">
      {/* Hero Section */}
      <section className="relative h-[380px] md:h-[430px] lg:h-[490px] overflow-hidden">
        <Image
          src={getImageUrl(bannerData?.facilities_page) || "/goa_baech.jpg"}
          alt="Book Your Stay — Easy Stay Hotel"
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
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-sm font-medium transition-all duration-300
                    ${i === currentStep
                      ? "bg-primary text-background border-primary"
                      : i < currentStep
                      ? "bg-primary/20 text-primary border-primary"
                      : "border-background text-foreground/60 bg-background"
                    }`}
                >
                  {i + 1}
                </div>
                <span className="text-[10px] tracking-[0.18em] uppercase font-medium text-foreground/60">
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-24 md:w-36 h-px bg-background mb-6 mx-1" />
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
            />
          )}
          {currentStep === 1 && (
            <GuestInfo
              firstName={firstName} setFirstName={(v) => { setFirstName(v); clearStep2Error("firstName"); }}
              lastName={lastName} setLastName={(v) => { setLastName(v); clearStep2Error("lastName"); }}
              phoneNumber={phoneNumber} setPhoneNumber={(v) => { setPhoneNumber(v); clearStep2Error("phoneNumber"); }}
              specialRequests={specialRequests} setSpecialRequests={setSpecialRequests}
              errors={step2Errors}
              onBack={handleBack}
              onContinue={handleContinue}
            />
          )}
          {currentStep === 2 && (
            <PaymentInfo
              onBack={handleBack}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
}