"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useCreateContactMessage } from "@/hooks/public/contact";
import { useAppSelector } from "@/store/hooks";

type FormErrors = {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-1">{message}</p>;
}

export default function ContactSection() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    message: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const { contact_info } = useAppSelector((state) => state.websiteContent);

  const contactInfo = [
    { icon: MapPin, value: contact_info?.address1 },
    { icon: Phone, value: contact_info?.phone_number1 },
    { icon: Mail, value: contact_info?.email1 },
  ];

  const mapSrc = contact_info?.imap;
  const contactMutation = useCreateContactMessage();

  const clearFieldError = (field: keyof FormErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name as keyof FormErrors);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.fullName.trim())
      newErrors.fullName = "Full name is required.";

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?\d+$/.test(form.phone)) {
      newErrors.phone = "Only digits are allowed (optionally starting with +).";
    } else {
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 8)
        newErrors.phone = "Phone number must be at least 8 digits.";
      else if (digits.length > 15)
        newErrors.phone = "Phone number must not exceed 15 digits.";
    }

    if (!form.email.trim())
      newErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";

    if (!form.message.trim())
      newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!validate()) return;

    await contactMutation.mutateAsync({
      name: form.fullName,
      email: form.email,
      message: form.message,
      phone_number: form.phone,
    });

    setForm({ fullName: "", email: "", message: "", phone: "" });
    setErrors({});
  };

  const inputClass = (field: keyof FormErrors) =>
    `pb-2 text-sm text-gray-700 placeholder:text-gray-400 bg-transparent outline-none transition-colors duration-200 border-b ${
      errors[field]
        ? "border-red-400 focus:border-red-400"
        : "border-gray-300 focus:border-gray-900"
    }`;

  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-18" id="contactus">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 tracking-tight mb-4"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-md leading-relaxed">
            {contact_info?.short_info}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] border border-gray-200">
          <div className="p-8 sm:p-10 flex flex-col">
            <h3
              className="text-2xl sm:text-3xl font-light text-gray-900 mb-8"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Send a Message
            </h3>

            <div className="flex flex-col flex-1 gap-0">

              {/* Full name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-600 font-medium">
                    Full name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="John"
                    className={inputClass("fullName")}
                  />
                  <FieldError message={errors.fullName} />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-600 font-medium">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+977 9800000000"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass("phone")}
                  />
                  <FieldError message={errors.phone} />
                </div>
              </div>

              {/* Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-gray-600 font-medium">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass("email")}
                  />
                  <FieldError message={errors.email} />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5 flex-1">
                <label className="text-xs text-gray-600 font-medium">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  className={`${inputClass("message")} resize-none flex-1`}
                />
                <FieldError message={errors.message} />
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={contactMutation.isPending}
              className="w-full mt-4 bg-black text-white text-sm font-medium tracking-widest uppercase py-3 hover:bg-gray-900 transition-colors duration-200 cursor-pointer disabled:opacity-60"
            >
              {contactMutation.isPending ? "Sending..." : "Send Message"}
            </button>
          </div>

          {/* Right — Map + Contact info */}
          <div className="flex flex-col border-t lg:border-t-0 lg:border-l border-gray-200">
            {/* Map */}
            <div className="w-full h-56 sm:h-64 lg:h-72 overflow-hidden">
              <iframe
                src={
                  mapSrc?.match(/src="([^"]+)"/)?.[1] ||
                  mapSrc?.replace(/"/g, "").trim()
                }
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(20%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact details */}
            <div className="flex flex-col p-8 sm:p-10 gap-5">
              {contactInfo.map(({ icon: Icon, value }, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-9 h-9 bg-black flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}