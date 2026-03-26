import React from "react";
import Image from "next/image";

export const metadata = {
  title: "Dhakal Samaj",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="bg-linear-to-r from-[#2057BD] via-[#2057BD] to-[#0059FF] min-h-screen w-full overflow-hidden">
        <div className="w-full h-screen flex  justify-center items-center">
          {/* Left Side */}
          <div className=" hidden md:w-1/2 h-full md:flex items-center justify-center relative">
            <Image
              src="/auth/circle-bg.png"
              alt="circle background"
              width={500}
              height={500}
              className="absolute top-30 w-80 h-80 left-53 z-0"
            />

            <Image
              src="/auth/circle-outlines.png"
              alt="circle outline"
              width={500}
              height={500}
              className="absolute top-25 w-90 h-90 left-48"
            />
            <Image
              src="/auth/curvatures.png"
              alt="curvatures"
              width={1200}
              height={1200}
              className="absolute z-10 w-300 h-100 scale-122 -right-14 top-58"
            />

            {/* Girl Image (front) */}
            <Image
              src="/auth/auth-girl.png"
              alt="auth girl"
              width={800}
              height={800}
              className="absolute brightness-130 w-full md:w-[50%] top-28 left-45 h-auto bottom-0 scale-x-[-1] z-20"
            />
            <div className="mt-110 text-white flex flex-col text-center gap-15">
              <h3 className="text-2xl font-semibold max-w-md">
                "Digging Into the Past to Discover Who We Are."
              </h3>
              <div className=" text-sm opacity-60 ">v 1.0.0</div>
            </div>
            <div className="w-30 h-30 left-8 -bottom-16 rounded-full shadow-[inset_6.48px_4.86px_14.59px_0px_#ffffffa6] absolute">
              <div className="w-30 h-30  rounded-full shadow-[inset_6.48px_4.86px_14.59px_0px_#ffffffa6] absolute"></div>
            </div>

            <div className="w-30 h-30 left-25 -top-14 rounded-full shadow-[inset_6.48px_4.86px_14.59px_0px_#ffffffa6] absolute">
              <div className="w-30 h-30  rounded-full shadow-[inset_6.48px_4.86px_14.59px_0px_#ffffffa6] absolute"></div>
            </div>
            <div
              className="
    absolute w-25 h-25 -right-14 z-1 bottom-20 rounded-full brightness-75
    [background:radial-gradient(circle_at_60%_49%,rgba(255,255,255,0.9)_19%,rgba(255,255,255,0)_26%),radial-gradient(circle_at_1%_10%,#4fa2ff_0%,#0d47ff_5%,#2057BD_80%)]
    [box-shadow:6.48px_4.86px_14.59px_0px_#FFFFFFA6_inset]
    filter-[drop-shadow(0_0_10px_rgba(0,102,255,0.4))]
  "
            ></div>
          </div>

          {/* Right Side */}
          <div className="bg-white md:rounded-l-[68px] w-full md:w-1/2 h-full overflow-y-auto">
            <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 md:py-12 min-h-full flex flex-col justify-center">
              {children}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
