"use client"

import PageBanner from "@/components/(public)/PageBanner";
import { usePrivacy } from "@/hooks/client/terms-conditions/usePrivacy";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const PrivacyPolicy = () => {
    const {data: privacyData} = usePrivacy();
    const {data: bannerData} = useBanners();
    return (
        <div className="bg-himalyan-2 min-h-screen ">
            <div className="max-w-7xl mx-auto  py-18 md:py-43">

                <PageBanner name="privacyBanner" image={getImageUrl(bannerData?.privacy_and_policy_page) || "/placeholder.jpg"} title="Privacy Policy"/>
                

                <div className="space-y-10 text-[16px] leading-[1.85] text-neutal-9  " dangerouslySetInnerHTML={{__html: privacyData?.content || ""}}>

                </div>
            </div>
        </div>
    );
}
export default PrivacyPolicy