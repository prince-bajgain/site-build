"use client";

import React from "react";
import { usePathname } from "next/navigation";
import BackButton from "@/components/auth/back-button";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isWideCardPage =
    pathname === "/forgot-password" ||
    pathname === "/verify-otp" ||
    pathname === "/waiting" ||
    pathname === "/reset-password";

  return (
    <main className="min-h-svh w-full overflow-y-auto bg-white px-4 py-6 sm:h-screen sm:px-10 sm:py-10">
      <BackButton />
      <div className="flex min-h-[calc(100svh-3rem)] w-full items-start justify-center pt-12 sm:h-full sm:min-h-0 sm:items-center sm:pt-0">
        <div
          className={`w-full bg-white p-0 sm:border-black sm:p-8 sm:shadow-sm ${
            isWideCardPage ? "max-w-2xl" : "max-w-md"
          }`}
        >
          {children}
        </div>
      </div>
    </main>
  );
}
