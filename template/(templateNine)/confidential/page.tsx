"use client"
import PageBanner from '@/components/(public)/PageBanner';
import { usePrivacy } from '@/hooks/client/terms-conditions/usePrivacy';
import { useBanners } from '@/hooks/public/banner';
import { getImageUrl } from '@/utils/getImageUrl';
import Image from 'next/image'

export default function PrivacyPolicyPage() {
  const { data: privacyData } = usePrivacy();
  const { data: bannerData } = useBanners();
  return (
    <>
      <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"} title="Privacy Policy" />

      <div className="bg-background min-h-screen ">
        <div className="mx-auto">

          {/* <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"} title="Privacy Policy"/> */}


          <div className="py-20 container text-[15px] leading-[1.85] text-accent/70" dangerouslySetInnerHTML={{ __html: privacyData?.content || "" }}>

          </div>
        </div>
      </div>
    </>
  );
}