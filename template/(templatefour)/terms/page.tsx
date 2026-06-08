export default function TermsAndConditionsPage() {
  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl  mx-auto px-6 lg:px-8 py-20">
        <h1
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-4xl md:text-5xl font-light text-foreground text-center mb-16"
        >
          Terms &amp; Conditions
        </h1>

        <div className="space-y-10 text-[15px] leading-[1.85] text-foreground/70">

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              1. Acceptance of Terms
            </h2>
            <p className=" text-[16px] text-foreground/70" >
              By accessing and using the Youth IT website, you accept and agree to be bound by the
              terms and provision of this agreement. If you do not agree to abide by the above,
              please do not use this service.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              2. Use License
            </h2>
            <p className=" text-[16px] text-foreground/70">
              Permission is granted to temporarily download one copy of the materials on Youth IT&apos;s
              website for personal, non-commercial transitory viewing only. This is the grant of a
              license, not a transfer of title, and under this license you may not:
            </p>
            <ul className=" text-[16px] text-foreground/70 space-y-2">
              {[
                "Modify or copy the materials",
                "Use the materials for any commercial purpose or for any public display",
                "Attempt to decompile or reverse engineer any software contained on Youth IT's website",
                "Remove any copyright or other proprietary notations from the materials",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.75 w-1.5 h-1.5 rounded-full bg-foreground/30 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              3. Services
            </h2>
            <p className=" text-[16px] text-foreground/70">
              Youth IT provides IT training courses, software development services, web development,
              and related IT services. All services are subject to availability and our standard terms
              and conditions. Course fees, schedules, and content are subject to change without notice.
            </p>
          </section>

          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              4. User Accounts
            </h2>
            <p className=" text-[16px] text-foreground/70">
              If you create an account on our website, you are responsible for maintaining the security
              of your account and password. Youth IT cannot and will not be liable for any loss or
              damage from your failure to comply with this security obligation.
            </p>
          </section>

        
          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              5. Payment Terms
            </h2>
            <p className=" text-[16px] text-foreground/70">
              All course fees and service charges are due at the time of enrollment or service
              agreement. We accept major credit cards and bank transfers. Refunds are processed
              according to our refund policy outlined at the time of purchase.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              6.Intellectual Property
            </h2>
            <p className=" text-[16px] text-foreground/70">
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
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              7. Limitations of Liability
            </h2>
            <p className=" text-[16px] text-foreground/70" >
              In no event shall Youth IT or its suppliers be liable for any damages (including,
              without limitation, damages for loss of data or profit, or due to business interruption)
              arising out of the use or inability to use the materials on Youth IT&apos;s website.
            </p>
          </section>

         
       <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              8. Changes to Terms
            </h2>
            <p className=" text-[16px] text-foreground/70">
              Youth IT reserves the right to revise these terms of service at any time without notice.
              By using this website you are agreeing to be bound by the then current version of these
              Terms and Conditions of Use.
            </p>
          </section>

          
         <section>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-xl md:text-2xl font-light text-foreground/70"
            >
              9. Contact Us
            </h2>
            <p className=" text-[16px] text-foreground/70">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <div className="space-y-1 text-foreground/70">
              <p>
                <span className="font-medium text-foreground">Email:</span>{" "}
                <a
                  href="mailto:hamroyouthit@gmail.com"
                  className="hover:text-primary "
                >
                  hamroyouthit@gmail.com
                </a>
              </p>
              <p>
                <span className="font-medium text-foreground">Phone:</span>{" "}
                <a
                  href="tel:+9779746888890"
                  className="hover:text-primary"
                >
                  +977 9746888890
                </a>
              </p>
              <p>
                <span className="font-medium text-foreground">Address:</span> Pargati Chowk,
                Itahari, Nepal
              </p>
            </div>
          </section>

          

          {/* Last updated */}
          <p className="text-[16px] text-foreground/70 pt-4 border-t border-background">
            Last updated: January 2025
          </p>

        </div>
      </div>
    </div>
  );
}