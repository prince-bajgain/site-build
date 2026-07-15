"use client";

import Footer from "@/template/(templateeight)/components/Footer";
import Navbar from "@/template/(templateeight)/components/Navbar";
import React from "react";
import  ContactSection from "./components/ContactSection";

export default function TemplateEightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-eight flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <ContactSection />
      <Footer />
    </div>
  );
}