"use client";

import { ChevronLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/features/authentication-slice";

export default function BackButton() {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const handleBack = () => {
    if (pathname === "/reset-password") {
      router.replace("/login");
      return;
    }

    router.back();
    dispatch(logout());
  };

  return (
    <button
      onClick={handleBack}
      type="button"
      className="fixed left-3 top-3 z-20 flex items-center gap-2 bg-background px-2 py-1 text-xs font-medium text-neutral-11 shadow-borderfield shadow-sm transition-colors hover:bg-neutral-3 sm:left-4 sm:top-4 sm:text-sm"
      aria-label="Go back"
    >
      <ChevronLeft className="w-4 h-4" />
      <span>Back</span>
    </button>
  );
}
