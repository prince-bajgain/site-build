"use client";

import { useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { ContactSkeleton } from "@/components/(public)/loader/contact";


const ContactPage = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        message: "",
    });
    // Get contact info
    const { data: contactInfoData, isLoading } = useGetContactInfo();
    const contact = contactInfoData?.data;

    // Create contact message
    const contactMutation = useCreateContactMessage();

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        await contactMutation.mutateAsync({
            name: formData.fullName,
            email: formData.email,
            message: formData.message,
        });
        setFormData({
            fullName: "",
            email: "",
            message: "",
        });
    };

    const contactInfo = [
        {
            icon: <MapPin size={18} className="text-[#FDFDFD] mt-0.5 shrink-0" />,
            text: contact?.address1 || "450 Lexicon Avenue, Financial District, New York, NY 10004",
        },
        {
            icon: <Phone size={18} className="text-[#FDFDFD] shrink-0" />,
            text: contact?.phone_number1 || "+1 (212) 888-ARCH",
        },
        {
            icon: <Mail size={18} className="text-[#FDFDFD] shrink-0" />,
            text: contact?.email1 || "arveshchaudhary@gmail.com",
        },
    ];

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Contact Us"
                name=""
            />

            {/* Contact Section */}
            <section className="bg-[#0D1F3C] py-16">
                <Container>
                    {isLoading ? (
                        <ContactSkeleton />
                    ) : (
                        <div className="flex flex-col md:flex-row gap-8">

                            {/* Left — Get in Touch */}
                            <div className="flex flex-col gap-6 md:w-1/2">
                                <div>
                                    <h2
                                        className="text-2xl md:text-3xl font-bold text-white mb-3"
                                        style={{ fontFamily: "var(--font-cormorant)" }}
                                    >
                                        Get in Touch
                                    </h2>
                                    <p className="text-[#E9EEF2] text-sm leading-relaxed">
                                        Whether you have a question about our suites or wish to make a
                                        special request, our concierge team is at your service.
                                    </p>
                                </div>

                                {/* Contact Info */}
                                <ul className="flex flex-col gap-4">
                                    {contactInfo.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="bg-[#C9960C] p-2 rounded-sm">
                                                {item.icon}
                                            </span>
                                            <span className="text-[#E9EEF2] text-sm leading-relaxed mt-1">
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
                            <div className="md:w-1/2 bg-[#112E49] p-4 flex flex-col gap-6">
                                <h2
                                    className="text-2xl md:text-3xl font-bold text-white"
                                    style={{ fontFamily: "var(--font-cormorant)" }}
                                >
                                    Send a Message
                                </h2>

                                <div className="flex flex-col gap-5">
                                    <div className="flex flex-col md:flex-row gap-4">
                                        <div className="flex-1 flex flex-col gap-1">
                                            <label className="text-[#E9EEF2] font-bold text-[10px] tracking-widest uppercase">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                className="bg-transparent border-b border-[#E9EEF2]/30 text-white text-sm py-2"
                                            />
                                        </div>

                                        <div className="flex-1 flex flex-col gap-1">
                                            <label className="text-[#E9EEF2] font-bold text-[10px] tracking-widest uppercase">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="bg-transparent border-b border-[#E9EEF2]/30 text-white text-sm py-2"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-[#E9EEF2] font-bold text-[10px] tracking-widest uppercase">
                                            Your Message
                                        </label>
                                        <textarea
                                            name="message"
                                            rows={5}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="bg-transparent border-b border-[#E9EEF2]/30 text-white text-sm py-2 resize-none"
                                        />
                                    </div>

                                    <Button
                                        onClick={handleSubmit}
                                        disabled={contactMutation.isPending}
                                        className="w-full bg-[#C9960C] text-white text-xs font-bold tracking-widest uppercase py-5 cursor-pointer"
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