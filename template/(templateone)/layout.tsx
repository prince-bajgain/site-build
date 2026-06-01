"use client";

import React from "react";
import Footer from "@/components/template-one/Footer";
import Navbar from "@/components/template-one/Navbar";

export default function TemplateOneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 w-full">{children}</main>

      <Footer />
    </div>
  );
}
