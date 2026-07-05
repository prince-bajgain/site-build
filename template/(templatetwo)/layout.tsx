"use client";

import React from "react";
import Navbar from "@/components/temp-two/Navbar";
import Footer from "@/components/temp-two/Footer";
import ContactSection from "./temptwo-home/component/ContactSection";


export default function TemplateTwoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-two flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <ContactSection />
      <Footer />
    </div>
  );
}