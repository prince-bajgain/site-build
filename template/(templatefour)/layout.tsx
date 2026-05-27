"use client";

import Footer from "@/components/template-four/Footer";
import Navbar from "@/components/template-four/Navbar";
import React from "react";

export default function TemplateFourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-four flex flex-col min-h-screen">
      <Navbar transparent />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}