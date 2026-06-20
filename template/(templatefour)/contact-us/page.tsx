"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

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

            {/* Main Content */}
            <main className="min-h-screen bg-background font-dm-sans">
                <div className="max-w-225 mx-auto px-6 py-16">

                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h1
                            className="text-4xl sm:text-3xl lg:text-4xl text-foreground mb-6 font-bold text-center"
                            style={{ fontFamily: 'var(--font-gill-sans)' }}
                        >
                            Get in Touch
                        </h1>

                        <p className="text-[15px] text-center text-foreground leading-relaxed max-w-sm mx-auto">
                            Whether you have a question about our suites or wish to make a
                            special request, our concierge team is at your service.
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-background rounded-2xl p-8 lg:p-10 shadow-sm mb-6">
                        <h2
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-3xl font-bold text-foreground mb-8"
                        >
                            Send a Message
                        </h2>

                        <form className="space-y-6">

                            {/* First + Last Name */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label
                                        htmlFor="fullName"
                                        className="text-sm text-foreground tracking-wide"
                                    >
                                        First name
                                    </label>
                                    <input
                                        id="fullName"
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="lastName"
                                        className="block text-sm text-foreground tracking-wide"
                                    >
                                        Last name
                                    </label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label
                                        htmlFor="email"
                                        className="block text-sm text-foreground tracking-wide"
                                    >
                                        Email address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                        required
                                    />
                                </div>

                                {/* Phone Number */}
                                <div className="space-y-2">
                                    <label
                                        htmlFor="phone_number"
                                        className="block text-sm text-foreground tracking-wide"
                                    >
                                        Phone Number
                                    </label>
                                    <input
                                        id="phone_number"
                                        type="text"
                                        name="phone_number"
                                        value={formData.phone_number}
                                        onChange={handleChange}
                                        className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                        required
                                    />
                                    {phoneError && (
                                        <p className="text-red-500 text-xs mt-1">
                                            {phoneError}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="message"
                                    className="block text-sm text-foreground tracking-wide"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={8}
                                    className="w-full px-4 py-3 rounded-xl border border-background bg-background text-sm text-foreground resize-none outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                onClick={handleSubmit}
                                disabled={contactMutation.isPending}
                                className="w-full h-12 bg-primary hover:bg-primary disabled:bg-foreground/70 text-background rounded-xl text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info + Map */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        {/* Contact Info */}
                        <div className="bg-background rounded-2xl p-7 flex flex-col justify-center gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4 text-background" />
                                </div>
                                <span className="text-sm text-foreground">
                                    {contact?.address1 || "Kathmandu, Nepal"}
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-background" />
                                </div>
                                <span className="text-sm text-foreground">
                                    {contact?.phone_number1 || "+977 1 234 5678"}
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                                    <Mail className="w-4 h-4 text-background" />
                                </div>
                                <span className="text-sm text-foreground">
                                    {contact?.email1 || "himalaya@company.com"}
                                </span>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-background rounded-2xl overflow-hidden min-h-[220px]">
                            {contact?.imap ? (
                                <iframe
                                    title="Easy Stay Location"
                                    src={contact.imap}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: "220px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            ) : (
                                <iframe
                                    title="Easy Stay Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56516.31625952508!2d85.29111791757811!3d27.70895594440727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2s!4v1716000000000!5m2!1sen!2s"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: "220px" }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}