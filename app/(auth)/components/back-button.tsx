"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <button
      onClick={handleBack}
      type="button"
      className="fixed top-4 left-4 z-20 flex items-center gap-2 shadow-borderfield shadow-sm bg-white px-2 py-1 text-sm font-medium text-black transition-colors hover:bg-gray-100"
      aria-label="Go back"
    >
        <ChevronLeft className="w-4 h-4" />
      <span>Back</span>
    </button>
  );
}
