"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { useCreateContactMessage } from "@/hooks/public/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-1">{message}</p>;
}

const ContactSection = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    message: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const { contact_info } = useAppSelector((state) => state.websiteContent);
  const mapSrc = contact_info?.imap;
  const contactMutation = useCreateContactMessage();

  const clearFieldError = (field: keyof FormErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name as keyof FormErrors);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim())
      newErrors.fullName = "Full name is required.";

    if (!form.email.trim())
      newErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?\d+$/.test(form.phone)) {
      newErrors.phone = "Only digits are allowed (optionally starting with +).";
    } else {
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 8)
        newErrors.phone = "Phone number must be at least 8 digits.";
      else if (digits.length > 15)
        newErrors.phone = "Phone number must not exceed 15 digits.";
    }

    if (!form.message.trim())
      newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!validate()) return;

    await contactMutation.mutateAsync({
      name: form.fullName,
      email: form.email,
      message: form.message,
      phone_number: form.phone,
    });

    setForm({ fullName: "", email: "", message: "", phone: "" });
    setErrors({});
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full h-11 px-4 rounded-xl border bg-background text-sm text-foreground placeholder:text-background outline-none focus:ring-1 transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-400 focus:ring-red-300"
        : "border-background focus:border-primary focus:ring-primary"
    }`;

  return (
    <main className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1
            className="text-4xl sm:text-3xl lg:text-4xl text-neutral-1 mb-6 font-bold text-center"
            style={{ fontFamily: 'var(--font-gill-sans)' }}
          >
            Get in Touch
          </h1>
          <p className="text-[15px] text-center text-neutral-1 leading-relaxed max-w-sm mx-auto">
            Whether you have a question about our suites or wish to make a
            special request, our concierge team is at your service.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-background rounded-2xl px-8 lg:px-10 py-4 border shadow-lg mb-6">
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl font-bold text-foreground mb-8"
          >
            Send a Message
          </h2>

          <form className="space-y-6">

            {/* Full Name + Email + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-sm text-foreground tracking-wide">
                  Full name <span className="text-red-500">*</span>
                </label>
                <Input
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={handleChange}
                  className={inputClass("fullName")}
                />
                <FieldError message={errors.fullName} />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="block text-sm text-foreground tracking-wide">
                  Email address <span className="text-red-500">*</span>
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass("email")}
                />
                <FieldError message={errors.email} />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-sm text-foreground tracking-wide">
                  Phone number <span className="text-red-500">*</span>
                </label>
                <Input
                  name="phone"
                  type="text"
                  placeholder="+977 9800000000"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass("phone")}
                />
                <FieldError message={errors.phone} />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="block text-sm text-foreground tracking-wide">
                Message <span className="text-red-500">*</span>
              </label>
              <Textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border bg-background text-sm text-foreground resize-none outline-none focus:ring-1 transition-colors ${
                  errors.message
                    ? "border-red-400 focus:border-red-400 focus:ring-red-300"
                    : "border-background focus:border-primary focus:ring-primary"
                }`}
              />
              <FieldError message={errors.message} />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              type="submit"
              disabled={contactMutation.isPending}
              className="w-full h-12 bg-primary hover:bg-primary text-foreground rounded-xl text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer disabled:opacity-60"
            >
              {contactMutation.isPending ? "Sending..." : "Send Message"}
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
              <span className="text-sm text-foreground">{contact_info?.address1}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-background" />
              </div>
              <span className="text-sm text-foreground">{contact_info?.phone_number2}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-background" />
              </div>
              <span className="text-sm text-foreground">{contact_info?.email1}</span>
            </div>
          </div>

          {/* Map */}
          <div className="bg-background rounded-2xl overflow-hidden min-h-55">
            <iframe
              src={
                mapSrc?.match(/src="([^"]+)"/)?.[1] ||
                mapSrc?.replace(/"/g, "").trim()
              }
              className="w-full h-full border-0 rounded-sm"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Location"
            />
          </div>
        </div>

      </div>
    </main>
  );
};

export default ContactSection;