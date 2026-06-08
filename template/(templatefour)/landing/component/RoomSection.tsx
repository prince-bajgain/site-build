"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const rooms = [
  {
    id: 1,
    name: "Standard Room",
    price: "$1,700/NIGHT",
    image: "/goa_baech.jpg",
    amenities: ["Wifi", "Hair dryer", "Wardrobe", "Air Conditioning", "Hot Shower"],
  },
  {
    id: 2,
    name: "Deluxe Room",
    price: "$2,400/NIGHT",
    image: "/goa_baech.jpg",
    amenities: ["Wifi", "Hair dryer", "Wardrobe", "Air Conditioning", "Mini Bar"],
  },
  {
    id: 3,
    name: "Junior Suite",
    price: "$3,200/NIGHT",
    image: "/goa_baech.jpg",
    amenities: ["Wifi", "Hair dryer", "Wardrobe", "Jacuzzi", "Sea View"],
  },
  {
    id: 4,
    name: "Executive Suite",
    price: "$4,500/NIGHT",
    image: "/goa_baech.jpg",
    amenities: ["Wifi", "Butler Service", "Wardrobe", "Private Pool", "Lounge"],
  },
  {
    id: 5,
    name: "Presidential Suite",
    price: "$7,000/NIGHT",
    image: "/goa_baech.jpg",
    amenities: ["Wifi", "Butler Service", "Private Terrace", "Jacuzzi", "Dining Room"],
  },
];

export const RoomsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(rooms.length - 1, i + 1));

  // Featured card is activeIndex, side cards are adjacent
  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    if (diff === 0) return "featured";
    if (Math.abs(diff) === 1) return "side";
    return "hidden";
  };

  return (
    <section className="bg-background py-20 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-14 px-6">
        <p className="text-[15px] font-medium  uppercase text-primary mb-4 font-georgia">
          Accommodations
        </p>
        <h2
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-4xl sm:text-3xl lg:text-5xl text-foreground mb-3 font-bold leading-tight"
        >
          Rooms & Suites
        </h2>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center justify-center" style={{ minHeight: 480 }}>
        <div className="flex items-center justify-center w-full" style={{ perspective: "1200px" }}>
          {rooms.map((room, index) => {
            const style = getCardStyle(index);
            if (style === "hidden") return null;

            const isFeatured = style === "featured";
            const diff = index - activeIndex;

            return (
              <div
                key={room.id}
                onClick={() => !isFeatured && setActiveIndex(index)}
                className={`
                  absolute transition-all duration-500 ease-in-out
                  ${isFeatured
                    ? "z-20 cursor-default"
                    : "z-10 cursor-pointer opacity-80 hover:opacity-90"
                  }
                `}
                style={{
                  width: isFeatured ? "min(960px, 80vw)" : "min(220px, 18vw)",
                  transform: isFeatured
                    ? "translateX(0) scale(1)"
                    : `translateX(${diff < 0 ? "calc(-50vw + 30px)" : "calc(50vw - 30px)"}) scale(0.88)`,
                  left: "50%",
                  marginLeft: isFeatured
                    ? "calc(min(-860px, -80vw) / 2)"
                    : diff < 0
                    ? "calc(min(-220px, -18vw) / 2)"
                    : "calc(min(-220px, -18vw) / 2)",
                }}
              >
                {/* Card */}
                <div className="bg-background rounded-2xl overflow-hidden shadow-xl">
                  {/* Image */}
                  <div
                    className="relative w-full overflow-hidden"
                    style={{ height: isFeatured ? 360 : 260 }}
                  >
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover object-center"
                    />
                    {/* Side card price overlay */}
                    {!isFeatured && (
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/95">
                        <p className="text-[10px] font-medium uppercase tracking-widest text-foreground/30 mb-0.5">
                          From
                        </p>
                        <p className="text-sm font-semibold text-primary">{room.price}</p>
                      </div>
                    )}
                  </div>

                  {/* Featured card info */}
                  {isFeatured && (
                    <div className="flex items-start justify-between px-8 py-6">
                      <div>
                        <h3
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          className="text-2xl font-light text-foreground mb-3"
                        >
                          {room.name}
                        </h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                          {room.amenities.map((a) => (
                            <span
                              key={a}
                              className="text-[13px] text-foreground font-medium flex items-center gap-1"
                            >
                              <span className="text-primary">•</span> {a}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[14px] font-medium uppercase tracking-widest text-foreground mb-1">
                          From
                        </p>
                        <p className="text-lg font-medium text-primary">{room.price}</p>
                      </div>
                    </div>
                  )}

                  {/* Side card name */}
                  {!isFeatured && (
                    <div className="px-4 pt-3 pb-4">
                      <h3 className="text-sm font-medium text-foreground truncate">{room.name}</h3>
                      <div className="flex flex-wrap gap-x-2 mt-1">
                        {room.amenities.slice(0, 3).map((a) => (
                          <span key={a} className="text-[11px] text-foreground/30">
                            • {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-center gap-4 mt-16">
        <button
          onClick={prev}
          disabled={activeIndex === 0}
          className="w-12 h-12 rounded-full border border-primary flex items-center cursor-pointer justify-center text-primary hover:bg-primary hover:text-background transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <button
          onClick={next}
          disabled={activeIndex === rooms.length - 1}
          className="w-12 h-12 rounded-full border border-primary bg-primary flex items-center cursor-pointer justify-center text-background hover:bg-primary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
};