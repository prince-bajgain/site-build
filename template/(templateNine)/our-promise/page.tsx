"use client"

import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function TermsAndConditionsPage() {
  const { data: termsData } = useTerms();
  const { data: bannerData } = useBanners();
  return (
    <>
      <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions" />

      <div className="bg-background min-h-screen">
        <div className="mx-auto">
          {/* <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions"/> */}
          <div className="py-20 container text-[15px] leading-[1.85] text-accent/70" dangerouslySetInnerHTML={{ __html: termsData?.content || "" }}>

          </div>
        </div>
      </div>
    </>
  );
}