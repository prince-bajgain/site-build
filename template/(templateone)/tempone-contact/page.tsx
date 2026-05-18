"use client";

import ContactPage from "@/components/(public)/Contact/contact";

export default function TemponeContactPage() {
  return (
    <div className="min-h-screen">
      <ContactPage
        theme={{
          pageBackground: '#0D1F3C',
          contactFormBackground: '#112E49',
          accentColor: '#C9960C',
          textColor: '#E9EEF2',
          mutedTextColor: '#E9EEF2',
          headingColor: '#ffffff',
          inputBackground: 'transparent',
          inputBorderColor: 'rgba(233, 238, 242, 0.3)',
          buttonBackground: '#C9960C',
          buttonHoverBackground: '#AB800A',
          buttonTextColor: '#ffffff',
          heroTextColor: '#ffffff',
        }}
      />
    </div>
  )
}