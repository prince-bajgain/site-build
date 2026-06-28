"use client";

import { useState } from "react";
import { Inter } from "next/font/google";

const inter = Inter({
    subsets: ["latin"],
});

type PaymentProps = {
  data: any;
  onBack: () => void;
  onSubmit: () => void;
};

export default function Payment({ onBack, onSubmit }: PaymentProps) {
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handleConfirmClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div>
      {/* Title */}
      <h2 
        className="text-2xl md:text-3xl font-light text-primary mb-7"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        Payment Info
      </h2>

      {/* Card Name + Number */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col gap-1">
          <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
            Card Holder Name
          </label>
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="John Doe"
            className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
            Card Number
          </label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            placeholder="1234 5678 9012 3456"
            className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
          />
        </div>
      </div>

      {/* Expiry + CVV */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="flex flex-col gap-1">
          <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
            Expiry Date
          </label>
          <input
            type="text"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            placeholder="MM / YY"
            className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
            CVV
          </label>
          <input
            type="password"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            placeholder="123"
            className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onBack}
          className={`${inter.className} bg-transparent border border-primary/30 text-primary px-7 py-3 text-xs uppercase tracking-widest cursor-pointer hover:bg-primary/10 rounded-none transition-all`}
        >
          Back
        </button>

        <button
          onClick={handleConfirmClick}
          className={`${inter.className} bg-primary hover:bg-primary/90 text-accent px-7 py-3 text-xs uppercase tracking-widest cursor-pointer rounded-none transition-all`}
        >
          Confirm Payment
        </button>
      </div>
    </div>
  );
}