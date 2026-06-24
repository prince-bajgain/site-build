"use client";

import { useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { ContactSkeleton } from "@/components/(public)/loader/contact";
import { useBanners } from "@/hooks/public/banner";


const ContactPage = () => {
    const { data: banner } = useBanners();
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        message: "",
        phone_number: "",
    });
    const [phoneError, setPhoneError] = useState<string>("");

    // Get contact info
    const { data: contactInfoData, isLoading } = useGetContactInfo();
    const contact = contactInfoData?.data;

    // Create contact message
    const contactMutation = useCreateContactMessage();

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value });

        if (name === "phone_number") {
            const error = validatePhone(value);
            setPhoneError(error);
        }
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        await contactMutation.mutateAsync({
            name: formData.fullName,
            email: formData.email,
            message: formData.message,
            phone_number: formData.phone_number
        });
        setFormData({
            fullName: "",
            email: "",
            message: "",
            phone_number: "",
        });
    };

    const contactInfo = [
        {
            icon: <MapPin size={18} className="text-background mt-0.5 shrink-0" />,
            text: contact?.address1 || "450 Lexicon Avenue, Financial District, New York, NY 10004",
        },
        {
            icon: <Phone size={18} className="text-background shrink-0" />,
            text: contact?.phone_number1 || "+1 (212) 888-ARCH",
        },
        {
            icon: <Mail size={18} className="text-background shrink-0" />,
            text: contact?.email1 || "arveshchaudhary@gmail.com",
        },
    ];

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

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image={banner?.contact_page || "/public/about-banner.png"}
                title="Contact Us"
                name=""
            />

            {/* Contact Section */}
            <section className="bg-foreground py-16">
                <Container>
                    {isLoading ? (
                        <ContactSkeleton />
                    ) : (
                        <div className="flex flex-col md:flex-row gap-8">

                            {/* Left — Get in Touch */}
                            <div className="flex flex-col gap-6 md:w-1/2">
                                <div>
                                    <h2
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
                                    >
                                        Get in Touch
                                    </h2>
                                    <p className="text-background/60 text-sm leading-relaxed mb-10 max-w-sm">
                                        Whether you have a question about our suites or wish to make a
                                        special request, our concierge team is at your service.
                                    </p>
                                </div>

                                {/* Contact Info */}
                                <ul className="flex flex-col gap-4">
                                    {contactInfo.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="bg-primary p-2 rounded-sm">
                                                {item.icon}
                                            </span>
                                            <span className="text-background text-sm leading-relaxed mt-1">
                                                {item.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Map */}
                                <div className="w-full h-52 overflow-hidden rounded-sm">
                                    {contact?.imap && (
                                        <div className="w-full h-full">
                                            <iframe
                                                src={
                                                    contact.imap?.match(/src="([^"]+)"/)?.[1] ||
                                                    contact.imap?.replace(/"/g, "").trim()
                                                }
                                                className="w-full h-full border-0 rounded-sm"
                                                allowFullScreen
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                                title="Hotel Location"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right — Send a Message */}
                            <div className="md:w-1/2 bg-foreground p-4 flex flex-col gap-6">
                                <h3
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-3xl md:text-4xl font-light text-background mb-10"
                                >
                                    Send a Message
                                </h3>

                                <div className="flex flex-col gap-5">
                                    <div className="flex flex-col md:flex-row gap-4">
                                        <div className="flex-1 flex flex-col gap-1">
                                            <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                className="bg-transparent border-b border-text-foreground/30  text-background text-sm py-2"
                                            />
                                        </div>

                                        <div className="flex-1 flex flex-col gap-1">
                                            <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="bg-transparent border-b border-text-foreground/30  text-background text-sm py-2"
                                            />
                                        </div>

                                    </div>
                                    <div className="flex-1 flex flex-col gap-1">
                                        <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                                            Phone Number
                                        </label>
                                        <input
                                            type="text"
                                            name="phone_number"
                                            value={formData.phone_number}
                                            onChange={handleChange}
                                            className="bg-transparent border-b border-text-foreground/30 text-background text-sm py-2"
                                        />
                                        {phoneError && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {phoneError}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                                            Your Message
                                        </label>
                                        <textarea
                                            name="message"
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="bg-transparent border-b border-text-foreground/30  text-background text-sm py-2 resize-none"
                                        />
                                    </div>

                                    <Button
                                        onClick={handleSubmit}
                                        disabled={contactMutation.isPending}
                                        className="w-full rounded-none bg-primary hover:bg-primary/80 text-background text-[11px] font-bold tracking-[0.22em] uppercase py-6 cursor-pointer"
                                    >
                                        {contactMutation.isPending ? "Sending..." : "Send Message"}
                                    </Button>
                                </div>
                            </div>

                        </div>
                    )}
                </Container>
            </section>
        </div>
    );
};

export default ContactPage;