"use client";

import React from "react";
import { Label, Field, Input, fieldFont } from "./FormFields";

interface PaymentStepProps {
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  isPending: boolean;
  setCardName: (val: string) => void;
  setCardNumber: (val: string) => void;
  setCardExpiry: (val: string) => void;
  setCardCvc: (val: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export default function PaymentStep({
  cardName,
  cardNumber,
  cardExpiry,
  cardCvc,
  isPending,
  setCardName,
  setCardNumber,
  setCardExpiry,
  setCardCvc,
  onBack,
  onContinue,
}: PaymentStepProps) {
  return (
    <div>
      <h2
        className="text-lg font-bold tracking-widest uppercase text-[#0d0d0d] mb-8"
        style={fieldFont}
      >
        Payment
      </h2>
      
      {/* Cardholder Name & Card Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
        <Field>
          <Label>Cardholder Name</Label>
          <Input
            value={cardName}
            placeholder="John Doe"
            onChange={(e) => setCardName(e.target.value)}
          />
        </Field>
        <Field>
          <Label>Card Number</Label>
          <Input
            value={cardNumber}
            placeholder="0000 0000 0000 0000"
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </Field>
      </div>

      {/* Expiration Date & CVC / CVV */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
        <Field>
          <Label>Expiration Date</Label>
          <Input
            value={cardExpiry}
            placeholder="MM / YY"
            onChange={(e) => setCardExpiry(e.target.value)}
          />
        </Field>
        <Field>
          <Label>CVC / CVV</Label>
          <Input
            value={cardCvc}
            placeholder="123"
            onChange={(e) => setCardCvc(e.target.value)}
          />
        </Field>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={onBack}
          disabled={isPending}
          className="border border-zinc-300 text-zinc-600 text-xs font-bold tracking-[0.2em] uppercase px-8 py-3.5 cursor-pointer hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
          style={fieldFont}
        >
          Back
        </button>
        <button
          onClick={onContinue}
          disabled={isPending}
          className="bg-primary hover:bg-primary/90 text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-3.5 cursor-pointer transition-colors disabled:opacity-60"
          style={fieldFont}
        >
          {isPending ? "Booking..." : "Book Now"}
        </button>
      </div>
    </div>
  );
}
