"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log("Form submitted:", form);

        // handle submit logic here
    };

    return (
        <div>
            {/* ─── Hero Section with Transparent Navbar overlaid ─── */}
            <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">

                {/* Background Image */}
                <Image
                    src="/public/about-banner.png"
                    alt="Contact Us — Easy Stay Hotel"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/35 z-10" />

                {/* Heading */}
                <div className="absolute inset-0 z-20 flex items-center justify-center px-6 lg:px-16">
                    <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold drop-shadow-lg font-gill-sans text-center">
                        Contact Us
                    </h1>
                </div>
            </section>

            {/* Main Content */}
            <main className="min-h-screen bg-[#FBF0E7] font-dm-sans">
                <div className="max-w-[900px] mx-auto px-6 py-16">

                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h1 className="font-playfair text-2xl lg:text-3xl font-semibold text-neutral-11 mb-4">
                            Get in Touch
                        </h1>

                        <p className="text-sm text-neutral-500 leading-relaxed max-w-sm mx-auto">
                            Whether you have a question about our suites or wish to make a
                            special request, our concierge team is at your service.
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm mb-6">
                        <h2 className="font-playfair text-2xl font-semibold text-neutral-11 mb-7">
                            Send a Message
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* First + Last Name */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                {/* First Name */}
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="firstName"
                                        className="text-xs font-medium text-neutral-11 tracking-wide"
                                    >
                                        First name
                                    </Label>

                                    <Input
                                        id="firstName"
                                        placeholder="First name"
                                        value={form.firstName}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                firstName: e.target.value,
                                            })
                                        }
                                        className="h-11 rounded-lg border-neutral-200 bg-white text-sm placeholder:text-neutral-400 focus-visible:ring-[#D4680A] focus-visible:ring-1 focus-visible:border-[#D4680A]"
                                    />
                                </div>

                                {/* Last Name */}
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="lastName"
                                        className="text-xs font-medium text-neutral-600 tracking-wide"
                                    >
                                        Last name
                                    </Label>

                                    <Input
                                        id="lastName"
                                        placeholder="Last name"
                                        value={form.lastName}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                lastName: e.target.value,
                                            })
                                        }
                                        className="h-11 rounded-lg border-neutral-200 bg-white text-sm placeholder:text-neutral-400 focus-visible:ring-[#D4680A] focus-visible:ring-1 focus-visible:border-[#D4680A]"
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="message"
                                    className="text-xs font-medium text-neutral-600 tracking-wide"
                                >
                                    Message
                                </Label>

                                <Textarea
                                    id="message"
                                    rows={8}
                                    value={form.message}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            message: e.target.value,
                                        })
                                    }
                                    className="rounded-lg border-neutral-200 bg-white text-sm resize-none focus-visible:ring-[#D4680A] focus-visible:ring-1 focus-visible:border-[#D4680A]"
                                />
                            </div>

                            {/* Submit */}
                            <Button
                                type="submit"
                                className="w-full h-12 bg-[#D4680A] hover:bg-[#b85a08] text-white rounded-lg text-sm font-medium tracking-wide transition-colors duration-200 shadow-none"
                            >
                                Send Message
                            </Button>
                        </form>
                    </div>

                    {/* Contact Info + Map */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        {/* Contact Info */}
                        <div className="bg-white rounded-2xl p-7 shadow-sm flex flex-col justify-center gap-5">

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#D4680A] flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4 text-white" />
                                </div>

                                <span className="text-sm text-neutral-11">
                                    Kathmandu, Nepal
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#D4680A] flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>

                                <span className="text-sm text-neutral-11">
                                    +977 1 234 5678
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#D4680A] flex items-center justify-center shrink-0">
                                    <Mail className="w-4 h-4 text-white" />
                                </div>

                                <span className="text-sm text-neutral-11">
                                    himalaya@company.com
                                </span>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm min-h-[220px]">
                            <iframe
                                title="Easy Stay Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56516.31625952508!2d85.29111791757811!3d27.70895594440727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2s!4v1716000000000!5m2!1sen!2s"
                                width="100%"
                                height="100%"
                                style={{
                                    border: 0,
                                    minHeight: "220px",
                                }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}