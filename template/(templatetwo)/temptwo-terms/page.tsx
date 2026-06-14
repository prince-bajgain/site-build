"use client"
import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { useCommonTermsAndConditionsData } from "@/hooks/public/useCommonTerms&ConditionsData";
import { getImageUrl } from "@/utils/getImageUrl";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] })

export default function TermsAndConditionsPage() {
  const {data: termsData} = useTerms();
  const {data: bannerData} = useBanners();
  
  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto">
         <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions"/>

        <div className="space-y-8 text-[15px] leading-[1.85] text-foreground" dangerouslySetInnerHTML={{__html:termsData?.content || ""}}>

        </div>
      </div>
    </div>
  );
}