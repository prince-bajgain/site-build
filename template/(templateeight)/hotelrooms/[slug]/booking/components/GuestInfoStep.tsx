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
  return (
    <div>
      <h2
        className="text-lg font-bold tracking-widest uppercase text-[#0d0d0d] mb-8"
        style={fieldFont}
      >
        Guest Information
      </h2>
      
      {/* First Name & Last Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
        <Field>
          <Label>First Name</Label>
          <Input
            value={firstName}
            placeholder="John"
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
            placeholder="Doe"
            onChange={(e) => {
              setLastName(e.target.value);
              clearError("lastName");
            }}
          />
          <Err msg={errors.lastName} />
        </Field>
      </div>

      {/* Phone Number & Email Address */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
        <Field>
          <Label>Phone Number</Label>
          <Input
            value={phone}
            placeholder="98XXXXXXXX"
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
            }}
          />
          <Err msg={errors.phone} />
        </Field>
        <Field>
          <Label>Email Address</Label>
          <Input
            type="email"
            value={email}
            placeholder="john.doe@example.com"
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
          />
          <Err msg={errors.email} />
        </Field>
      </div>

      {/* Special Requests */}
      <div className="grid grid-cols-1 gap-8 mb-10">
        <Field>
          <Label>Special Requests</Label>
          <Input
            value={special}
            placeholder="Write your special requests (optional)..."
            onChange={(e) => setSpecial(e.target.value)}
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
          {isPending ? "Booking..." : "Continue"}
        </button>
      </div>
    </div>
  );
}
