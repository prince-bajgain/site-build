"use client";

import React from "react";

export const fieldFont = { fontFamily: "Arial, sans-serif" };

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <label
      className="block text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-1.5"
      style={fieldFont}
    >
      {children}
    </label>
  );
}

export function Field({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-0.5 w-full">{children}</div>;
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full bg-white border border-slate-200/60 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-secondary transition-all ${props.className ?? ""}`}
      style={fieldFont}
    />
  );
}

export function Err({ msg }: { msg?: string }) {
  return msg ? <p className="text-xs text-red-500 mt-1" style={fieldFont}>{msg}</p> : null;
}
