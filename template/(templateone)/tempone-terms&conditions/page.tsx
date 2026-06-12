"use client"
import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

export default function TermsAndConditionsPage() {
  const {data: termsData} = useTerms();
  const {data: bannerData} = useBanners();
  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto  py-18 md:py-22">
        <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.facilities_page) || "/placeholder.jpg"} title="Terms & Conditions"/>

        <div className="space-y-10 text-[15px] leading-[1.85] text-neutral-9" dangerouslySetInnerHTML={{__html:termsData?.content || ""}}>

        </div>
      </div>
    </div>
  );
}