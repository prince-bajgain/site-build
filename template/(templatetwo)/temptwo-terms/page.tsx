"use client"
import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] })

export default function TermsAndConditionsPage() {
  const { data: termsData } = useTerms();
  const { data: bannerData } = useBanners();

  return (
    <>
        {/* ─── Hero Banner ─── */}
                <section className="relative w-full h-80 md:h-125 overflow-hidden">
                    <Image
                        src={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"}
                        alt="Terms and Conditions"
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
                            Terms and Conditions
                        </h1>
                    </div>
                </section>

      <div className="bg-background min-h-screen">
        <div className="mx-auto">

          {/* <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions"/> */}


          <div className="container py-14 text-[15px] leading-[1.85] text-accent" dangerouslySetInnerHTML={{ __html: termsData?.content || "" }}>

          </div>
        </div>
      </div>
    </>
  );
}