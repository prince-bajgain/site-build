
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { useAppSelector } from "@/store/hooks";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
    phone: "",
  });
    const [phoneError, setPhoneError] = useState<string>("");

  const { contact_info } = useAppSelector(
    (state) => state.websiteContent
  );

  const address1 = contact_info?.address1;

  const mapSrc = contact_info?.imap;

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

  const handleSubmit = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();

    await contactMutation.mutateAsync({
      name: formData.fullName,
      email: formData.email,
      message: formData.message,
      phone_number: formData.phone,
    });

    setFormData({
      fullName: "",
      email: "",
      message: "",
      phone: "",
    });
  };



  return (
    <section className="bg-neutral-2 py-6 lg:py-10">
      <main className="bg-neutral-2 min-h-screen py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl md:text-6xl font-light text-neutral-11 mb-2 leading-tight"
            >
              Get In Touch
            </h1>

            {/* Decorative red SVG underline */}
            <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
              <Image
                src="/Line(2).png"
                alt="line"
                width={324}
                height={24}
              />
            </div>

            <p
              className="text-neutral-9 text-[15px] leading-relaxed max-w-md mx-auto"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {contact_info?.short_info}
            </p>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6">

            {/* Left — Form */}
            <div className="border border-neutral-2  shadow-sm p-8 lg:p-10">
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl font-light text-neutral-11 mb-8"
              >
                Send a Message
              </h2>

              <form

                className="flex flex-col gap-8"
              >

                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                  <div>
                    <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Full name
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-9 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Email address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                  </div>
                </div>
                {/* Phone Number */}

                <div>
                  <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Phone Number
                  </label>

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                  />
                     {phoneError && (
                      <p className="text-red-500 text-xs mt-1">
                        {phoneError}
                      </p>
                    )}
                </div>



                {/* Message */}
                <div>
                  <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Message
                  </label>

                  <textarea
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  onClick={handleSubmit}
                  className="w-full bg-light-4 hover:bg-red-800 text-neutral-1 text-xs font-bold tracking-[0.22em] uppercase py-4 transition-colors duration-200 cursor-pointer"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Send Message
                </button>
              </form>
            </div>

            {/* Right — Contact Info */}
            <div className="flex flex-col gap-0">

              {/* Contact Info */}
              <div className=" flex flex-col gap-6 pb-4">

                {/* Address */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10  border border-red-200 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-light-4" />
                  </div>

                  <span className="text-[16px] text-neutral-11" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {address1}
                  </span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10  border border-red-200 flex items-center justify-center shrink-0"
                  >
                    <Phone className="w-4 h-4 text-light-4" />
                  </div>

                  <a
                    href="tel:+97712345678"
                    className="text-[16px] w-70 text-neutral-11 hover:text-light-4 transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {contact_info?.phone_number1}
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10  border border-red-200 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-light-4" />
                  </div>

                  <a
                    href="mailto:himalaya@company.com"
                    className="text-[16px] text-neutral-11 hover:text-light-4 transition-colors"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }} >
                    {contact_info?.email1}
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="border border-neutral-200 flex-1 min-h-70">
                {contact_info?.imap && (
                  <iframe
                    src={
                      contact_info.imap?.match(/src="([^"]+)"/)?.[1] ||
                      contact_info.imap?.replace(/"/g, "").trim()
                    }
                    className="w-full h-full border-0 rounded-sm"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Hotel Location"
                  />
                )}
              </div>
            </div>
          </div>

        </div>
      </main>
    </section>
  );
};

export default ContactSection;