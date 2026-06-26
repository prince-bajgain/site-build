"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { Inter } from "next/font/google";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const inter = Inter({ subsets: ["latin"] })


const Contact = () => {
  const { data: banner } = useBanners();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
    phone_number: "",
  });
  const [phoneError, setPhoneError] = useState<string>("");

  // Get contact info
  const { data: contactInfoData } = useGetContactInfo();
  const contact = contactInfoData?.data;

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
      phone_number: formData.phone_number
    });

    setFormData({
      fullName: "",
      email: "",
      message: "",
      phone_number: ""
    });
  };

  const contactInfo = [
    {
      icon: (
        <MapPin
          size={18}
          className="text-background mt-0.5 shrink-0"
        />
      ),
      text:
        contact?.address1 ||
        "450 Lexicon Avenue, Financial District, New York, NY 10004",
    },
    {
      icon: (
        <Phone
          size={18}
          className="text-background shrink-0"
        />
      ),
      text: contact?.phone_number1 || "+1 (212) 888-ARCH",
    },
    {
      icon: (
        <Mail
          size={18}
          className="text-background shrink-0"
        />
      ),
      text: contact?.email1 || "arveshchaudhary@gmail.com",
    },
  ];

  return (
    <div className="bg-himalyan-2 ">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.contact_page) || "/placeholder.jpg"}
          alt="Contact"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-5 lg:px-10">
          <h1
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-background/80 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Contact
          </h1>
        </div>
      </section>

      {/* ─── Contact Section ─── */}
      <section className="bg-background py-16 ">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Left Side */}
            <div className="flex flex-col gap-6 md:w-1/2">

              <div>
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-4xl md:text-5xl font-light text-foreground mb-4 leading-tight"
                >
                  Get in Touch
                </h2>

                <p className={` ${inter.className} text-foreground/60 text-sm leading-relaxed mb-10 max-w-sm`}>
                  Whether you have a question about our suites or wish to
                  make a special request, our concierge team is at your
                  service.
                </p>
              </div>

              {/* Contact Info */}
              <ul className="flex flex-col gap-4">
                {contactInfo.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <span className="bg-foreground p-2 rounded-sm">
                      {item.icon}
                    </span>

                    <span className={` ${inter.className} text-foreground text-sm leading-relaxed mt-1`}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Map */}
              <div className="w-full h-52 overflow-hidden rounded-sm">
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

            {/* Right Side */}
            <div className="md:w-1/2 bg-background p-6 flex flex-col gap-6">

              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl md:text-4xl font-light text-foreground mb-10"
              >
                Send a Message
              </h3>

              <div className="flex flex-col gap-5">

                {/* Inputs */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 flex flex-col gap-1">
                    <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-foreground mb-3`}>
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="bg-transparent border-0 border-b border-foreground focus:border-foreground text-foreground text-sm py-2 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="flex-1 flex flex-col gap-1">
                    <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-foreground mb-3`}>
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-transparent border-0 border-b border-foreground focus:border-foreground text-foreground text-sm py-2 outline-none transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="flex flex-col gap-1">
                  <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-foreground mb-3`}>
                    Phone Number
                  </label>

                    <input
                      type="text"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      className="bg-transparent w-70 border-0 border-b border-foreground focus:border-foreground text-foreground text-sm py-2 outline-none transition-all duration-300"
                    />
                    {phoneError && (
                      <p className="text-red-500 text-xs mt-1">
                        {phoneError}
                      </p>
                    )}
                  </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-foreground mb-3`}>
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="bg-transparent border-0 border-b border-foreground focus:border-foreground text-foreground text-sm py-2 outline-none transition-all duration-300"
                  />
                </div>

                {/* Button */}
                <Button
                  onClick={handleSubmit}
                  disabled={contactMutation.isPending}
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="w-full rounded-none bg-foreground hover:bg-foreground text-background text-[11px] font-medium tracking-[0.22em] uppercase py-6 cursor-pointer"
                >
                  {contactMutation.isPending
                    ? "Sending..."
                    : "Send Message"}
                </Button>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;