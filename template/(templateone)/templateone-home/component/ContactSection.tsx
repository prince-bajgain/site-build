"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactSection() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(form);

    setForm({
      fullName: "",
      email: "",
      message: "",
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
              Whether you have a question about our suites or wish to make a
              special request, our concierge team is at your service.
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
                    450 Lexicon Avenue, Financial District
                  </p>

                  <p className="text-foreground/20 text-sm">
                    New York, NY 10004
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-background" />
                </div>

                <a
                  href="tel:+12128884724"
                  className="text-background text-sm hover:text-priamry transition-colors"
                >
                  +1 (212) 888-ARCH
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-background" />
                </div>

                <a
                  href="mailto:concierge@arch-ledger.com"
                  className="text-background text-sm hover:text-primary transition-colors"
                >
                  concierge@arch-ledger.com
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="w-full overflow-hidden rounded-lg flex-1 min-h-[220px]">
              <iframe
                title="The Royal Hotel Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2!2d-74.0060!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a165bedccab%3A0x2cb2ddf003b5ae01!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1716000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "220px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ───────── Right Column ───────── */}
          <div className="flex flex-col bg-primary-12 p-7">
            <h3
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl md:text-4xl font-light text-background mb-10"
            >
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              
              {/* Full Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                {/* Full Name */}
                <div>
                  <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                    Full Name
                  </label>

                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="bg-transparent border-0 border-b border-foreground/30 rounded-none px-0 pb-3 h-auto text-sm text-background placeholder:text-foreground/30 focus-visible:ring-0 focus-visible:border-primary"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                    Email Address
                  </label>

                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="bg-transparent border-0 border-b border-foreground/30 rounded-none px-0 pb-3 h-auto text-sm text-background placeholder:text-foreground/30 focus-visible:ring-0 focus-visible:border-primary"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[12px] font-bold tracking-[0.18em] uppercase text-background mb-3">
                  Your Message
                </label>

                <Textarea
                  rows={6}
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="bg-transparent border-0 border-b border-foreground/20 rounded-none px-0 pb-3 min-h-[140px] text-sm text-background placeholder:text-foreground/20 resize-none focus-visible:ring-0 focus-visible:border-primary"
                />
              </div>

              {/* Submit Button */}
              <Button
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