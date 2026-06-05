"use client"

import { useCommonTermsAndConditionsData } from "@/hooks/public/useCommonTerms&ConditionsData";
import Image from "next/image";

export default function TermsAndConditionsPage() {
   const { termsAndConditionsData } = useCommonTermsAndConditionsData()
   
  return (
    <div className="bg-neutral-2 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-26">
        <h1
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-4xl md:text-5xl font-light text-neutral-11 text-center mb-6"
        >
          Terms &amp; Conditions
        </h1>

        {/* Decorative red SVG underline */}
        <div className="flex justify-center">
          <Image
            src="/line(2).png"
            alt="line"
            width={324}
            height={24}
            className="block"
          />
        </div>

        <div className="space-y-10 text-[15px] leading-[1.85] text-neutral-9">

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 mb-1"
            >
              1. Acceptance of Terms
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }} >
              By accessing and using the Youth IT website, you accept and agree to be bound by the
              terms and provision of this agreement. If you do not agree to abide by the above,
              please do not use this service.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9"
            >
              2. Use License
            </h2>
            <p className="mb-4 text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Permission is granted to temporarily download one copy of the materials on Youth IT&apos;s
              website for personal, non-commercial transitory viewing only. This is the grant of a
              license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="text-[18px]">
              {[
                "Modify or copy the materials",
                "Use the materials for any commercial purpose or for any public display",
                "Attempt to decompile or reverse engineer any software contained on Youth IT's website",
                "Remove any copyright or other proprietary notations from the materials",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-3 w-1.5 h-1.5 rounded-full bg-neutral-9 shrink-0" style={{ fontFamily: "'Cormorant Garamond', serif" }} />
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 "
            >
              3. Services
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Youth IT provides IT training courses, software development services, web development,
              and related IT services. All services are subject to availability and our standard terms
              and conditions. Course fees, schedules, and content are subject to change without notice.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 "
            >
              4. User Accounts
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              If you create an account on our website, you are responsible for maintaining the security
              of your account and password. Youth IT cannot and will not be liable for any loss or
              damage from your failure to comply with this security obligation.
            </p>
          </section>


          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 "
            >
              5. Payment Terms
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              All course fees and service charges are due at the time of enrollment or service
              agreement. We accept major credit cards and bank transfers. Refunds are processed
              according to our refund policy outlined at the time of purchase.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 "
            >
              6.Intellectual Property
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              The materials on Youth IT&apos;s website are provided on an &apos;as is&apos; basis. Youth IT makes
              no warranties, expressed or implied, and hereby disclaims and negates all other
              warranties including, without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or non-infringement of intellectual
              property or other violation of rights.
            </p>
          </section>


          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 "
            >
              7. Limitations of Liability
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              In no event shall Youth IT or its suppliers be liable for any damages (including,
              without limitation, damages for loss of data or profit, or due to business interruption)
              arising out of the use or inability to use the materials on Youth IT&apos;s website.
            </p>
          </section>


          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutral-9 "
            >
              8. Changes to Terms
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Youth IT reserves the right to revise these terms of service at any time without notice.
              By using this website you are agreeing to be bound by the then current version of these
              Terms and Conditions of Use.
            </p>
          </section>


          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-neutal-9 "
            >
              9. Contact Us
            </h2>
            <p className=" text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <div className="space-y-1 text-neutral-700">
              <p>
                <span className="font-medium text-[18px] text-[#1A1A1A] " style={{ fontFamily: "'Cormorant Garamond', serif" }}>Email:</span>{" "}
                <a
                  href="mailto:hamroyouthit@gmail.com"
                  className="hover:text-light-4 text-[17px] transition-colors"
                >
                  hamroyouthit@gmail.com
                </a>
              </p>
              <p>
                <span className="font-medium text-[18px] text-[#1A1A1A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Phone:</span>{" "}
                <a
                  href="tel:+9779746888890"
                  className="hover:text-light-4 text-[16px] transition-colors"
                >
                  +977 9746888890
                </a>
              </p>
              <p className="text-[18px]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                <span className="font-medium text-[17px] text-[#1A1A1A]">Address:</span> Pargati Chowk,
                Itahari, Nepal
              </p>
            </div>
          </section>



          {/* Last updated */}
          <p className="text-[16px] text-neutral-9 pt-4 border-t border-neutral-200" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Last updated: January 2025
          </p>

        </div>
      </div>
    </div>
  );
}