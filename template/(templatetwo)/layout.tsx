"use client";

import React from "react";
import Navbar from "@/components/(public)/Layout/Navbar";
import Footer from "@/components/(public)/Layout/Footer";

export default function TemplateTwoLayout({ children }: { children: React.ReactNode }) {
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