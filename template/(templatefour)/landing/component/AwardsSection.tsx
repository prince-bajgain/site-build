"use client"
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import { Award } from "lucide-react";



export default function AwardsSection() {
    const awards_and_recognition = useAppSelector(
        (state) => state.websiteContent.awards_and_recognition,
    );

    return (
        <section className="w-full bg-background py-12 lg:py-24  text-center">
            <div className="mx-auto container ">

                <p className="text-[12px] font-medium  uppercase text-primary mb-4 font-georgia">
                    AWARDS & RECOGNITION
                </p>
                <h2
                    className="text-2xl sm:text-3xl lg:text-4xl text-foreground mb-6 font-bold text-center "
                    style={{ fontFamily: 'var(--font-gill-sans)' }}
                >
                    Awards & Recognition
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 lg:px-11"> 
                    {awards_and_recognition?.length ? (
                        awards_and_recognition?.map((award: any) => (
                            <div
                                key={award.id}
                                className="flex flex-col items-center justify-center border bg-background border-primary rounded-4xl  mt-3 p-8 lg:p-12 gap-none"
                            >
                                <Image
                                    src={getImageUrl(award.image)}
                                    alt={award.title}
                                    width={80}
                                    height={80}
                                    className="mb-4 object-contain transition-transform duration-300"
                                />
                                {/* <Award className="w-12 h-12 text-primary mb-6" strokeWidth={1} /> */}
                                <h3 className="text-md md:text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}
                                    dangerouslySetInnerHTML={{
                                        __html: award?.title || "",
                                    }}>
                                    {/* {award.title} */}
                                </h3>
                                <p className="text-md md:text-[14px]  text-foreground/80 "
                                    dangerouslySetInnerHTML={{
                                        __html: award?.description || "",
                                    }}>
                                    {/* {award.description} */}
                                </p>
                            </div>
                        ))) :
                        <div className="col-span-full flex items-center justify-center min-h-64 py-20">
                            <p
                                className="text-lg font-light text-black"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                No awards available
                            </p>
                        </div>
                    }
                </div>
            </div>

        </section>
    );
}