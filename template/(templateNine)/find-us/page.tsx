"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

type FormErrors = {
  fullName?: string;
  email?: string;
  phone_number?: string;
  message?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-1">{message}</p>;
}

const ContactContent = () => {
  const { data: banner } = useBanners();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
    phone_number: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const { data: contactInfoData } = useGetContactInfo();
  const contact = contactInfoData?.data;

  const contactMutation = useCreateContactMessage();

  const clearFieldError = (field: keyof FormErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name as keyof FormErrors);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim())
      newErrors.fullName = "Full name is required.";

    if (!formData.email.trim())
      newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address.";

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = "Phone number is required.";
    } else if (!/^\+?\d+$/.test(formData.phone_number)) {
      newErrors.phone_number = "Only digits are allowed (optionally starting with +).";
    } else {
      const digits = formData.phone_number.replace(/\D/g, "");
      if (digits.length < 8)
        newErrors.phone_number = "Phone number must be at least 8 digits.";
      else if (digits.length > 15)
        newErrors.phone_number = "Phone number must not exceed 15 digits.";
    }

    if (!formData.message.trim())
      newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!validate()) return;

    await contactMutation.mutateAsync({
      name: formData.fullName,
      email: formData.email,
      message: formData.message,
      phone_number: formData.phone_number,
    });

    setFormData({ fullName: "", email: "", message: "", phone_number: "" });
    setErrors({});
  };

  const contactInfo = [
    {
      icon: <MapPin size={18} className="text-light-4 mt-0.5 shrink-0" />,
      text: contact?.address1 || "",
    },
    {
      icon: <Phone size={18} className="text-light-4 shrink-0" />,
      text: contact?.phone_number1,
    },
    {
      icon: <Mail size={18} className="text-light-4 shrink-0" />,
      text: contact?.email2,
    },
  ];

  const inputClass = (field: keyof FormErrors) =>
    `w-full border-b pb-3 text-sm bg-transparent outline-none transition-colors placeholder:text-neutral-300 ${
      errors[field]
        ? "border-red-400 focus:border-red-400"
        : "border-neutral-300 focus:border-light-4"
    }`;

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
        <Image
          src={getImageUrl(banner?.contact_page) || "/public/hotel-image.jpg"}
          alt="About Us - Hotel Darbar"
          fill
          unoptimized
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35 z-10" />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Contact Us
          </h1>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <main className="bg-neutral-1 min-h-screen py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl md:text-6xl font-light text-neutral-11 mb-2 leading-tight"
            >
              Get In Touch
            </h1>
            <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
              <Image src="/Line(2).png" alt="line" unoptimized width={324} height={24} />
            </div>
            <p
              className="text-neutral-9 text-[15px] leading-relaxed max-w-md mx-auto"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Whether you have a question about our suites or wish to make a
              special request, our concierge team is at your service.
            </p>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6">

            {/* Left — Form */}
            <div className="border border-neutral-2 shadow-sm p-8 lg:p-10">
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl font-light text-neutral-11 mb-8"
              >
                Send a Message
              </h2>

              <form className="flex flex-col gap-8">

                {/* Name + Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                  {/* Full Name */}
                  <div>
                    <label
                      className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      First name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className={`${inputClass("fullName")} text-neutral-9`}
                    />
                    <FieldError message={errors.fullName} />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className={`${inputClass("email")} text-neutral-800`}
                    />
                    <FieldError message={errors.email} />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      placeholder="+977 9800000000"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className={`${inputClass("phone_number")} text-neutral-800`}
                    />
                    <FieldError message={errors.phone_number} />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={6}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className={`${inputClass("message")} text-neutral-800 resize-none`}
                  />
                  <FieldError message={errors.message} />
                </div>

                {/* Submit */}
                <button
                  onClick={handleSubmit}
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-light-4 hover:bg-red-800 text-neutral-1 text-xs font-bold tracking-[0.22em] uppercase py-4 transition-colors duration-200 cursor-pointer disabled:opacity-60"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Right — Contact Info */}
            <div className="flex flex-col gap-0">

              {/* Contact Info */}
              <div className="flex flex-col gap-6 pb-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-red-200 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <span
                      className="text-[16px] text-neutral-11"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="border border-neutral-200 flex-1 min-h-70">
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
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactContent;