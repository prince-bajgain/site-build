"use client";

import React from "react";
import Footer from "@/components/template-five/Footer";
import Navbar from "@/components/template-five/Navbar";
import ContactSection from "./home/components/Get-in-touch-section";

export default function TemplateOneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <ContactSection />
      <Footer />
    </div>
  );
}
