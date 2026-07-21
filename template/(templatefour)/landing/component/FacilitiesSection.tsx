"use client"

import FacilitiesSectionSkeleton from "@/components/template-four/Skeleton/Facilities";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";


export default function FacilitiesSection() {
    const { facilities_home_page, status } = useAppSelector((state) => state.websiteContent);

     if (status === 'loading') {
        return <FacilitiesSectionSkeleton />;
    }

    return (
        <section className="w-full bg-neutral-1 py-20 lg:py-24">
            <div className="container mx-auto">

                {/* Heading */}
                <div className="text-center mb-10">
                    <p className="text-[15px] font-medium tracking-[.2em] text-secondary uppercase mb-4 font-georgia">
                        World Class
                    </p>

                    <h3
                        className="text-3xl sm:text-3xl lg:text-5xl font-bold text-accent mb-3 
                     "

                    >
                        Facilities
                    </h3>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {facilities_home_page?.length ? (
                        facilities_home_page.slice(0, 8).map((faclities: any) => (
                            <div
                                key={`${faclities.id}`}
                                className="flex flex-col items-center justify-center py-6 px-6 text-center border border-secondary/20"
                            >
                                <Image
                                    src={getImageUrl(faclities.image)}
                                    alt={faclities.name}
                                    width={65}
                                    height={65}
                                    className="text-primary mb-2"
                                />

                                <span className="text-[16px] text-accent mt-2"
                                    dangerouslySetInnerHTML={{
                                        __html: faclities?.name || "",
                                    }}>
                                    {/* {faclities.name} */}
                                </span>
                            </div>
                        ))) : (
                        <div className="col-span-full flex items-center justify-center min-h-64 py-20">
                            <p
                                className="text-lg font-light text-black"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                No facilities available
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}