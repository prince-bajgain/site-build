"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCreateContactMessage } from "@/hooks/public/contact";
import { Inter } from "next/font/google";
import { useAppSelector } from "@/store/hooks";

const inter = Inter({ subsets: ["latin"] });

type FormErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-400 text-xs mt-1">{message}</p>;
}

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const { contact_info } = useAppSelector((state) => state.websiteContent);
  const contactMutation = useCreateContactMessage();

  const clearFieldError = (field: keyof FormErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name as keyof FormErrors);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim())
      newErrors.fullName = "Full name is required.";

    if (!formData.email.trim())
      newErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email address.";

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?\d+$/.test(formData.phone)) {
      newErrors.phone = "Only digits are allowed (optionally starting with +).";
    } else {
      const digits = formData.phone.replace(/\D/g, "");
      if (digits.length < 8)
        newErrors.phone = "Phone number must be at least 8 digits.";
      else if (digits.length > 15)
        newErrors.phone = "Phone number must not exceed 15 digits.";
    }

    if (!formData.message.trim())
      newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!validate()) return;

    await contactMutation.mutateAsync({
      name: formData.fullName,
      email: formData.email,
      message: formData.message,
      phone_number: formData.phone,
    });

    setFormData({ fullName: "", email: "", message: "", phone: "" });
    setErrors({});
  };

  const contactInfo = [
    {
      icon: <MapPin size={18} className="text-accent mt-0.5 shrink-0" />,
      text: contact_info?.address1,
    },
    {
      icon: <Phone size={18} className="text-accent shrink-0" />,
      text: contact_info?.phone_number1,
    },
    {
      icon: <Mail size={18} className="text-accent shrink-0" />,
      text: contact_info?.email1,
    },
  ];

  const inputClass = (field: keyof FormErrors) =>
    `bg-transparent border-0 border-b text-primary text-sm py-2 outline-none transition-all duration-300 ${
      errors[field] ? "border-red-400" : "border-primary focus:border-primary"
    }`;

  return (
    <div className="bg-background">
      <section className="bg-background">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14 md:py-16">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Left Side */}
            <div className="flex flex-col gap-6 md:w-1/2">
              <div>
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-4xl md:text-5xl font-light text-accent mb-4 leading-tight"
                >
                  Get in Touch
                </h2>
                <p className={`${inter.className} text-accent/80 text-sm leading-relaxed mb-10 max-w-sm`}>
                  {contact_info?.short_info}
                </p>
              </div>

              {/* Contact Info */}
              <ul className="flex flex-col gap-4">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="bg-accent/20 p-2 rounded-sm">{item.icon}</span>
                    <span className={`${inter.className} text-accent text-sm leading-relaxed mt-1`}>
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
            <div className="md:w-1/2 bg-accent p-6 flex flex-col gap-6">
              <h3
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl md:text-4xl font-light text-primary mb-10"
              >
                Send a Message
              </h3>

              <div className="flex flex-col gap-5">

                {/* Full Name + Email */}
                <div className="flex flex-col md:flex-row gap-4">

                  <div className="flex-1 flex flex-col gap-1">
                    <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-primary mb-3`}>
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={inputClass("fullName")}
                    />
                    <FieldError message={errors.fullName} />
                  </div>

                  <div className="flex-1 flex flex-col gap-1">
                    <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-primary mb-3`}>
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass("email")}
                    />
                    <FieldError message={errors.email} />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1">
                  <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-primary mb-3`}>
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+977 9800000000"
                    className={`${inputClass("phone")} w-70`}
                  />
                  <FieldError message={errors.phone} />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1">
                  <label className={`${inter.className} block text-[12px] font-medium tracking-[0.18em] uppercase text-primary mb-3`}>
                    Your Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={inputClass("message")}
                  />
                  <FieldError message={errors.message} />
                </div>

                {/* Button */}
                <Button
                  onClick={handleSubmit}
                  disabled={contactMutation.isPending}
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="w-full rounded-none bg-primary hover:bg-primary/90 text-accent text-[11px] font-medium tracking-[0.22em] uppercase py-6 cursor-pointer"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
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