"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { useCreateContactMessage } from "@/hooks/public/contact";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    message: "",
    phone: "",
  });
  const [phoneError, setPhoneError] = useState<string>("");

  const { contact_info } = useAppSelector(
    (state) => state.websiteContent
  );

  const mapSrc = contact_info?.imap;

  // Create contact message
  const contactMutation = useCreateContactMessage();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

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
      name: form.fullName,
      email: form.email,
      message: form.message,
      phone_number: form.phone,
    });

    setForm({
      fullName: "",
      email: "",
      message: "",
      phone: "",
    });
  };

  return (
    <main className="min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-6  lg:px-10 py-20 lg:py-24">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1
            className="text-4xl sm:text-3xl lg:text-4xl text-neutral-1 mb-6 font-bold text-center "
            style={{ fontFamily: 'var(--font-gill-sans)' }}
          >
            Get in Touch
          </h1>
          <p className="text-[15px] text-center text-neutral-1 leading-relaxed max-w-sm mx-auto ">
            Whether you have a question about our suites or wish to make a
            special request, our concierge team is at your service.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-background rounded-2xl px-8 lg:px-10 py-4 border  shadow-lg mb-6">
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl font-bold text-foreground mb-8"
          >
            Send a Message
          </h2>

          <form className="space-y-6">

            {/* Full Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="fullName"
                  className="text-sm text-foreground tracking-wide"
                >
                  Full name
                </label>

                <Input
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm text-foreground tracking-wide"
                >
                  Email address
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="block text-sm text-foreground tracking-wide"
                >
                  Phone number
                </label>
                <Input
                  name="phone"
                  type="text"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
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
              <Textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-background bg-background text-sm text-foreground resize-none outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary text-foreground rounded-xl text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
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