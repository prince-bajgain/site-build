"use client";

import Footer from "@/components/template-four/layout/Footer";
import Navbar from "@/components/template-four/layout/Navbar";
import React from "react";

/**
 * Base layout for Template Four.
 * Note: Each page is responsible for rendering its own Navbar
 * because different pages need different navbar styles:
 * - About page: transparent navbar overlaid on the hero image (Figma design)
 * - Other pages: standard sticky white navbar
 */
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