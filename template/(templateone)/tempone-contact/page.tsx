"use client";

import PageBanner from "@/components/(public)/PageBanner";
import { useBanners } from "@/hooks/public/banner";
import ContactSection from "../templateone-home/component/ContactSection";

const ContactPage = () => {
    const { data: banner } = useBanners();

    return (
        <div>
            <PageBanner
                image={banner?.contact_page || "/public/about-banner.png"}
                title="Contact Us"
                name=""
            />

            <ContactSection />
        </div>
    );
};

export default ContactPage;