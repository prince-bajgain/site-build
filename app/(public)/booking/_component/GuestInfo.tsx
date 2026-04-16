"use client";

type GuestInfoProps = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  specialRequests: string;

  setFirstName: (val: string) => void;
  setLastName: (val: string) => void;
  setPhoneNumber: (val: string) => void;
  setSpecialRequests: (val: string) => void;

  onBack: () => void;
  onContinue: () => void;
};

export default function GuestInfo({
  firstName,
  lastName,
  phoneNumber,
  specialRequests,
  setFirstName,
  setLastName,
  setPhoneNumber,
  setSpecialRequests,
  onBack,
  onContinue,
}: GuestInfoProps) {
  return (
    <>
      <h2 className="text-xl font-bold text-[#2a2218] mb-7 font-serif">
        Guest Information
      </h2>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#AB800A] uppercase">
            First Name
          </label>
          <input
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="John"
            className="bg-transparent border-0 border-b border-[#AB800A] py-1.5 text-sm text-[#AB800A] placeholder-[#AB800A]/50 font-serif outline-none"
          />
          {!firstName && <p className="text-red-500 text-xs">Required</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#AB800A] uppercase">
            Last Name
          </label>
          <input
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Doe"
            className="bg-transparent border-0 border-b border-[#AB800A] py-1.5 text-sm text-[#AB800A] placeholder-[#AB800A]/50 font-serif outline-none"
          />
          {!lastName && <p className="text-red-500 text-xs">Required</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#AB800A] uppercase">
            Phone Number
          </label>
          <input
            type="tel"
            required
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="bg-transparent border-0 border-b border-[#AB800A] py-1.5 text-sm text-[#AB800A] placeholder-[#AB800A]/50 font-serif outline-none"
          />
          {!phoneNumber && <p className="text-red-500 text-xs">Required</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] tracking-widest font-sans font-bold text-[#AB800A] uppercase">
            Special Requests
          </label>
          <input
            type="text"
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder="Any special requests?"
            className="bg-transparent border-0 border-b border-[#AB800A] py-1.5 text-sm text-[#AB800A] placeholder-[#AB800A]/50 font-serif outline-none"
          />
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={onBack} className="bg-transparent text-[#AB800A] border border-[#AB800A] px-7 py-2.5 text-[11px] tracking-[2px] font-sans font-bold uppercase hover:bg-[#AB800A] hover:text-white transition">
          Back
        </button>

        <button onClick={onContinue} className="bg-[#C9960C] text-white px-7 py-2.5 text-[11px] tracking-[2px] font-sans font-bold uppercase hover:bg-[#9a7c24] transition">
          Continue
        </button>
      </div>
    </>
  );
}