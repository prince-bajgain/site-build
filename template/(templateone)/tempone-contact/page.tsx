"use client";

import PageBanner from "@/components/(public)/PageBanner";
import { useBanners } from "@/hooks/public/banner";

const ContactPage = () => {
    const { data: banner } = useBanners();

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image={banner?.contact_page || "/public/about-banner.png"}
                title="Contact Us"
                name=""
            />
        </div>
    );
};

export default ContactPage;