"use client";

import { BookingState } from "@/types/template5/Booking";
import {
  InputField,
  TextareaField,
  PrimaryButton,
  SecondaryButton,
} from "./Form-fields";

type Step2Props = {
  state: BookingState;
  onChange: (updates: Partial<BookingState>) => void;
  onNext: () => void;
  onBack: () => void;
};

export default function Step2GuestInfo({
  state,
  onChange,
  onNext,
  onBack,
}: Step2Props) {
  const canContinue =
    state.firstName.trim() && state.lastName.trim() && state.phone.trim();

  return (
    <div className="animate-fadeUp">
      <h2
        className="text-[2rem] sm:text-[2.4rem] font-light text-[#1a1a1a] mb-8 tracking-[-0.01em]"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        Guest Information
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mb-10">
        <InputField
          label="First Name"
          type="text"
          placeholder="John"
          value={state.firstName}
          onChange={(e) => onChange({ firstName: e.target.value })}
        />
        <InputField
          label="Last Name"
          type="text"
          placeholder="Doe"
          value={state.lastName}
          onChange={(e) => onChange({ lastName: e.target.value })}
        />
        <InputField
          label="Phone Number"
          type="tel"
          placeholder="9XXXXXXXXX"
          value={state.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
        />
        <TextareaField
          label="Special Requests"
          placeholder="Write your special requests…"
          value={state.specialRequests}
          onChange={(e) => onChange({ specialRequests: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-3">
        <PrimaryButton onClick={onNext} disabled={!canContinue}>
          Continue
        </PrimaryButton>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
      </div>
    </div>
  );
}
