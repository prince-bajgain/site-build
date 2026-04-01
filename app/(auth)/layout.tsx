import React from "react";
import BackButton from "@/app/(auth)/components/back-button";

export const metadata = {
  title: "Login",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="h-screen w-full overflow-hidden bg-white px-6 py-10 sm:px-10">
      <BackButton />
      <div className="flex h-full w-full items-center justify-center">
        <div className="w-full max-w-md bg-white p-0 sm:shadow-sm sm:border-black sm:p-8">
          {children}
        </div>
      </div>
    </main>
  );
}
