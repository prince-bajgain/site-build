"use client"

import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { useFacilitiesPage } from "@/hooks/public/facilities";
import { useBanners } from "@/hooks/public/banner";
import ContactSection from "../templateone-home/component/ContactSection";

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
                    <div className="w-full h-full bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                </div>

                {/* Text skeleton */}
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    {/* Title */}
                    <div className="h-8 w-2/3 rounded bg-linear-to-r from-primary/5 via-primary/10 to-primary/5 bg-size-[400%_100%] animate-shimmer" />
                    {/* Underline accent */}
                    <div className="h-0.5 w-14 bg-primary/5" />
                    {/* Description lines */}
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
            <section className="bg-foreground py-16 md:py-20">
                <Container>
                    {isLoading ? (
                        <FacilitySkeleton />
                    ) : (
                        <div className="flex flex-col gap-12">
                            {data?.length === 0 ? (
                                <div className="col-span-full">
                                    <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
                                        No Facilities Available
                                    </div>
                                </div>
                            ) : (
                            data?.map((facility: any, index: any) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row justify-between gap-8 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Image */}
                                    <div className="w-full md:w-1/3 relative h-64 md:h-72 lg:h-90 overflow-hidden shrink-0">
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
                                            className="relative text-3xl md:text-4xl font-bold text-primary-12 after:content-[''] after:block after:w-14 after:h-0.5 after:bg-secondary "
                                            style={{ fontFamily: 'var(--font-cormorant)' }}
                                            dangerouslySetInnerHTML={{
                                                __html: facility.name || "",
                                            }}>
                                            {/* {facility.name} */}
                                        </h3>
                                        <p className="text-[16px] font-medium text-prumary leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: facility.description || "" }}>
                                            {/* {facility.description} */}
                                        </p>
                                    </div>
                                </div>
                            )))}
                        </div>
                    )}
                </Container>
            </section>
            <ContactSection />
        </div>
    );
};

export default FacilitiesPage;