"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { useCreateBooking } from "@/hooks/public/booking";
import GuestInfo from "./components/GuestInfo";
import PaymentInfo from "./components/PaymentInfo";
import { showAppToast } from "@/components/common/toaster";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";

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

const YourStay = () => {

   const { roomData: rooms = [] } = useCommonRoomPageData();

  const [currentStep, setCurrentStep] = useState(0);

  // Step 1
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [room, setRoom] = useState("");
  const [guests, setGuests] = useState("");

  // Step 2
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
  const [, setStep2Errors] = useState<Step2Errors>({});

  const today = new Date().toISOString().split("T")[0];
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
    mutate(
      {
        room: Number(room),
        full_name: `${firstName} ${lastName}`.trim(),
        email: "guest@example.com", // fallback (backend requires email)
        phone: phoneNumber,
        check_in: checkIn,
        check_out: checkOut,
        guests: Number(guests),
        special_request: specialRequests || "",
      },
      {
        onSuccess: () => {
          showAppToast({
            title: "Booking Confirmed",
            subtitle: "Your booking was submitted successfully!",
          });

          setCurrentStep(0);
          setCheckIn("");
          setCheckOut("");
          setRoom("");
          setGuests("");
          setFirstName("");
          setLastName("");
          setPhoneNumber("");
          setSpecialRequests("");
          setStep1Errors({});
          setStep2Errors({});
        },
        onError: () => {
          showAppToast({
            title: "Error",
            subtitle: "Booking failed. Please try again.",
          });
        },
      }
    );
  };

  const inputBorder = (hasError: boolean) =>
    `w-full bg-transparent border-b py-2 text-sm outline-none ${
      hasError ? "border-red-400" : "border-neutral-9"
    }`;

  return (
    <div>
      {/* HERO */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
        <Image
          src="/hotel-image.jpg"
          alt="Book Your Stay - Hotel Darbar"
          fill
          unoptimized
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35 z-10" />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <h1 className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl">
            Book Your Stay
          </h1>
        </div>
      </section>

      {/* FORM */}
      <div className="bg-neutral-2 min-h-screen py-10 px-4 font-serif">
        {/* STEP INDICATOR */}
        <div className="flex justify-center mb-10 gap-4 flex-wrap">
          {steps.map((label, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-10 h-10 flex items-center justify-center text-sm border ${
                    i === currentStep
                      ? "bg-light-4 text-white"
                      : "border-neutral-9"
                  }`}
                >
                  {i + 1}
                </div>
                <span className="text-[10px] uppercase">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-white shadow-lg p-6 md:p-10">
          {/* STEP 1 */}
          {currentStep === 0 && (
            <>
              <h2 className="text-xl font-bold mb-7">Room Details</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label>Check-in *</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      clearStep1Error("checkIn");
                    }}
                    className={inputBorder(!!step1Errors.checkIn)}
                  />
                  <FieldError message={step1Errors.checkIn} />
                </div>

                <div>
                  <label>Check-out *</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      clearStep1Error("checkOut");
                    }}
                    className={inputBorder(!!step1Errors.checkOut)}
                  />
                  <FieldError message={step1Errors.checkOut} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label>Room *</label>
                  <select
                    value={room}
                    onChange={(e) => {
                      setRoom(e.target.value);
                      clearStep1Error("room");
                    }}
                    className={inputBorder(!!step1Errors.room)}
                  >
                    <option value="">Select Room</option>

                    {rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        Room {r.name} - {r.room_number}
                      </option>
                    ))}

                  </select>
                  <FieldError message={step1Errors.room} />
                </div>

                <div>
                  <label>Guests *</label>
                  <select
                    value={guests}
                    onChange={(e) => {
                      setGuests(e.target.value);
                      clearStep1Error("guests");
                    }}
                    className={inputBorder(!!step1Errors.guests)}
                  >
                    <option value="">Select Guests</option>

                    {rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        Guest {r.capacity}
                      </option>
                    ))}

                  </select>
                  <FieldError message={step1Errors.guests} />
                </div>
              </div>

              <div className="flex justify-end">
                <button onClick={handleContinue} className="bg-black text-white px-6 py-2">
                  Continue
                </button>
              </div>
            </>
          )}

          {/* STEP 2 */}
          {currentStep === 1 && (
            <GuestInfo
              firstName={firstName}
              lastName={lastName}
              phoneNumber={phoneNumber}
              specialRequests={specialRequests}
              setFirstName={(v) => {
                setFirstName(v);
                clearStep2Error("firstName");
              }}
              setLastName={(v) => {
                setLastName(v);
                clearStep2Error("lastName");
              }}
              setPhoneNumber={(v) => {
                setPhoneNumber(v);
                clearStep2Error("phoneNumber");
              }}
              setSpecialRequests={setSpecialRequests}
              onBack={handleBack}
              onContinue={handleContinue}
              room={room}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
            />
          )}

          {/* STEP 3 */}
          {currentStep === 2 && (
            <PaymentInfo
              data={{}}
              onBack={handleBack}
              onSubmit={handleSubmit}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default YourStay;