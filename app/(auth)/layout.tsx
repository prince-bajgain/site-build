"use client";

import React from "react";
import { usePathname } from "next/navigation";
import BackButton from "@/app/(auth)/components/back-button";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isForgotPasswordPage = pathname === "/forgot-password";

  return (
    <main className="h-screen w-full overflow-hidden bg-white px-6 py-10 sm:px-10">
      <BackButton />
      <div className="flex h-full w-full items-center justify-center">
        <div
          className={`w-full bg-white p-0 sm:shadow-sm sm:border-black sm:p-8 ${
            isForgotPasswordPage ? "max-w-2xl" : "max-w-md"
          }`}
        >
          {children}
        </div>
      </div>
    </main>
  );
}
