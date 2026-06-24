"use client";

import Image from "next/image";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const ContactContent = () => {
  const {data: banner} = useBanners();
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
      phone_number: formData.phone_number,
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
          className=" text-light-4 mt-0.5 shrink-0"
        />
      ),
      text:
        contact?.address1 ||
       "",
    },
    {
      icon: (
        <Phone
          size={18}
          className=" text-light-4 shrink-0"
        />
      ),
      text: contact?.phone_number1 ,
    },
    {
      icon: (
        <Mail
          size={18}
          className=" text-light-4 shrink-0"
        />
      ),
      text: contact?.email2 ,
    },
  ];

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
        
        {/* Background Image */}
        <Image
          src={getImageUrl(banner?.contact_page) || "/public/hotel-image.jpg"}
          alt="About Us - Hotel Darbar"
          fill
          unoptimized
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
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl md:text-6xl font-light text-neutral-11 mb-2 leading-tight"
            >
              Get In Touch
            </h1>

               {/* Decorative red SVG underline */}
            <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
                <Image src="/Line(2).png" alt="line" unoptimized width={324} height={24} />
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
                      name="fullName"
                      value={formData.fullName}
                      style={{ fontFamily: "'Cormorant Garamond', serif"}}
                      onChange={handleChange}
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-9 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                  </div>

                  <div>
                    <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                       style={{ fontFamily: "'Cormorant Garamond', serif"}}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] text-neutral-9 mb-3 tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      Phone
                    </label>

                    <input
                      type="text"
                      name="phone_number"
                       style={{ fontFamily: "'Cormorant Garamond', serif"}}
                      value={formData.phone_number}
                      onChange={handleChange}
                      className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors placeholder:text-neutral-300"
                    />
                       {phoneError && (
                      <p className="text-red-500 text-xs mt-1">
                        {phoneError}
                      </p>
                    )}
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
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    style={{ fontFamily: "'Cormorant Garamond', serif"}}
                    className="w-full border-b border-neutral-300 pb-3 text-sm text-neutral-800 bg-transparent outline-none focus:border-light-4 transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                onClick={handleSubmit}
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

               {
                contactInfo.map((item,index) => (
                 <div key={index} className="flex items-center gap-4">
                  <div className="w-10 h-10  border border-red-200 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>

                  <span className="text-[16px] text-neutral-11" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {item.text}
                  </span>
                </div>
                ))
               }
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