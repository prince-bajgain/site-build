"use client";

import React from "react";

export const fieldFont = { fontFamily: "var(--font-inter), sans-serif" };

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <label
      className="block text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-1"
      style={fieldFont}
    >
      {children}
    </label>
  );
}

export function Field({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-0.5">{children}</div>;
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full border-b border-zinc-300 pb-2 pt-1 text-sm text-[#0d0d0d] bg-transparent outline-none focus:border-secondary transition-colors placeholder:text-zinc-300 ${props.className ?? ""}`}
      style={fieldFont}
    />
  );
}

export function Err({ msg }: { msg?: string }) {
  return msg ? <p className="text-xs text-red-500 mt-0.5">{msg}</p> : null;
}
