"use client";

import { useState } from "react";
import {
  BookingState,
  BookingConfirmation,
  INITIAL_BOOKING_STATE,
} from "@/types/template5/Booking";
import Step3Payment from "./Step-payment";
import Step2GuestInfo from "./Step-geust-info";
import BookingStepper from "./Booking-stepper";
import Step1RoomDetails from "./Step-room-details";
import BookingConfirmationScreen from "./Booking-confirmation";

function getNights(checkin: string, checkout: string): number {
  if (!checkin || !checkout) return 0;
  const diff =
    (new Date(checkout).getTime() - new Date(checkin).getTime()) /
    (1000 * 60 * 60 * 24);
  return diff > 0 ? diff : 0;
}

function generateConfirmationId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `BK-${year}-${rand}`;
}

export default function BookingFlow() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [state, setState] = useState<BookingState>(INITIAL_BOOKING_STATE);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null,
  );

  const onChange = (updates: Partial<BookingState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const nights = getNights(state.checkinDate, state.checkoutDate);
  const totalPrice = state.room ? state.room.pricePerNight * nights : 0;

  const handleConfirm = () => {
    const conf: BookingConfirmation = {
      confirmationId: generateConfirmationId(),
      bookingState: { ...state },
      nights,
      totalPrice,
    };
    setConfirmation(conf);
    setStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToHome = () => {
    setState(INITIAL_BOOKING_STATE);
    setConfirmation(null);
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goTo = (s: 1 | 2 | 3) => {
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f5f4f1] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-2xl">
        {/* Stepper — hidden on confirmation */}
        {step < 4 && <BookingStepper currentStep={step} />}

        {/* Card */}
        <div className="bg-white border border-[#e8e5e0] p-5 md:p-6">
          {step === 1 && (
            <Step1RoomDetails
              state={state}
              onChange={onChange}
              onNext={() => goTo(2)}
            />
          )}
          {step === 2 && (
            <Step2GuestInfo
              state={state}
              onChange={onChange}
              onNext={() => goTo(3)}
              onBack={() => goTo(1)}
            />
          )}
          {step === 3 && (
            <Step3Payment
              state={state}
              nights={nights}
              totalPrice={totalPrice}
              onChange={onChange}
              onConfirm={handleConfirm}
              onBack={() => goTo(2)}
            />
          )}
          {step === 4 && confirmation && (
            <BookingConfirmationScreen
              confirmation={confirmation}
              onBackToHome={handleBackToHome}
            />
          )}
        </div>
      </div>
    </div>
  );
}
