"use client";

import Footer from "@/components/template-eight/Footer";
import Navbar from "@/components/template-eight/Navbar";
import React from "react";

export default function TemplateEightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-eight flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}