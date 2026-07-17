"use client";

import { usePrivacy } from "@/hooks/client/terms-conditions/usePrivacy";

const fieldFont = { fontFamily: "var(--font-inter), sans-serif" };

export default function TemplateEightPrivacyPage() {
  const { data: privacyData } = usePrivacy();

  return (
    <main className="container bg-white min-h-screen pt-28 pb-16">
      <style>{`
        .privacy-content h1, .privacy-content h2, .privacy-content h3 {
          color: #0d0d0d;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          font-family: var(--font-inter), sans-serif;
        }
        .privacy-content h1 { font-size: 1.5rem; }
        .privacy-content h2 { font-size: 1.25rem; }
        .privacy-content h3 { font-size: 1.1rem; }
        .privacy-content p {
          margin-bottom: 1.5rem;
          color: #4b5563;
          font-family: var(--font-inter), sans-serif;
          line-height: 1.75;
        }
        .privacy-content ul, .privacy-content ol {
          margin-left: 1.5rem;
          margin-bottom: 1.5rem;
          list-style-type: disc;
          color: #4b5563;
          font-family: var(--font-inter), sans-serif;
        }
        .privacy-content li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
        }
      `}</style>

      <div className="mx-auto">
        <h1
          style={fieldFont}
          className="text-[32px] md:text-[44px] font-semibold text-accent tracking-tight mb-12 text-center"
        >
          Privacy Policy
        </h1>

        <div
          className="privacy-content text-accent/70 text-sm md:text-base"
          dangerouslySetInnerHTML={{ __html: privacyData?.content || "" }}
        />
      </div>
    </main>
  );
}
