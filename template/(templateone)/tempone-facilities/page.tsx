"use client"

import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { useFacilitiesPage } from "@/hooks/public/facilities";
import { useBanners } from "@/hooks/public/banner";
import ContactSection from "../templateone-home/component/ContactSection";

// Skeleton Loader
const FacilitySkeleton = () => (
    <div className="flex flex-col gap-10 md:gap-12">
        {[0, 1, 2].map((index) => (
            <div
                key={index}
                className={`flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 ${
                    index % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
            >
                {/* Image skeleton */}
                <div className="w-full md:w-1/3 relative h-56 sm:h-64 md:h-72 lg:h-80 overflow-hidden shrink-0 rounded-sm">
                    <div className="w-full h-full bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                </div>

                {/* Text skeleton */}
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    <div className="h-7 sm:h-8 w-2/3 rounded bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                    <div className="h-0.5 w-14 bg-primary/5" />
                    <div className="flex flex-col gap-2 mt-1">
                        <div className="h-4 w-full rounded bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-full rounded bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-5/6 rounded bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-4/6 rounded bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                    </div>
                </div>
            </div>
        ))}
    </div>
);

const FacilitiesPage = () => {
    const { data: banner } = useBanners();
    const { data, isLoading } = useFacilitiesPage();

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image={banner?.facilities_page || "/placeholder.jpg"}
                title="Facilities"
                name=""
            />

            {/* Facilities Section */}
            <section className="bg-foreground py-12 sm:py-16 md:py-20">
                <Container>
                    {isLoading ? (
                        <FacilitySkeleton />
                    ) : (
                        <div className="flex flex-col gap-10 sm:gap-12 md:gap-16">
                            {data?.length === 0 ? (
                                <div className="col-span-full text-base sm:text-lg text-center text-primary/80 font-light tracking-wide py-10">
                                    No Facilities Available
                                </div>
                            ) : (
                                data?.map((facility: any, index: any) => (
                                    <div
                                        key={index}
                                        className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 lg:gap-12 ${
                                            index % 2 !== 0 ? "md:flex-row-reverse" : ""
                                        }`}
                                    >
                                        {/* Image */}
                                        <div className="w-full md:w-2/5 lg:w-1/3 relative h-56 sm:h-68 md:h-72 lg:h-90 overflow-hidden shrink-0">
                                            <Image
                                                src={facility.image}
                                                alt={facility.name}
                                                fill
                                                unoptimized
                                                className="object-cover object-center transition-transform duration-500 hover:scale-105"
                                            />
                                        </div>

                                        {/* Text */}
                                        <div className="w-full md:w-3/5 lg:w-1/2 flex flex-col gap-3 sm:gap-4">
                                            <h3
                                                className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-12 leading-snug
                                                           after:content-[''] after:block after:w-12 sm:after:w-14 after:h-0.5 after:bg-secondary after:mt-3"
                                                style={{ fontFamily: "var(--font-cormorant)" }}
                                                dangerouslySetInnerHTML={{ __html: facility.name || "" }}
                                            />
                                            <p
                                                className="text-[15px] sm:text-[16px] font-medium text-primary leading-relaxed mt-1"
                                                dangerouslySetInnerHTML={{ __html: facility.description || "" }}
                                            />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </Container>
            </section>

            <ContactSection />
        </div>
    );
};

export default FacilitiesPage;