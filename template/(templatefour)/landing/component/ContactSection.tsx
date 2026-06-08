"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(form);
    setForm({ firstName: "", lastName: "", message: "" });
  };

  return (
    <main className="min-h-screen bg-primary">
      <div className="max-w-[900px] mx-auto px-6 lg:px-0 py-20 lg:py-24">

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
        <div className="bg-background rounded-2xl p-8 lg:p-10 shadow-lg mb-6">
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl font-bold text-foreground mb-8"
          >
            Send a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* First + Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="firstName"
                   className="text-sm text-foreground tracking-wide"
                >
                  First name
                </label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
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
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full h-11 px-4 rounded-xl border border-background bg-background text-sm text-foreground placeholder:text-background outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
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
                rows={8}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-background bg-background text-sm text-foreground resize-none outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            {/* Submit */}
            <button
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
              <span className="text-sm text-foreground">Kathmandu, Nepal</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-background" />
              </div>
              <span className="text-sm text-foreground">+977 1 234 5678</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-background" />
              </div>
              <span className="text-sm text-foreground">himalaya@company.com</span>
            </div>
          </div>

          {/* Map */}
          <div className="bg-background rounded-2xl overflow-hidden min-h-[220px]">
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
          </div>
        </div>

      </div>
    </main>
  );
};

export default ContactSection;