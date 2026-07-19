"use client"

import { Inter } from "next/font/google";
import { usePrivacy } from '@/hooks/client/terms-conditions/usePrivacy';
import PageBanner from "@/components/(public)/PageBanner";
import { getImageUrl } from "@/utils/getImageUrl";
import { useBanners } from "@/hooks/public/banner";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] })

const PrivacyPolicy = () => {
    const { data: privacyData } = usePrivacy();
    const { data: bannerData } = useBanners();

    return (

        <div className="bg-background min-h-screen ">
            <style>{`
                .privacy-content h1, .privacy-content h2, .privacy-content h3 {
                  color: #0d0d0d;
                  font-weight: 700;
                  margin-top: 2rem;
                  margin-bottom: 0.75rem;
                  font-family: ${inter.style.fontFamily}, sans-serif;
                }
                .privacy-content h1 { font-size: 1.5rem; }
                .privacy-content h2 { font-size: 1.25rem; }
                .privacy-content h3 { font-size: 1.1rem; }
                .privacy-content p {
                  margin-bottom: 1.5rem;
                  color: #4b5563;
                  font-family: ${inter.style.fontFamily}, sans-serif;
                  line-height: 1.75;
                }
                .privacy-content ul, .privacy-content ol {
                  margin-left: 1.5rem;
                  margin-bottom: 1.5rem;
                  list-style-type: disc;
                  color: #4b5563;
                  font-family: ${inter.style.fontFamily}, sans-serif;
                }
                .privacy-content li {
                  margin-bottom: 0.5rem;
                  line-height: 1.6;
                }
            `}</style>

            {/* ─── Hero Banner ─── */}
            <section className="relative w-full h-80 md:h-125 overflow-hidden">
                <Image
                    src={getImageUrl(bannerData?.privacy_and_policy_page) || ""}
                    alt={"Privacy Policy"}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-primary/20" />

                <div className="container absolute inset-0 flex items-center pt-40">
                    <h1
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-white text-4xl md:text-7xl font-semibold tracking-wide"
                    >
                        {bannerData?.privacy_and_policy_page || "Privacy Policy"}
                    </h1>
                </div>
            </section>
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
                {/* 
                <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"} title="Privacy Policy" /> */}

                <div
                    className={`privacy-content py-20 px-4 md:px-10 text-[15px] leading-[1.85] text-neutral-90- ${inter.className}`}
                    dangerouslySetInnerHTML={{ __html: privacyData?.content || "" }}
                />
            </div>
        </div>
    );
}
export default PrivacyPolicy