"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactContent = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);

    setForm({
      firstName: "",
      lastName: "",
      message: "",
    });
  };

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[430px] md:h-[430px] lg:h-[540px] overflow-hidden">
        
        {/* Background Image */}
        <Image
          src="/public/hotel-image.jpg"
          alt="About Us - Hotel Darbar"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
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
      <main className="bg-neutral-1 min-h-screen py-20 px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl md:text-6xl font-light text-neutral-11 mb-2 leading-tight"
            >
              Get In Touch
            </h1>

            {/* Decorative underline */}
            <div className="flex justify-center mb-6">
              <svg
                viewBox="0 0 200 20"
                className="w-48 h-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 12 C 40 4, 80 18, 100 10 C 120 2, 160 16, 190 8"
                  stroke="#cc2200"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>

            <p className="text-neutral-9 text-[15px] leading-relaxed max-w-md mx-auto" 
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Whether you have a question about our suites or wish to make a
              special request, our concierge team is at your service.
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
                onSubmit={handleSubmit}
                className="flex flex-col gap-8"
              >

                {/* First + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  
                  <div>
                    <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      First name
                    </label>

                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          firstName: e.target.value,
                        })
                      }
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-9 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Last name
                    </label>

                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          lastName: e.target.value,
                        })
                      }
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Message
                  </label>

                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                    className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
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
                    Kathmandu, Nepal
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
                    className="text-[16px] text-neutral-11 hover:text-light-4 transition-colors"  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    +977 1 234 5678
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
                    himalaya@company.com
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="border border-neutral-200 flex-1 min-h-[280px]">
                <iframe
                  title="Hotel Darbar Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56516.31625952508!2d85.29111791757811!3d27.70895594440727!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2s!4v1716000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    minHeight: "280px",
                    display: "block",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactContent;