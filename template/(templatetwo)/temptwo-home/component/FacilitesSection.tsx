"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";
import FacilitiesSectionSkeleton from "@/components/temp-two/skeleton/Facilities";


export default function FacilitiesSection() {

    const { facilities_home_page, status } = useAppSelector((state) => state.websiteContent);

    if (status === 'loading') {
        return <FacilitiesSectionSkeleton />;
    }


    return (
        <section className="w-full bg-foreground py-14 lg:py-16">
            <div className="container mx-auto">

                {/* Header */}
                <div className="flex flex-col items-start text-start">
                    <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-white ">
                        World Class
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-white mb-4 leading-tight"
                    >
                        Facilities
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {facilities_home_page?.length > 0 ?

                        facilities_home_page.map((faclities: any) => (
                            <div
                                key={`${faclities.name}`}
                                className="border border-white/10 bg-background/5 flex flex-col items-center justify-center py-6 px-6 text-center"
                            >
                                <Image
                                    src={getImageUrl(faclities.image)}
                                    alt={faclities.name}
                                    width={60}
                                    height={60}
                                    className="text-white mb-2 brightness-0 invert"
                                />

                                <span className="text-[14px] text-white"
                                    dangerouslySetInnerHTML={{
                                        __html: faclities.name || "",
                                    }}
                                >
                                    {/* {faclities.name} */}
                                </span>
                            </div>
                        ))
                        :
                        <div className="col-span-full flex items-center justify-center min-h-32">
                            <p
                                className="text-lg font-light text-primary"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                No Facilities available
                            </p>
                        </div>
                    }
                </div>
            </div>
        </section>
    );
}