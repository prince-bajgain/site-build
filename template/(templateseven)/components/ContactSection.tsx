"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage } from "@/hooks/public/contact";
import { useAppSelector } from "@/store/hooks";

export default function ContactSection() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const { contact_info, status } = useAppSelector((state) => state.websiteContent);
  const contactMutation = useCreateContactMessage();

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  if (status === "loading") {
    return (
      <section className="w-full bg-secondary text-white py-16 animate-pulse" id="contact" style={fontStyle}>
        <div className="container mx-auto">
          {/* Title Skeleton */}
          <div className="flex flex-col items-center mb-16">
            <div className="h-10 bg-slate-100/20 rounded w-48" />
          </div>

          {/* Three Info Columns Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center mb-16">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-slate-100/20 rounded-xl flex items-center justify-center mb-3 shrink-0" />
                <div className="h-5 bg-slate-100/20 rounded w-20" />
                <div className="h-4 bg-slate-100/10 rounded w-32" />
              </div>
            ))}
          </div>

          {/* Form Card Skeleton */}
          <div className="bg-white rounded-xl p-8 shadow-xl border border-slate-100 mx-auto mb-10 max-w-4xl">
            <div className="h-6 bg-slate-200 rounded w-1/4 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-12 bg-slate-200 rounded-md w-full" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-12 bg-slate-200 rounded-md w-full" />
              </div>
            </div>
            <div className="space-y-2 mb-6">
              <div className="h-3 bg-slate-100 rounded w-1/4" />
              <div className="h-24 bg-slate-200 rounded-md w-full" />
            </div>
            <div className="h-14 bg-slate-200 rounded-md w-full" />
          </div>

          {/* Map Skeleton */}
          <div className="w-full mx-auto h-[280px] sm:h-[350px] rounded-xl bg-slate-100/20" />
        </div>
      </section>
    );
  }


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
      if (!form.fullName.trim()) {
        alert("Please enter your name");
        return;
      }
      if (!form.email.trim()) {
        alert("Please enter your email");
        return;
      }
      if (!form.message.trim()) {
        alert("Please enter a message");
        return;
      }

      await contactMutation.mutateAsync({
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone_number: "",
        message: form.message.trim(),
      });

      alert("Message sent successfully!");
      setForm({
        fullName: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Failed to send contact message:", error);
    }
  };

  const mapSrc = contact_info?.imap;
  const address = contact_info?.address1 || "";
  const phoneNumber = contact_info?.phone_number1 || "";
  const emailAddress = contact_info?.email1 || "";
  const shortInfo = contact_info?.short_info || "";

  return (
    <section className="w-full bg-secondary text-white py-16" id="contact" style={fontStyle}>
      <div className="container mx-auto">

        <div className="text-center mx-auto mb-16" style={fontStyle}>
          <h2
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-white"
            style={fontStyle}
          >
            Contact Us
          </h2>
          {/* <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light" style={fontStyle}>
            {shortInfo}
          </p> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center mb-16" style={fontStyle}>
          <div className="flex flex-col items-center gap-1" style={fontStyle}>
            <div className="w-12 h-12 bg-white text-secondary rounded-xl flex items-center justify-center shadow-md mb-3 shrink-0">
              <MapPin className="w-7 h-7" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-bold tracking-wide" style={fontStyle}>
              Address
            </h3>
            <p className="text-sm text-white/80 font-light" style={fontStyle}>
              {address}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1" style={fontStyle}>
            <div className="w-12 h-12 bg-white text-secondary rounded-xl flex items-center justify-center shadow-md mb-3 shrink-0">
              <Phone className="w-7 h-7" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-bold tracking-wide" style={fontStyle}>
              Phone
            </h3>
            <p className="text-sm text-white/80 font-light" style={fontStyle}>
              {phoneNumber}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1" style={fontStyle}>
            <div className="w-12 h-12 bg-white text-secondary rounded-xl flex items-center justify-center shadow-md mb-3 shrink-0">
              <Mail className="w-7 h-7" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-bold tracking-wide" style={fontStyle}>
              Email
            </h3>
            <p className="text-sm text-white/80 font-light" style={fontStyle}>
              {emailAddress}
            </p>
          </div>
        </div>

        <div className="bg-white text-slate-800 rounded-xl p-8 shadow-xl border border-slate-100 mx-auto mb-10" style={fontStyle}>
          <h3 className="text-2xl font-bold text-slate-800 mb-8" style={fontStyle}>
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6" style={fontStyle}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" style={fontStyle}>
              <div className="flex flex-col gap-2" style={fontStyle}>
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Ram Sharma"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 border border-slate-100 bg-[#F9FAFB] rounded-md outline-none text-slate-800 text-sm focus:border-secondary focus:bg-white transition-all duration-200"
                  style={fontStyle}
                />
              </div>

              <div className="flex flex-col gap-2" style={fontStyle}>
                <label className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="ram@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-4 border border-slate-100 bg-[#F9FAFB] rounded-md outline-none text-slate-800 text-sm focus:border-secondary focus:bg-white transition-all duration-200"
                  style={fontStyle}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2" style={fontStyle}>
              <label className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Your Message
              </label>
              <textarea
                name="message"
                placeholder="How can we help you?"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full p-4 border border-slate-100 bg-[#F9FAFB] rounded-md outline-none text-slate-800 text-sm focus:border-secondary focus:bg-white transition-all duration-200 resize-none"
                style={fontStyle}
              />
            </div>

            <button
              type="submit"
              disabled={contactMutation.isPending}
              className="w-full bg-secondary text-white text-base font-semibold py-4 rounded-md hover:opacity-95 transition-all duration-200 shadow-md select-none cursor-pointer"
              style={fontStyle}
            >
              {contactMutation.isPending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <div className="w-full mx-auto h-[280px] sm:h-[350px] rounded-xl border border-white/10 overflow-hidden relative bg-background/50" style={fontStyle}>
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
            <div className="w-full h-full bg-[#1A1F36] flex items-center justify-center text-white/50 text-xs">
              Map frame coordinates not available
            </div>
          )}

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-white/95 backdrop-blur-md text-gray-900 rounded-xl shadow-xl z-10 p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm">
              <MapPin className="w-7 h-7 text-secondary" />
              <span className="font-medium text-slate-800">{address}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
