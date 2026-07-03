"use client";

import Image from "next/image";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../landing/component/ContactSection";

export default function ContactPage() {
    const { data: banner } = useBanners();
    return (
        <div>
            {/* ─── Hero Section with Transparent Navbar overlaid ─── */}
            <section className="relative h-85 md:h-100 lg:h-110 overflow-hidden">

                {/* Background Image */}
                <Image
                    src={getImageUrl(banner?.contact_page) || "/goa_baech.jpg"}
                    alt="Contact Us — Easy Stay Hotel"
                    fill
                    priority
                    unoptimized
                    className="object-cover object-center"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-foreground/35 z-10" />

                {/* Heading */}
                <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-15">
                    <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
                        Contact us
                    </h1>
                </div>
            </section>

            {/* Main Content */}
            <ContactSection />

        </div>
    );
}