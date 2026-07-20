"use client"
import AwardsSectionSkeleton from "@/components/temp-two/skeleton/Awards";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] })

export default function AwardsSection() {
    const { awards_and_recognition, status } = useAppSelector((state) => state.websiteContent);

    if (status === 'loading') {
        return <AwardsSectionSkeleton />;
    }

    return (
        <section className="w-full bg-foreground py-14 lg:py-16">
            <div className="container mx-auto">

                {/* Header */}
                <div className="flex flex-col items-start text-start mb-14">
                    <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-white mb-3 ">
                        Awards
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-white mb-4 leading-tight"
                    >
                        Awards & Recognition
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 ">
                    {
                        awards_and_recognition?.length > 0 ?

                            (awards_and_recognition?.slice(0, 4).map((award: any) => (
                                <div
                                    key={award.id}
                                    className="flex flex-col items-center justify-center border border-white/10 bg-background/5 rounded-sm  mb-8 p-8 lg:p-12 gap-none"
                                >
                                    <Image
                                        src={getImageUrl(award.image)}
                                        alt={award.title}
                                        width={60}
                                        height={60}
                                        className="mb-4 object-contain transition-transform duration-300 brightness-0 invert"
                                    />

                                    <h3 className="text-md md:text-lg font-bold text-white mb-0" style={{ fontFamily: 'var(--font-cormorant)' }}
                                        dangerouslySetInnerHTML={{
                                            __html: award.title || "",
                                        }}
                                    >
                                        {/* {award.title} */}
                                    </h3>
                                    <p className={`${inter.className} text-md md:text-[15px]  text-white `}
                                        dangerouslySetInnerHTML={{
                                            __html: award.description || "",
                                        }}
                                    >
                                        {/* {award.description} */}
                                    </p>
                                </div>
                            )))
                            :
                            <div className="col-span-full flex items-center justify-center min-h-32">
                                <p
                                    className="text-lg font-light text-white"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    No awards and recognition available
                                </p>
                            </div>
                    }
                </div>
            </div>

        </section>
    );
}
