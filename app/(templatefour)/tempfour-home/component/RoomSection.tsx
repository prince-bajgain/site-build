"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { rooms } from "../../tempfour-room/rooms-data";



const visibleCards = 3;

export default function RoomsSection() {
    const [current, setCurrent] = useState(0);

    const maxIndex = rooms.length - visibleCards;

    const prevSlide = () => {
        setCurrent((prev) => Math.max(prev - 1, 0));
    };

    const nextSlide = () => {
        setCurrent((prev) => Math.min(prev + 1, maxIndex));
    };

    const visibleRooms = rooms.slice(current, current + visibleCards);

    return (
        <section className="w-full bg-[#F4ECE4] py-20 overflow-hidden">
            <div className="max-w-[1280px] mx-auto">

                {/* Small Label */}
                <p className="text-center text-[10px] uppercase tracking-[0.22em] text-[#D4680A] font-medium mb-5">
                    Accomodations
                </p>

                {/* Heading */}
                <h2 className="text-center text-2xl lg:text-3xl leading-none font-semibold text-neutral-11 mb-14 font-gill-sans ">
                    Rooms & Suites
                </h2>

                {/* Cards */}
                <div className="relative">

                    <div className="grid grid-cols-3 gap-4 items-center">

                        {visibleRooms.map((room, index) => {
                            const active = index === 1;

                            return (
                                <div
                                    key={room.id}
                                    className={`transition-all duration-300 ${
                                        active
                                            ? "scale-100 opacity-100"
                                            : "scale-[0.92] opacity-95"
                                    }`}
                                >
                                    {/* Card */}
                                    <div className="bg-white overflow-hidden rounded-sm shadow-sm">

                                        {/* Image */}
                                        <div
                                            className={`relative overflow-hidden ${
                                                active
                                                    ? "h-[390px] w-[867px]"
                                                    : "h-[310px] w-[867px]"
                                            }`}
                                        >
                                            <Image
                                                src={room.image}
                                                alt={room.title}
                                                fill
                                                className="object-cover"
                                            />

                                            {/* Dark Overlay */}
                                            <div className="absolute inset-0 bg-black/15" />
                                        </div>

                                        {/* Content */}
                                        <div className="px-5 py-5">

                                            {/* Price */}
                                            <div className="mb-3">
                                                <p className="text-[9px] uppercase tracking-[0.2em] text-[#9F9F9F] mb-1">
                                                    From
                                                </p>

                                                <p className="text-[#D4680A] text-[15px] font-medium">
                                                    {room.price}
                                                    <span className="text-[10px] ml-1 uppercase">
                                                        /Night
                                                    </span>
                                                </p>
                                            </div>

                                            {/* Title */}
                                            <h3 className="text-[18px] text-[#1D2433] font-playfair mb-4">
                                                {room.title}
                                            </h3>

                                            {/* Amenities */}
                                            <div className="flex flex-wrap gap-x-2 gap-y-1">
                                                {room.amenities.map(
                                                    (item, idx) => (
                                                        <div
                                                            key={item}
                                                            className="flex items-center text-[10px] text-[#5E5E5E]"
                                                        >
                                                            {idx !== 0 && (
                                                                <span className="mx-2 text-[#C7C7C7]">
                                                                    •
                                                                </span>
                                                            )}

                                                            <span>{item}</span>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-center items-center gap-4 mt-10">

                        {/* Prev */}
                        <button
                            onClick={prevSlide}
                            disabled={current === 0}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                                current === 0
                                    ? "border-[#E5D9CC] text-[#C9BEB2] cursor-not-allowed bg-white"
                                    : "border-[#E5D9CC] bg-white text-[#1D2433] hover:border-[#D4680A]"
                            }`}
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>

                        {/* Next */}
                        <button
                            onClick={nextSlide}
                            disabled={current === maxIndex}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                                current === maxIndex
                                    ? "border-[#E5D9CC] text-[#C9BEB2] cursor-not-allowed bg-[#EBC9AB]"
                                    : "border-[#D4680A] bg-[#EBC9AB] text-[#1D2433] hover:bg-[#D4680A] hover:text-white"
                            }`}
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}