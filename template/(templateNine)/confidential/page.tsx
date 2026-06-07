"use client"
import { useCommonPlanPolicyData } from '@/hooks/public/useCommonPlanPolicyData';
import Image from 'next/image'

export default function PrivacyPolicyPage() {
   const { planPolicyData } = useCommonPlanPolicyData()
   
  return (
    <div className="bg-neutral-2 min-h-screen ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-18 md:py-26">

        {/* Page Title */}
        <h1
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-4xl md:text-5xl font-light text-neutral-11  text-center "
        >
          Privacy Policy
        </h1>
             {/* Decorative red SVG underline */}
                    <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
                        <Image src="/line(2).png" alt="line" width={324} height={24} />
                    </div>

        <div className="space-y-10 text-[15px] leading-[1.85] text-neutal-9  ">

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              1. Introduction
            </h2>
            <p  style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className='text-[17px]'>
              Youth IT (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, disclose, and safeguard your information
              when you visit our website and use our services.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              2. Information We Collect
            </h2>
            <p className=" text-[17px]"  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              We may collect information about you in a variety of ways. The information we may
              collect includes:
            </p>
            <ul className="text-[17px]">
              {[
                "Personal Data: Name, email address, phone number, mailing address, and other contact information",
                "Payment Information: Credit card numbers, billing addresses, and other financial information necessary to process payments",
                "Usage Data: Information about how you access and use our website and services",
                "Technical Data: IP address, browser type, device information, and other technical identifiers",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-3 w-1.5 h-1.5 rounded-full bg-neutral-500 shrink-0" style={{ fontFamily: "'Cormorant Garamond', serif" }} />
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              3. How We Use Your Information
            </h2>
            <p className=" text-[17px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              We use the information we collect for various purposes, including:
            </p>
            <ul className="text-[17px]">
              {[
                "To provide, maintain, and improve our services",
                "To process your registrations and payments",
                "To send you updates, newsletters, and promotional materials",
                "To respond to your inquiries and provide customer support",
                "To detect, prevent, and address technical issues",
                "To comply with legal obligations",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-3 w-1.5 h-1.5 rounded-full bg-neutral-500 shrink-0"  style={{ fontFamily: "'Cormorant Garamond', serif" }} />
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              4. Information Sharing and Disclosure
            </h2>
            <p className=" text-[17px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              We do not sell, trade, or rent your personal information to third parties. We may share
              your information only in the following circumstances:
            </p>
            <ul className="text-[17px]">
              {[
                "With service providers who assist us in operating our website and conducting our business",
                "When required by law or to respond to legal process",
                "To protect the rights, property, or safety of Youth IT, our users, or the public",
                "In connection with a merger, acquisition, or sale of all or a portion of our assets",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-3 w-1.5 h-1.5 rounded-full bg-neutral-500 shrink-0" style={{ fontFamily: "'Cormorant Garamond', serif" }} />
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              5. Data Security
            </h2>
            <p className='text-[17px]' style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              We implement appropriate technical and organizational security measures to protect your
              personal information against unauthorized access, alteration, disclosure, or
              destruction. However, no method of transmission over the Internet or electronic storage
              is 100% secure.
            </p>
          </section>


          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              6. Cookies and Tracking Technologies
            </h2>
            <p className='text-[17px]' style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              We use cookies and similar tracking technologies to track activity on our website and
              hold certain information. You can instruct your browser to refuse all cookies or to
              indicate when a cookie is being sent.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              7. Your Rights
            </h2>
            <p className=" text-[17px]"  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Depending on your location, you may have certain rights regarding your personal
              information, including:
            </p>
            <ul className="text-[17px]">
              {[
                "The right to access your personal information",
                "The right to correct inaccurate information",
                "The right to request deletion of your information",
                "The right to object to processing of your information",
                "The right to data portability",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-3 w-1.5 h-1.5 rounded-full bg-neutral-500 shrink-0" style={{ fontFamily: "'Cormorant Garamond', serif" }}  />
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              8. Children&apos;s Privacy
            </h2>
            <p className='text-[17px]' style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Our services are not directed to individuals under the age of 13. We do not knowingly
              collect personal information from children under 13. If you become aware that a child
              has provided us with personal information, please contact us.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              9. Changes to This Privacy Policy
            </h2>
            <p className='text-[17px]' style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              We may update our Privacy Policy from time to time. We will notify you of any changes
              by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              10. Contact Us
            </h2>
            <p className='text-[17px] mb-2' style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <div className="space-y-1 text-neutral-700">
              <p className='text-[17px]' style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <span className="font-medium text-[#1A1A1A]">Email:</span>{" "}
                <a
                  href="mailto:hamroyouthit@gmail.com"
                  className="hover:text-light-4 text-neutal-10 text-[17px] transition-colors"
                >
                  hamroyouthit@gmail.com
                </a>
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <span className="font-medium text-[17px] text-[#1A1A1A]">Phone:</span>{" "}
                <a
                  href="tel:+9779746888890"
                  className="hover:text-light-4 text-[17px] transition-colors"
                >
                  +977 9746888890
                </a>
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <span className="font-medium text-[17px] text-[#1A1A1A]">Address:</span> Pargati Chowk,
                Itahari, Nepal
              </p>
            </div>
          </section>

          {/* Last updated */}
          <p className="text-[17px] text-neutral-9 pt-4 border-t border-neutral-200" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Last updated: January 2025
          </p>

        </div>
      </div>
    </div>
  );
}