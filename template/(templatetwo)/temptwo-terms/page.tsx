"use client"
import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] })

export default function TermsAndConditionsPage() {
  const {data: termsData} = useTerms();
  const {data: bannerData} = useBanners();
  
  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
         <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions"/>

        <div className="py-20 px-4 md:px-10 text-[15px] leading-[1.85] text-neutal-9"
        style={{
          fontFamily: "'Cormorant Garamond', serif"
        }}
        dangerouslySetInnerHTML={{__html:termsData?.content || ""}}>

        </div>
      </div>
    </div>
  );
}