"use client"

import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { useFacilitiesPage } from "@/hooks/public/facilities";
import { useEffect, useState } from "react";

//Skeleton Loader 
const FacilitySkeleton = () => (
    <div className="flex flex-col gap-12">
        {[0, 1, 2].map((index) => (
            <div
                key={index}
                className={`flex justify-between items-center gap-8 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
                    }`}
            >
                {/* Image skeleton */}
                <div className="w-full md:w-1/3 relative h-64 md:h-72 lg:h-80 overflow-hidden shrink-0 rounded-sm">
                    <div className="w-full h-full bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                </div>

                {/* Text skeleton */}
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    {/* Title */}
                    <div className="h-8 w-2/3 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                    {/* Underline accent */}
                    <div className="h-[2px] w-14 bg-[#e8dfc8]" />
                    {/* Description lines */}
                    <div className="flex flex-col gap-2 mt-1">
                        <div className="h-4 w-full rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-full rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-5/6 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-4/6 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                    </div>
                </div>
            </div>
        ))}
    </div>
);

const FacilitiesPage = () => {
    const { data, isLoading } = useFacilitiesPage();

      // minimum loading
      const [minLoading, setMinLoading] = useState(true);
    
      useEffect(() => {
        if (!isLoading) {
          const timer = setTimeout(() => {
            setMinLoading(false);
          }, 3000);
    
          return () => clearTimeout(timer);
        } else {
          setMinLoading(true);
        }
      }, [isLoading]);

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Facilities"
                name=""
            />

            {/* Facilities Section */}
            <section className="bg-[#FDF8EE] py-16">
                <Container>
                    {isLoading || minLoading ? (
                        <FacilitySkeleton />
                    ) : (
                        <div className="flex flex-col gap-12">
                            {data?.map((facility: any, index: any) => (
                                <div
                                    key={index}
                                    className={`flex justify-between items-center gap-8 ${facility.imageOnRight ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Image */}
                                    <div className="w-full md:w-1/3 relative h-64 md:h-72 lg:h-80 overflow-hidden shrink-0">
                                        <Image
                                            src={facility.image}
                                            alt={facility.name}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Text */}
                                    <div className="w-full md:w-1/2 flex flex-col gap-4">
                                        <h3
                                            className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C] after:mt-2"
                                            style={{ fontFamily: 'var(--font-cormorant)' }}
                                        >
                                            {facility.name}
                                        </h3>
                                        <p className="text-sm text-[#15395B] leading-relaxed">
                                            {facility.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </Container>
            </section>
        </div>
    );
};

export default FacilitiesPage;