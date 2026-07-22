"use client"

import PageBanner from "@/components/(public)/PageBanner";
import { usePrivacy } from "@/hooks/client/terms-conditions/usePrivacy";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

const PrivacyPolicy = () => {
    const { data: privacyData } = usePrivacy();
    const { data: bannerData } = useBanners();
    return (


        <>
            {/* ─── Hero Banner ─── */}
            <section className="relative w-full h-80 md:h-125 overflow-hidden">
                <Image
                    src={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"}
                    alt="Privacy"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />

                <div className="absolute inset-0 bg-primary/20" />

                <div className="container absolute inset-0 flex items-center">
                    <h1
                        style={{ fontFamily: "var(--font-playfair)" }}
                        className="text-white text-4xl md:text-7xl font-semibold tracking-wide"
                    >
                        Privacy Policy
                    </h1>
                </div>
            </section>

            <div className="bg-background min-h-screen ">
                <div className="mx-auto ">

                    {/* <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"} title="Privacy Policy"/> */}

                    <div
                        className="container py-16 prose prose-neutral max-w-none text-[15px] leading-[1.85] text-accent"
                        dangerouslySetInnerHTML={{ __html: privacyData?.content || "" }}
                    />
                </div>
            </div>
        </>
    );
}
export default PrivacyPolicy