"use client";

import React from "react";
import Footer from "@/components/template-one/Footer";
import Navbar from "@/components/template-one/Navbar";
// import ContactSection from "./templateone-home/component/ContactSection";

export default function TemplateOneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-one flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      {/* <ContactSection /> */}
      <Footer />
    </div>
  );
}
