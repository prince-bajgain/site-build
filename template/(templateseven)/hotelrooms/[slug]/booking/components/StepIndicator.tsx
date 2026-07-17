"use client";

import React from "react";
import { fieldFont } from "./FormFields";

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center mb-10 w-full max-w-2xl mx-auto px-2">
      {steps.map((label, i) => (
        <div key={i} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div
              className={`w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${i <= currentStep
                  ? "bg-secondary border-secondary text-white"
                  : "border-accent/20 text-accent/40 bg-white"
                }`}
              style={fieldFont}
            >
              {i + 1}
            </div>
            <span
              className={`text-[8px] sm:text-[11px] tracking-wider uppercase font-semibold shrink-0 ${i <= currentStep ? "text-accent" : "text-accent/40"
                }`}
              style={fieldFont}
            >
              {label}
            </span>
          </div>

          {i < steps.length - 1 && (
            <div className="flex-1 h-px mx-2 -mt-5 min-w-[30px] sm:min-w-[60px]">
              <div
                className={`h-full w-full transition-colors duration-300 ${i < currentStep ? "bg-secondary" : "bg-accent/20"
                  }`}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
