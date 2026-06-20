"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { useCreateContactMessage } from "@/hooks/public/contact";


export default function ContactSection() {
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

  const address1 = contact_info?.address1;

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
    <section className="bg-foreground py-20 md:py-24">
      <div className="max-w-[7xl] mx-auto px-6 lg:px-13">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="flex flex-col">

            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
            >
              Get in Touch
            </h2>

            <p className="text-foreground/20 text-sm leading-relaxed mb-10 max-w-sm">
              {contact_info?.short_info}
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-6 mb-10">

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-background" />
                </div>

                <div>
                  <p className="text-background text-sm leading-relaxed">
                    {address1}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-background" />
                </div>


                {contact_info?.phone_number1 && (
                  <a
                    href={`tel:${contact_info.phone_number1}`}
                    className="text-background text-sm hover:text-primary transition-colors"
                  >
                    {contact_info.phone_number1}
                  </a>
                )}
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-background" />
                </div>

                {contact_info?.email1 && (
                  <a
                    href={`mailto:${contact_info.email1}`}
                    className="text-background text-sm hover:text-primary transition-colors"
                  >
                    {contact_info.email1}
                  </a>
                )}
              </div>
            </div>

            {/* Map */}
            <div className="w-full overflow-hidden rounded-lg flex-1 min-h-[220px]">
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

          {/* ───────── Right Column ───────── */}
          <div className="flex flex-col bg-background/20 p-7">
            <h3
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl md:text-4xl font-light text-background mb-10"
            >
              Send a Message
            </h3>

            <form className="flex flex-col gap-8">

              {/* Full Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                {/* Full Name */}
                <div>
                  <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                    Full Name
                  </label>

                  <Input
                    type="text"
                    name="fullName"
                    placeholder="John Doe"
                    value={form.fullName}
                    onChange={handleChange}
                    className="bg-transparent border-0 border-b border-background/30 rounded-none px-0 pb-3 h-auto text-sm text-background placeholder:text-background/30 focus-visible:ring-0 focus-visible:border-primary"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                    Email Address
                  </label>

                  <Input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="bg-transparent border-0 border-b border-background/30 rounded-none px-0 pb-3 h-auto text-sm text-background placeholder:text-background/30 focus-visible:ring-0 focus-visible:border-primary"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                  Phone Number
                </label>

                <Input
                  type="text"
                  name="phone"
                  placeholder="+1 234 567 8901"
                  value={form.phone}
                  onChange={handleChange}
                  className="bg-transparent w-70 border-0 border-b border-background/30 rounded-none px-0 pb-3 h-auto text-sm text-background placeholder:text-background/30 focus-visible:ring-0 focus-visible:border-primary"
                />
                {phoneError && (
                  <p className="text-red-500 text-xs mt-1">
                    {phoneError}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                  Your Message
                </label>

                <Textarea
                  name="message"
                  rows={6}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={handleChange}
                  className="bg-transparent border-0 border-b border-background/20 rounded-none px-0 pb-3 min-h-35 text-sm text-background placeholder:text-background/20 resize-none focus-visible:ring-0 focus-visible:border-primary"
                />
              </div>

              {/* Submit Button */}
              <Button
                onClick={handleSubmit}
                type="submit"
                className="w-full rounded-none bg-primary hover:bg-primary text-background text-[11px] font-bold tracking-[0.22em] uppercase py-6 cursor-pointer"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}