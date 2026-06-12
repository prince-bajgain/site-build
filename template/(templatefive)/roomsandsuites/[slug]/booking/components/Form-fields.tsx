"use client";

import {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldProps = {
  label: string;
  className?: string;
};

type InputFieldProps = FieldProps & InputHTMLAttributes<HTMLInputElement>;
type SelectFieldProps = FieldProps &
  SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode };
type TextareaFieldProps = FieldProps &
  TextareaHTMLAttributes<HTMLTextAreaElement>;

export function InputField({
  label,
  className = "",
  ...props
}: InputFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        className="text-[10px] font-medium tracking-[0.15em] uppercase text-[#888]"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {label}
      </label>
      <input
        {...props}
        className="border-b border-[#e8e5e0] bg-transparent pb-2.5 text-[15px] font-light text-[#1a1a1a] outline-none transition-all duration-200 placeholder:text-[#ccc] focus:border-[#1a1a1a]"
        style={{ fontFamily: "var(--font-manrope)" }}
      />
    </div>
  );
}

export function SelectField({
  label,
  className = "",
  children,
  ...props
}: SelectFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        className="text-[10px] font-medium tracking-[0.15em] uppercase text-[#888]"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {label}
      </label>
      <div className="relative">
        <select
          {...props}
          className="w-full appearance-none border-b border-[#e8e5e0] bg-transparent pb-2.5 pr-6 text-[15px] font-light text-[#1a1a1a] outline-none transition-all duration-200 focus:border-[#1a1a1a] cursor-pointer"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          {children}
        </select>
        <div className="pointer-events-none absolute right-1 top-1/2 -translate-y-3">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path
              d="M1 1L5 5L9 1"
              stroke="#888"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function TextareaField({
  label,
  className = "",
  ...props
}: TextareaFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        className="text-[10px] font-medium tracking-[0.15em] uppercase text-[#888]"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {label}
      </label>
      <textarea
        {...props}
        rows={2}
        className="resize-none border-b border-[#e8e5e0] bg-transparent pb-2.5 text-[15px] font-light text-[#1a1a1a] outline-none transition-all duration-200 placeholder:text-[#ccc] focus:border-[#1a1a1a]"
        style={{ fontFamily: "var(--font-manrope)" }}
      />
    </div>
  );
}

type PrimaryButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function PrimaryButton({
  onClick,
  children,
  type = "button",
  disabled,
}: PrimaryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full bg-[#1a1a1a] py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-white transition-colors duration-200 hover:bg-[#C9960C] disabled:opacity-40 disabled:cursor-not-allowed"
      style={{ fontFamily: "var(--font-manrope)" }}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  onClick,
  children,
}: {
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full border border-[#e8e5e0] py-4 text-[11px] font-medium tracking-[0.18em] uppercase text-[#555] transition-all duration-200 hover:border-[#1a1a1a] hover:text-[#1a1a1a]"
      style={{ fontFamily: "var(--font-manrope)" }}
    >
      {children}
    </button>
  );
}

type SummaryRowProps = {
  label: string;
  value: string;
};

export function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-baseline justify-between py-2.5 border-b border-[#f0ede8] last:border-none">
      <span
        className="text-[10px] font-medium tracking-[0.12em] uppercase text-[#aaa]"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {label}
      </span>
      <span
        className="text-[13px] font-light text-[#1a1a1a]"
        style={{ fontFamily: "var(--font-manrope)" }}
      >
        {value}
      </span>
    </div>
  );
}
