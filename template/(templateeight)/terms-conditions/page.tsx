"use client";

import { useTerms } from "@/hooks/client/terms-conditions/useTerms";

const fieldFont = { fontFamily: "var(--font-inter), sans-serif" };

export default function TemplateEightTermsPage() {
  const { data: termsData } = useTerms();

  return (
    <main className="container bg-white min-h-screen py-16">
      {/* Dynamic Style Injection for parsed rich text contents */}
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
        {/* Page Title */}
        <h1
          style={fieldFont}
          className="text-3xl md:text-4xl font-extrabold text-[#0d0d0d] tracking-tight mb-12 text-center"
        >
          Terms & Conditions
        </h1>

        {/* Content Body */}
        <div
          className="terms-content text-sm md:text-base"
          dangerouslySetInnerHTML={{ __html: termsData?.content || "" }}
        />
      </div>
    </main>
  );
}
