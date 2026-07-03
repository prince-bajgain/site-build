"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../landing/component/ContactSection";

export default function ContactPage() {
    const { data: banner } = useBanners();
    const [formData, setFormData] = useState({
        fullName: "",
        lastName: "",
        email: "",
        message: "",
        phone_number: "",
    });
    const [phoneError, setPhoneError] = useState<string>("");

    // Get contact info
    const { data: contactInfoData } = useGetContactInfo();
    const contact = contactInfoData?.data;

    // Create contact message
    const contactMutation = useCreateContactMessage();

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });

        if (name === "phone") {
            const error = validatePhone(value);
            setPhoneError(error);
        }
    };

    const validatePhone = (value: string) => {
        // allow + at start, digits only after that
        if (!/^\+?\d*$/.test(value)) {
            return "Invalid phone number format";
        }

        const digitsOnly = value.replace(/\D/g, ""); // remove + and non-digits

        if (digitsOnly.length < 8 || digitsOnly.length > 15) {
            return "Phone number must be 8 to 15 digits";
        }

        return "";
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        await contactMutation.mutateAsync({
            name: formData.fullName,
            email: formData.email,
            message: formData.message,
            phone_number: formData.phone_number,
        });
        setFormData({
            fullName: "",
            lastName: "",
            email: "",
            message: "",
            phone_number: "",
        });
    };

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

            <ContactSection />
        </div>
    );
}