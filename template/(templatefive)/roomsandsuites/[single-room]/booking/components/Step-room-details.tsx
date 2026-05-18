"use client";

import { BookingState, ROOMS } from "@/types/template5/Booking";
import {
  InputField,
  SelectField,
  PrimaryButton,
  SummaryRow,
} from "./Form-fields";

type Step1Props = {
  state: BookingState;
  onChange: (updates: Partial<BookingState>) => void;
  onNext: () => void;
};

function getNights(checkin: string, checkout: string): number {
  if (!checkin || !checkout) return 0;
  const diff =
    (new Date(checkout).getTime() - new Date(checkin).getTime()) /
    (1000 * 60 * 60 * 24);
  return diff > 0 ? diff : 0;
}

function formatPrice(amount: number): string {
  return "Rs " + amount.toLocaleString("en-IN");
}

function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

function getTomorrowString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function Step1RoomDetails({
  state,
  onChange,
  onNext,
}: Step1Props) {
  const nights = getNights(state.checkinDate, state.checkoutDate);
  const total = state.room ? state.room.pricePerNight * nights : 0;
  const canContinue =
    state.checkinDate && state.checkoutDate && nights > 0 && state.room;

  return (
    <div className="animate-fadeUp ">
      <h2
        className="text-[2rem] sm:text-[2.4rem] font-light text-[#1a1a1a] mb-8 tracking-[-0.01em]"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        Room Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 mb-8">
        <InputField
          label="Check-In Date"
          type="date"
          value={state.checkinDate}
          min={getTodayString()}
          onChange={(e) => onChange({ checkinDate: e.target.value })}
        />
        <InputField
          label="Check-Out Date"
          type="date"
          value={state.checkoutDate}
          min={state.checkinDate || getTomorrowString()}
          onChange={(e) => onChange({ checkoutDate: e.target.value })}
        />
        <SelectField
          label="Room"
          value={state.room?.id ?? ""}
          onChange={(e) => {
            const room = ROOMS.find((r) => r.id === e.target.value) ?? null;
            onChange({ room });
          }}
        >
          {ROOMS.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name} — Room {room.number}
            </option>
          ))}
        </SelectField>

        <SelectField
          label="No of Guests"
          value={state.guests}
          onChange={(e) => onChange({ guests: parseInt(e.target.value) })}
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
        </SelectField>
      </div>

      {/* Price summary */}
      <div className="border border-[#e8e5e0] p-5 mb-8">
        <SummaryRow
          label="Room"
          value={
            state.room ? `${state.room.name} — Room ${state.room.number}` : "—"
          }
        />
        <SummaryRow
          label="Guests"
          value={`${state.guests} ${state.guests === 1 ? "Guest" : "Guests"}`}
        />
        <SummaryRow
          label="Duration"
          value={
            nights > 0 ? `${nights} ${nights === 1 ? "night" : "nights"}` : "—"
          }
        />
        <SummaryRow
          label="Rate / Night"
          value={state.room ? formatPrice(state.room.pricePerNight) : "—"}
        />
        <div className="flex items-baseline justify-between pt-4 mt-2 border-t border-[#1a1a1a]">
          <span
            className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Total
          </span>
          <span
            className="text-[1.8rem] font-light text-[#1a1a1a] tracking-[-0.01em]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {nights > 0 && state.room ? formatPrice(total) : "—"}
          </span>
        </div>
      </div>

      <PrimaryButton onClick={onNext} disabled={!canContinue}>
        Continue
      </PrimaryButton>
    </div>
  );
}
