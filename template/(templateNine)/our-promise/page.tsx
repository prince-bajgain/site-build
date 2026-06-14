"use client"

import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function TermsAndConditionsPage() {
  const {data: termsData} = useTerms();
  const {data: bannerData} = useBanners();
  return (
    <div className="bg-neutral-2 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-26">
         <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions"/>
         <div className="space-y-10 text-[15px] leading-[1.85] text-neutral-9" dangerouslySetInnerHTML={{__html:termsData?.content || ""}}>

        </div>
      </div>
    </div>
  );
}