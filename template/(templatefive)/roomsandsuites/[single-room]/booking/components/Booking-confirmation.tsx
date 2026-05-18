"use client";

import { BookingConfirmation } from "@/types/template5/Booking";

type ConfirmationProps = {
  confirmation: BookingConfirmation;
  onBackToHome: () => void;
};

function formatPrice(amount: number): string {
  return "Rs " + amount.toLocaleString("en-IN");
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function BookingConfirmationScreen({
  confirmation,
  onBackToHome,
}: ConfirmationProps) {
  const { confirmationId, bookingState: s, nights, totalPrice } = confirmation;

  const handleDownload = () => {
    const content = `
BOOKING CONFIRMATION
====================
Confirmation ID: ${confirmationId}

Guest: ${s.firstName} ${s.lastName}
Phone: ${s.phone}

Room: ${s.room?.name} — Room ${s.room?.number}
Check-In: ${formatDate(s.checkinDate)}
Check-Out: ${formatDate(s.checkoutDate)}
Nights: ${nights}
Guests: ${s.guests}
${s.specialRequests ? `Special Requests: ${s.specialRequests}` : ""}

Room Rate: ${formatPrice(s.room?.pricePerNight ?? 0)} / night
Total Charged: ${formatPrice(totalPrice)}

Thank you for choosing us.
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `booking-${confirmationId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fadeUp">
      {/* Success icon */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="w-16 h-16 rounded-full border-2 border-[#1a1a1a] flex items-center justify-center mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <polyline
              points="4,12 9,17 20,7"
              stroke="#1a1a1a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2
          className="text-[2.2rem] sm:text-[2.8rem] font-light text-[#1a1a1a] tracking-[-0.01em] mb-2"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Booking Confirmed
        </h2>
        <p
          className="text-[13px] font-light text-[#888]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Thank you {s.firstName}! Your reservation is confirmed.
        </p>
      </div>

      {/* Booking details card */}
      <div className="border border-[#1a1a1a]">
        {/* Header */}
        <div className="bg-[#1a1a1a] px-5 py-3.5 flex items-center justify-between">
          <span
            className="text-[11px] font-medium tracking-[0.18em] uppercase text-white"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Booking Details
          </span>
          <span
            className="text-[10px] font-medium tracking-widest text-[#C9960C]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {confirmationId}
          </span>
        </div>

        {/* Guest info */}
        <div className="px-5 pt-5 pb-4 border-b border-[#e8e5e0]">
          <p
            className="text-[17px] font-medium text-[#1a1a1a] mb-0.5"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {s.firstName} {s.lastName}
          </p>
          <p
            className="text-[13px] font-light text-[#888]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {s.phone}
          </p>
        </div>

        {/* Details grid */}
        <div className="px-5 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {[
              {
                label: "Room",
                value: `${s.room?.name} — Room ${s.room?.number}`,
              },
              { label: "Check-In Date", value: formatDate(s.checkinDate) },
              { label: "Check-Out Date", value: formatDate(s.checkoutDate) },
              {
                label: "Nights",
                value: `${nights} ${nights === 1 ? "night" : "nights"}`,
              },
              { label: "Room Price", value: formatPrice(totalPrice) },
              ...(s.specialRequests
                ? [{ label: "Special Requests", value: s.specialRequests }]
                : []),
            ].map(({ label, value }) => (
              <div key={label}>
                <p
                  className="text-[9px] font-medium tracking-[0.15em] uppercase text-[#aaa] mb-1"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {label}
                </p>
                <p
                  className="text-[13px] font-light text-[#1a1a1a] leading-snug"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 mt-6">
        <button
          onClick={onBackToHome}
          className="w-full bg-[#1a1a1a] py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-white transition-colors duration-200 hover:bg-[#C9960C]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Back to Home
        </button>
        <button
          onClick={handleDownload}
          className="w-full border border-[#e8e5e0] py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-[#555] transition-all duration-200 hover:border-[#1a1a1a] hover:text-[#1a1a1a]"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          Download Receipt
        </button>
      </div>
    </div>
  );
}
