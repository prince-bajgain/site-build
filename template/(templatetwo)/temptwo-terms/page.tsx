"use client"
import PageBanner from "@/components/(public)/PageBanner";
import { useTerms } from "@/hooks/client/terms-conditions/useTerms";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] })

export default function TermsAndConditionsPage() {
  const { data: termsData } = useTerms();
  const { data: bannerData } = useBanners();

  return (
    <div className="bg-background min-h-screen">
      <style>{`
        .terms-content h1, .terms-content h2, .terms-content h3 {
          color: #0d0d0d;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          font-family: ${inter.style.fontFamily}, sans-serif;
        }
        .terms-content h1 { font-size: 1.5rem; }
        .terms-content h2 { font-size: 1.25rem; }
        .terms-content h3 { font-size: 1.1rem; }
        .terms-content p {
          margin-bottom: 1.5rem;
          color: #4b5563;
          font-family: ${inter.style.fontFamily}, sans-serif;
          line-height: 1.75;
        }
        .terms-content ul, .terms-content ol {
          margin-left: 1.5rem;
          margin-bottom: 1.5rem;
          list-style-type: disc;
          color: #4b5563;
          font-family: ${inter.style.fontFamily}, sans-serif;
        }
        .terms-content li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
        }
      `}</style>

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(bannerData?.terms_and_conditions_page) || ""}
          alt={"Terms and conditions"}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/20" />

        <div className="container absolute inset-0 flex items-center pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-white text-4xl md:text-7xl font-semibold tracking-wide"
          >
            {bannerData?.terms_and_conditions_page || " Terms and Condition"}
          </h1>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* <PageBanner name="termsBanner" image={getImageUrl(bannerData?.terms_and_conditions_page) || "/placeholder.jpg"} title="Terms & Conditions"/> */}

        <div
          className={`terms-content py-20 px-4 md:px-10 text-[15px] leading-[1.85] text-neutal-9 ${inter.className}`}
          dangerouslySetInnerHTML={{ __html: termsData?.content || "" }}
        >
        </div>
      </div>
    </div>
  );
}