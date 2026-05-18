"use client";

import { BookingState } from "@/types/template5/Booking";
import {
  InputField,
  PrimaryButton,
  SecondaryButton,
  SummaryRow,
} from "./Form-fields";

type Step3Props = {
  state: BookingState;
  nights: number;
  totalPrice: number;
  onChange: (updates: Partial<BookingState>) => void;
  onConfirm: () => void;
  onBack: () => void;
};

function formatPrice(amount: number): string {
  return "Rs " + amount.toLocaleString("en-IN");
}

function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, "")
    .substring(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").substring(0, 4);
  if (digits.length > 2)
    return digits.substring(0, 2) + " / " + digits.substring(2);
  return digits;
}

export default function Step3Payment({
  state,
  nights,
  totalPrice,
  onChange,
  onConfirm,
  onBack,
}: Step3Props) {
  const canConfirm =
    state.cardholderName.trim() &&
    state.cardNumber.replace(/\s/g, "").length === 16 &&
    state.expiry.length >= 7 &&
    state.cvv.length >= 3;

  return (
    <div className="animate-fadeUp">
      <h2
        className="text-[2rem] sm:text-[2.4rem] font-light text-[#1a1a1a] mb-8 tracking-[-0.01em]"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        Payment
      </h2>

      {/* Booking summary recap */}
      <div className="border border-[#e8e5e0] p-5 mb-8">
        <SummaryRow
          label="Room"
          value={
            state.room ? `${state.room.name} — Room ${state.room.number}` : "—"
          }
        />
        <SummaryRow
          label="Guest"
          value={`${state.firstName} ${state.lastName}`}
        />
        <SummaryRow
          label="Duration"
          value={`${nights} ${nights === 1 ? "night" : "nights"}`}
        />
        <div className="flex items-baseline justify-between pt-4 mt-2 border-t border-[#1a1a1a]">
          <span
            className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Amount Due
          </span>
          <span
            className="text-[1.8rem] font-light text-[#1a1a1a] tracking-[-0.01em]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {formatPrice(totalPrice)}
          </span>
        </div>
      </div>

      {/* Card badges */}
      <div className="flex items-center gap-2 mb-6">
        {["VISA", "MC", "AMEX"].map((brand) => (
          <span
            key={brand}
            className="border border-[#e8e5e0] px-3 py-1 text-[10px] font-semibold tracking-[0.05em] text-[#555]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {brand}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mb-10">
        <InputField
          label="Cardholder Name"
          type="text"
          placeholder="As it appears on card"
          value={state.cardholderName}
          className="sm:col-span-2"
          onChange={(e) => onChange({ cardholderName: e.target.value })}
        />
        <InputField
          label="Card Number"
          type="text"
          placeholder="•••• •••• •••• ••••"
          value={state.cardNumber}
          className="sm:col-span-2"
          maxLength={19}
          onChange={(e) =>
            onChange({ cardNumber: formatCardNumber(e.target.value) })
          }
        />
        <InputField
          label="Expiry"
          type="text"
          placeholder="MM / YY"
          value={state.expiry}
          maxLength={7}
          onChange={(e) => onChange({ expiry: formatExpiry(e.target.value) })}
        />
        <InputField
          label="CVV"
          type="password"
          placeholder="•••"
          value={state.cvv}
          maxLength={4}
          onChange={(e) =>
            onChange({ cvv: e.target.value.replace(/\D/g, "").substring(0, 4) })
          }
        />
      </div>

      <div className="flex flex-col gap-3">
        <PrimaryButton onClick={onConfirm} disabled={!canConfirm}>
          Confirm Booking
        </PrimaryButton>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
      </div>
    </div>
  );
}
