"use client";

import React from "react";
import { Label, Field, Input, Err, fieldFont } from "./FormFields";

interface GuestInfoStepProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  special: string;
  errors: Record<string, string>;
  isPending: boolean;
  setFirstName: (val: string) => void;
  setLastName: (val: string) => void;
  setEmail: (val: string) => void;
  setPhone: (val: string) => void;
  setSpecial: (val: string) => void;
  clearError: (field: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export default function GuestInfoStep({
  firstName,
  lastName,
  email,
  phone,
  special,
  errors,
  isPending,
  setFirstName,
  setLastName,
  setEmail,
  setPhone,
  setSpecial,
  clearError,
  onBack,
  onContinue,
}: GuestInfoStepProps) {
  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  return (
    <div style={fontStyle}>
      <h2 className="text-xl font-bold text-accent mb-8" style={fontStyle}>
        Guest Information
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <Field>
          <Label>First Name</Label>
          <Input
            value={firstName}
            placeholder="Ram"
            onChange={(e) => {
              setFirstName(e.target.value);
              clearError("firstName");
            }}
          />
          <Err msg={errors.firstName} />
        </Field>
        <Field>
          <Label>Last Name</Label>
          <Input
            value={lastName}
            placeholder="Sharma"
            onChange={(e) => {
              setLastName(e.target.value);
              clearError("lastName");
            }}
          />
          <Err msg={errors.lastName} />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <Field>
          <Label>Phone Number</Label>
          <Input
            value={phone}
            placeholder="9XXXXXXXXX"
            inputMode="numeric"
            maxLength={15}
            onChange={(e) => {
              const digitsOnly = e.target.value.replace(/\D/g, "");
              setPhone(digitsOnly);
              clearError("phone");
            }}
          />
          <Err msg={errors.phone} />
        </Field>
        <Field>
          <Label>Special Requests</Label>
          <Input
            value={special}
            placeholder="Write special requests...."
            onChange={(e) => setSpecial(e.target.value)}
          />
        </Field>
      </div>

      <div className="flex flex-col sm:flex-row justify-end gap-3 mt-8">
        <button
          onClick={onBack}
          disabled={isPending}
          className="w-full sm:w-auto border border-secondary text-secondary text-sm font-bold tracking-wide uppercase px-8 py-3.5 rounded-lg cursor-pointer hover:bg-secondary/5 transition-colors disabled:opacity-50 text-center"
          style={fontStyle}
        >
          Back
        </button>
        <button
          onClick={onContinue}
          disabled={isPending}
          className="w-full sm:w-auto bg-secondary hover:opacity-95 text-white text-sm font-bold tracking-wide uppercase px-10 py-3.5 rounded-lg cursor-pointer transition-all disabled:opacity-60 text-center"
          style={fontStyle}
        >
          {isPending ? "Booking..." : "Continue"}
        </button>
      </div>
    </div>
  );
}
