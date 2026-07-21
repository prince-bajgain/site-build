"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";
import FacilitiesSectionSkeleton from "@/components/template-8/skeleton/facilities";

export default function FacilitiesSection() {

    const { facilities_home_page, status } = useAppSelector((state) => state.websiteContent);

    if (status === 'loading') {
        return <FacilitiesSectionSkeleton />
    }

    return (
        <section className="w-full py-16">
            <div className="container mx-auto">
                <div className="flex flex-col text-center mb-14">
                    <div className="flex flex-col">
                        <span
                            className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                            style={{ fontFamily: "var(--font-inter), sans-serif" }}
                        >
                            World Class
                        </span>
                        <h2
                            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-accent"
                            style={{ fontFamily: "var(--font-inter), sans-serif" }}
                        >
                            Facilities
                        </h2>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {facilities_home_page.length > 0 ? (
                        facilities_home_page.slice(0, 5).map((facility: any) => (
                            <div
                                key={facility.id}
                                className="bg-background flex flex-col items-center justify-center py-14 px-6 text-center"
                            >
                                <Image
                                    src={getImageUrl(facility.image)}
                                    alt={facility.name}
                                    width={60}
                                    height={60}
                                    className="mb-6"
                                />

                                <span className="text-base text-accent font-semibold">
                                    {facility.name}
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-10 text-center text-lg font-light tracking-wide text-accent/50">
                            No Facilities Available
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}