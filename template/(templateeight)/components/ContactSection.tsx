"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage } from "@/hooks/public/contact";
import { useAppSelector } from "@/store/hooks";

export default function ContactSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const { contact_info } = useAppSelector(
    (state) => state.websiteContent
  );

  const contactMutation = useCreateContactMessage();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const fullName = `${form.firstName} ${form.lastName}`.trim();

      if (!fullName) {
        alert("Please enter your name");
        return;
      }
      if (!form.email) {
        alert("Please enter your email");
        return;
      }
      if (!form.message) {
        alert("Please enter a message");
        return;
      }

      await contactMutation.mutateAsync({
        name: fullName,
        email: form.email,
        phone_number: form.phone,
        message: form.message,
      });

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Failed to send contact message:", error);
    }
  };

  const mapSrc = contact_info?.imap;
  const address = contact_info?.address1;
  const phoneNumber = contact_info?.phone_number1;
  const emailAddress = contact_info?.email1;

  return (
    <section className="w-full bg-secondary text-white py-16" id="contact">
      <div className="container">

        <div className="max-w-3xl mb-10">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 uppercase"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            GET IN TOUCH
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
            {contact_info?.short_info ||
              "Whether you have a question about our suites or wish to make a special request, our concierge team is at your service."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 lg:gap-16 items-start">

          <form onSubmit={handleSubmit} className="flex flex-col gap-10">
            <h3
              className="text-2xl sm:text-3xl font-medium tracking-wide"
              style={{ fontFamily: "var(--font-inter), sans-serif" }}
            >
              Send a Message
            </h3>

            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase font-semibold">
                    FIRST NAME
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="border-b border-white/30 pb-2 text-sm text-white bg-transparent outline-none focus:border-white transition-colors duration-200"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase font-semibold">
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="border-b border-white/30 pb-2 text-sm text-white bg-transparent outline-none focus:border-white transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase font-semibold">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="border-b border-white/30 pb-2 text-sm text-white bg-transparent outline-none focus:border-white transition-colors duration-200"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase font-semibold">
                    PHONE NUMBER
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="border-b border-white/30 pb-2 text-sm text-white bg-transparent outline-none focus:border-white transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] sm:text-xs text-white/70 tracking-widest uppercase font-semibold">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="border-b border-white/30 pb-2 text-sm text-white bg-transparent outline-none focus:border-white transition-colors duration-200 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={contactMutation.isPending}
              className="w-full bg-white text-secondary text-base font-semibold tracking-widest uppercase py-4 hover:bg-white/95 transition-all duration-200 text-center select-none cursor-pointer"
            >
              {contactMutation.isPending ? "Sending..." : "SEND MESSAGE"}
            </button>
          </form>

          <div className="flex flex-col gap-8">

            <div className="flex flex-col gap-4">

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white text-secondary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-sm font-medium tracking-wide">{address}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white text-secondary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-sm font-medium tracking-wide">{phoneNumber}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white text-secondary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="text-sm font-medium tracking-wide">{emailAddress}</span>
              </div>

            </div>

            <div className="w-full h-64 border border-white/10 overflow-hidden relative">
              {mapSrc ? (
                <iframe
                  src={
                    mapSrc.match(/src="([^"]+)"/)?.[1] ||
                    mapSrc.replace(/"/g, "").trim()
                  }
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-full bg-secondary flex items-center justify-center text-white/50 text-xs">
                  Map coordinates not available
                </div>
              )}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-md text-gray-900 rounded shadow-xl z-10 p-3 text-center">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <MapPin className="w-5 h-5" />
                  <span>{address}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
