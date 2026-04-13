"use client";
import { useState } from "react";

type PaymentProps = {
  data: any;
  onBack: () => void;
  onSubmit: () => void;
};

export default function Payment({ data, onBack, onSubmit }: PaymentProps) {
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  return (
    <div className="max-w-2xl mx-auto bg-white border border-[#e0d9b5] p-10">
      
      {/* Title */}
      <h2 className="text-2xl font-bold tracking-[3px] uppercase text-[#1a1a1a] mb-7 font-serif">
        Payment Details
      </h2>

      {/* Card Name + Number */}
      <div className="grid grid-cols-2 gap-8 mb-7">
        
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#b8962e] uppercase">
            Card Holder Name
          </label>
          <input
            type="text"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            placeholder="John Doe"
            className="bg-transparent border-0 border-b border-[#b8962e] py-1.5 text-sm text-[#5a4a30] font-serif outline-none placeholder:text-[#c4a96a]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#b8962e] uppercase">
            Card Number
          </label>
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            placeholder="1234 5678 9012 3456"
            className="bg-transparent border-0 border-b border-[#b8962e] py-1.5 text-sm text-[#5a4a30] font-serif outline-none placeholder:text-[#c4a96a]"
          />
        </div>

      </div>

      {/* Expiry + CVV */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#b8962e] uppercase">
            Expiry Date
          </label>
          <input
            type="text"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            placeholder="MM / YY"
            className="bg-transparent border-0 border-b border-[#b8962e] py-1.5 text-sm text-[#5a4a30] font-serif outline-none placeholder:text-[#c4a96a]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#b8962e] uppercase">
            CVV
          </label>
          <input
            type="password"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            placeholder="123"
            className="bg-transparent border-0 border-b border-[#b8962e] py-1.5 text-sm text-[#5a4a30] font-serif outline-none placeholder:text-[#c4a96a]"
          />
        </div>

      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        
        <button
          onClick={onBack}
          className="bg-transparent text-[#b8962e] border-[1.5px] border-[#b8962e] px-6 py-2.5 text-[11px] tracking-[2px] font-sans font-bold uppercase hover:bg-[#fdf5e0] transition-colors"
        >
          Back
        </button>

        <button
          onClick={onSubmit}
          className="bg-[#b8962e] text-white px-6 py-2.5 text-[11px] tracking-[2px] font-sans font-bold uppercase hover:bg-[#9a7c24] transition-colors"
        >
          Confirm Payment
        </button>

      </div>
    </div>
  );
}