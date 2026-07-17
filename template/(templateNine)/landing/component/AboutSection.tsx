"use client"

import Image from 'next/image'
import { useAppSelector } from '@/store/hooks'
import { getImageUrl } from '@/utils/getImageUrl';

export default function AboutSection() {

  const { about_us } = useAppSelector((state) => state.websiteContent);
  const isLoading = !about_us;

  if (isLoading) {
    return (
      <main className="bg-background min-h-screen py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen container mx-auto">
          {/* Image skeleton */}
          <div className="relative lg:sticky lg:top-0 lg:h-auto overflow-hidden">
            <div className="absolute inset-0 bg-gray-200 animate-pulse" />
          </div>

          {/* Text skeleton */}
          <div className="flex flex-col justify-center px-15 py-20">
            <div className="flex justify-center mb-2">
              <div className="h-3 w-32 bg-gray-200 rounded animate-pulse" />
            </div>

            <div className="flex justify-center mb-0">
              <div className="h-12 w-56 bg-gray-200 rounded animate-pulse" />
            </div>

            <div className="mt-2 w-full flex items-center justify-center">
              <div className="h-6 w-64 bg-gray-200 rounded animate-pulse" />
            </div>

            <div className="space-y-4 mt-6 flex flex-col items-center lg:items-start w-full">
              <div className="h-4 w-full max-w-md bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-full max-w-md bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-3/4 max-w-md bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-5/6 max-w-md bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-background min-h-screen py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen container mx-auto">
        <div className="relative lg:sticky lg:top-0 lg:h-auto overflow-hidden">
          <Image
            src={getImageUrl(about_us?.section_img ?? "")}
            alt={"Our Story"}
            fill
            priority
            className="object-cover object-center"
            sizes="50vw"
          />
        </div>

        <div className="flex flex-col justify-center px-15 py-20">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            dangerouslySetInnerHTML={{
              __html: about_us?.banner_title || "",
            }}>
          </p>

          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-accent mb-0 leading-tight flex items-center justify-center"
          >
            Our Story
          </h1>

          {/* Decorative red SVG underline */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/Line(2).png" alt="line" width={280} height={24} />
          </div>

          <div className="space-y-6 mt-4 text-[16px] leading-[1.9] text-accent/70 text-center lg:text-left">
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }}
              dangerouslySetInnerHTML={{
                __html: about_us?.title1 || "",
              }}>
            </p>
          </div>

        </div>
      </div>
    </main>
  )
}