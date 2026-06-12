"use client";

type Step = {
  number: number;
  label: string;
};

const STEPS: Step[] = [
  { number: 1, label: "Room Details" },
  { number: 2, label: "Guest Info" },
  { number: 3, label: "Payment" },
];

type BookingStepperProps = {
  currentStep: number;
};

export default function BookingStepper({ currentStep }: BookingStepperProps) {
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((step, idx) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`
                w-10 h-10 flex items-center justify-center text-sm font-medium transition-all duration-500
                ${
                  currentStep > step.number
                    ? "bg-[#C9960C] text-white border border-[#C9960C]"
                    : currentStep === step.number
                      ? "bg-[#1a1a1a] text-white border border-[#1a1a1a]"
                      : "bg-transparent text-[#888] border border-[#e8e5e0]"
                }
              `}
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {currentStep > step.number ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <polyline
                    points="2,7 5.5,10.5 12,4"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                step.number
              )}
            </div>
            <span
              className={`text-[9px] font-medium tracking-[0.18em] uppercase text-center transition-colors duration-500 ${
                currentStep > step.number
                  ? "text-[#C9960C]"
                  : currentStep === step.number
                    ? "text-[#1a1a1a]"
                    : "text-[#aaa]"
              }`}
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {step.label}
            </span>
          </div>

          {idx < STEPS.length - 1 && (
            <div
              className={`w-24 sm:w-32 h-px mb-5 mx-1 transition-all duration-500 ${
                currentStep > step.number ? "bg-[#C9960C]" : "bg-[#e8e5e0]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
