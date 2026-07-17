"use client";

import { useTerms } from "@/hooks/client/terms-conditions/useTerms";

const fieldFont = { fontFamily: "var(--font-inter), sans-serif" };

export default function TemplateEightTermsPage() {
  const { data: termsData } = useTerms();

  return (
    <main className="container bg-white min-h-screen pt-28 pb-16">
      <style>{`
        .terms-content h1, .terms-content h2, .terms-content h3 {
          color: #0d0d0d;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
          font-family: var(--font-inter), sans-serif;
        }
        .terms-content h1 { font-size: 1.5rem; }
        .terms-content h2 { font-size: 1.25rem; }
        .terms-content h3 { font-size: 1.1rem; }
        .terms-content p {
          margin-bottom: 1.5rem;
          color: #4b5563;
          font-family: var(--font-inter), sans-serif;
          line-height: 1.75;
        }
        .terms-content ul, .terms-content ol {
          margin-left: 1.5rem;
          margin-bottom: 1.5rem;
          list-style-type: disc;
          color: #4b5563;
          font-family: var(--font-inter), sans-serif;
        }
        .terms-content li {
          margin-bottom: 0.5rem;
          line-height: 1.6;
        }
      `}</style>

      <div className="mx-auto">
        <h1
          style={fieldFont}
          className="text-[32px] md:text-[44px] font-semibold text-accent tracking-tight mb-12 text-center"
        >
          Terms & Conditions
        </h1>

        <div
          className="terms-content text-accent/70 text-sm md:text-base"
          dangerouslySetInnerHTML={{ __html: termsData?.content || "" }}
        />
      </div>
    </main>
  );
}
