import React from "react";
import Image from "next/image";

export const metadata = {
  title: "Login",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen w-full bg-[#ececec]">
      <div className="flex min-h-screen w-full overflow-hidden bg-[#ececec]">
        <div className="relative hidden md:block md:w-[44%]">
          <Image
            src="/auth/auth-girl.jpg"
            alt="Woman smiling on a phone call"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/10 to-black/70" />

          <div className="absolute inset-x-8 bottom-10 text-white">
            <p className="max-w-sm text-[22px] leading-[1.35] font-normal">
              Hello
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-center bg-[#ececec] px-6 py-10 sm:px-10 md:w-[56%] md:px-14 lg:px-20">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </main>
  );
}
