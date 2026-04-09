"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from '@/store/hooks';
import { logout } from '@/store/slices/auth.slice';

export default function BackButton() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleBack = () => {
    router.back();
    dispatch(logout());
  };

  return (
    <button
      onClick={handleBack}
      type="button"
      className="fixed left-4 top-4 z-20 flex items-center gap-2 bg-background px-2 py-1 text-sm font-medium text-neutral-11 shadow-borderfield shadow-sm transition-colors hover:bg-neutral-3"
      aria-label="Go back"
    >
        <ChevronLeft className="w-4 h-4" />
      <span>Back</span>
    </button>
  );
}
