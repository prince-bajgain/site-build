"use client"
import PageBanner from '@/components/(public)/PageBanner';
import { usePrivacy } from '@/hooks/client/terms-conditions/usePrivacy';
import { useBanners } from '@/hooks/public/banner';
import { getImageUrl } from '@/utils/getImageUrl';
import Image from 'next/image'

export default function PrivacyPolicyPage() {
  const {data: privacyData} = usePrivacy();
  const {data: bannerData} = useBanners();
  return (
    <div className="bg-neutral-2 min-h-screen ">
      <div className="mx-auto py-18 md:py-26">

        <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"} title="Privacy Policy"/>
        

        <div className="py-20 px-4 md:px-10 text-[15px] leading-[1.85] text-neutral-9  " dangerouslySetInnerHTML={{__html: privacyData?.content || ""}}>

        </div>
      </div>
    </div>
  );
}