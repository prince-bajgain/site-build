"use client";

import Footer from "@/components/template-one/Layout/Footer";
import Navbar from "@/components/template-one/Layout/Navbar";
import React from "react";

export default function TemplateOneLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
}