"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchContactInfo, addContactMessage, selectContactInfo, selectStatus } from "@/store/features/template/contact-slice";
import { toast } from "sonner";

export default function ContactPage() {
    const dispatch = useAppDispatch();
    const contactInfo = useAppSelector(selectContactInfo);
    const status = useAppSelector(selectStatus);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
    });

    useEffect(() => {
        dispatch(fetchContactInfo());
    }, [dispatch]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.firstName || !form.lastName || !form.email || !form.message) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            await dispatch(addContactMessage({
                name: `${form.firstName} ${form.lastName}`,
                email: form.email,
                message: form.message,
            })).unwrap();

            toast.success("Your message has been sent successfully!");
            setForm({
                firstName: "",
                lastName: "",
                email: "",
                message: "",
            });
        } catch (err: any) {
            toast.error(err || "Failed to send message. Please try again.");
        }
    };

    return (
        <div>
            {/* ─── Hero Section with Transparent Navbar overlaid ─── */}
            <section className="relative h-85 md:h-100 lg:h-110 overflow-hidden">

                {/* Background Image */}
                <Image
                    src="/goa_baech.jpg"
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
                <div className="max-w-225 mx-auto px-6 py-16">

                    {/* Heading */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl sm:text-3xl lg:text-4xl text-neutral-11 mb-6 font-bold text-center "
                            style={{ fontFamily: 'var(--font-gill-sans)' }}>
                            Get in Touch
                        </h1>

                        <p className="text-[15px] text-center text-neutral-11 leading-relaxed max-w-sm mx-auto ">
                            Whether you have a question about our suites or wish to make a
                            special request, our concierge team is at your service.
                        </p>
                    </div>

                    {/* Form Card */}
                    <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-sm mb-6">
                        <h2
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-3xl font-bold text-neutral-11 mb-8"
                        >
                            Send a Message
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* First + Last Name */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label
                                        htmlFor="firstName"
                                        className="text-sm text-neutral-11 tracking-wide"
                                    >
                                        First name
                                    </label>
                                    <input
                                        id="firstName"
                                        type="text"
                                        placeholder="First name"
                                        value={form.firstName}
                                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                                        className="w-full h-11 px-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder:text-neutral-300 outline-none focus:border-[#D4680A] focus:ring-1 focus:ring-[#D4680A] transition-colors"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label
                                        htmlFor="lastName"
                                        className="block text-sm text-neutral-11 tracking-wide"
                                    >
                                        Last name
                                    </label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        placeholder="Last name"
                                        value={form.lastName}
                                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                                        className="w-full h-11 px-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder:text-neutral-300 outline-none focus:border-[#D4680A] focus:ring-1 focus:ring-[#D4680A] transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="email"
                                    className="block text-sm text-neutral-11 tracking-wide"
                                >
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="your.email@example.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className="w-full h-11 px-4 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 placeholder:text-neutral-300 outline-none focus:border-[#D4680A] focus:ring-1 focus:ring-[#D4680A] transition-colors"
                                    required
                                />
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label
                                    htmlFor="message"
                                    className="block text-sm text-neutral-11 tracking-wide"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={8}
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-800 resize-none outline-none focus:border-[#D4680A] focus:ring-1 focus:ring-[#D4680A] transition-colors"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full h-12 bg-[#D4680A] hover:bg-[#b85a08] disabled:bg-[#f3a051] text-white rounded-xl text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
                            >
                                {status === "loading" ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </div>

                    {/* Contact Info + Map */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        {/* Contact Info */}
                        <div className="bg-white rounded-2xl p-7 flex flex-col justify-center gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#D4680A] flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm text-neutral-11">
                                    {contactInfo?.address1 || "Kathmandu, Nepal"}
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#D4680A] flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm text-neutral-11">
                                    {contactInfo?.phone_number1 || "+977 1 234 5678"}
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#D4680A] flex items-center justify-center shrink-0">
                                    <Mail className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm text-neutral-11">
                                    {contactInfo?.email1 || "himalaya@company.com"}
                                </span>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-white rounded-2xl overflow-hidden min-h-[220px]">
                            {contactInfo?.imap ? (
                                <iframe
                                    title="Easy Stay Location"
                                    src={contactInfo.imap}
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