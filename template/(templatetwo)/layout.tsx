"use client";

import React from "react";
import Navbar from "@/components/temp-two/Navbar";
import Footer from "@/components/temp-two/Footer";
import AboutSection from "@/template/(templatetwo)/temptwo-about/page";
import RoomsSuites from "./temptwo-rooms/page";
import Restaurant from "./temptwo-resturant/page";
import Facility from "./temptwo-facilities/page";
import Gallery from "./temptwo-gallery/page";
import Contact from "./temptwo-contact/page";
import BookingPage from "./temptwo-booking/page";

export default function TemplateTwoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      {/* <main className="flex-1 w-full">
        {children}
      </main> */}
      <AboutSection />
      <RoomsSuites />
      <Restaurant/>
      <Facility />
      <Gallery />
      <Contact />
      <BookingPage />

      <Footer />
    </div>
  );
}