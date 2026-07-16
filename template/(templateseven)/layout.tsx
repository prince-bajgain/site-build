"use client";

import React from "react";
import ContactSection from "./components/ContactSection";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function TemplateSevenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-seven flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <ContactSection />
      <Footer />
    </div>
  );
}