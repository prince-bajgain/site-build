"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/store/hooks";

const inter = Inter({ subsets: ["latin"] })


const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
    phone: "",
  });
    const [phoneError, setPhoneError] = useState<string>("");

  // Get contact info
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

  const contactInfo = [
    {
      icon: (
        <MapPin
          size={18}
          className="text-foreground mt-0.5 shrink-0"
        />
      ),
      text:
        contact_info?.address1
    },
    {
      icon: (
        <Phone
          size={18}
          className="text-foreground shrink-0"
        />
      ),
      text: contact_info?.phone_number1,
    },
    {
      icon: (
        <Mail
          size={18}
          className="text-foreground shrink-0"
        />
      ),
      text: contact_info?.email1,
    },
  ];

  return (
    <div className="bg-background min-h-screen">


      {/* ─── Contact Section ─── */}
      <section className="bg-foreground py-16 ">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Left Side */}
            <div className="flex flex-col gap-6 md:w-1/2">

              <div>
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
                >
                  Get in Touch
                </h2>

                <p className={` ${inter.className} text-background/80 text-sm leading-relaxed mb-10 max-w-sm`}>
                  {contact_info?.short_info}
                </p>
              </div>

              {/* Contact Info */}
              <ul className="flex flex-col gap-4">
                {contactInfo.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <span className="bg-background p-2 rounded-sm">
                      {item.icon}
                    </span>

                    <span className={` ${inter.className} text-background text-sm leading-relaxed mt-1`}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Map */}
              <div className="w-full h-52 overflow-hidden rounded-sm">
                {contact_info?.imap && (
                  <div className="w-full h-full">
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

                {/* phone number */}
                <div className="flex flex-col gap-1">
                  <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-foreground mb-3`}>
                    Phone Number
                  </label>

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-transparent border-0 border-b border-foreground focus:border-foreground text-foreground text-sm py-2 outline-none transition-all duration-300 w-70"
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

export default ContactSection;