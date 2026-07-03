"use client";


import Footer from "@/components/template-nine/Footer";
import Navbar from "@/components/template-nine/Navbar";
import React from "react";

export default function TemplateNineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="template-nine flex flex-col min-h-screen">
      <Navbar transparent />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}