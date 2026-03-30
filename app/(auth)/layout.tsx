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
    <main className="min-h-screen w-full bg-white">
      <div className="flex min-h-screen w-full overflow-hidden bg-white">
        <div className="relative hidden md:block md:w-[44%]">
          <Image
            src="/auth/receptionist.jpeg"
            alt="Woman smiling on a phone call"
            sizes="100"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/10 to-black/70" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-black/10 backdrop-blur-md mask-[linear-gradient(to_top,black,transparent)]" />

          <div className="absolute inset-x-8 bottom-10 text-white">
            <p className="max-w-md text-[18px] leading-normal font-normal">
              Powering the Hotels with intuitive user experience and seamless operations. 
            </p>
          </div>
        </div>

        <div className="flex w-full items-center justify-center bg-white px-6 py-10 sm:px-10 md:w-[56%] md:px-14 lg:px-20">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </main>
  );
}
