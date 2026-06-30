"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";

const formatPrice = (price: number) =>
  `$${price.toLocaleString()}/NIGHT`;

const DEFAULT_AMENITIES = ["Wifi", "Air Conditioning", "Wardrobe"];

export const RoomsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  const { room_types, status } = useAppSelector((state) => state.websiteContent);

  const rooms = room_types.length > 0 ? room_types : [];

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const next = () => setActiveIndex((i) => Math.min(rooms.length - 1, i + 1));

  const getCardStyle = (index: number) => {
    const diff = index - activeIndex;
    if (diff === 0) return "featured";
    if (Math.abs(diff) === 1) return "side";
    return "hidden";
  };

  const activeRoom = rooms[activeIndex];

  return (
    <section className="bg-background py-14 sm:py-20 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-10 sm:mb-14 px-6">
        <p className="text-[13px] sm:text-[15px] font-medium uppercase text-primary mb-3 sm:mb-4 font-georgia">
          Accommodations
        </p>
        <h2
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-3xl sm:text-3xl lg:text-5xl text-foreground mb-3 font-bold leading-tight"
        >
          Rooms & Suites
        </h2>
      </div>

      {/* Skeleton shimmer while loading */}
      {status === "loading" && (
        <div className="flex items-center justify-center gap-4 sm:gap-6 px-6">
          <div className="sm:hidden rounded-2xl bg-foreground/10 animate-pulse w-full max-w-90 h-72" />
          <div className="hidden sm:flex items-center justify-center gap-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-foreground/10 animate-pulse"
                style={{ width: i === 1 ? 480 : 180, height: i === 1 ? 360 : 260 }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Carousel */}
      {status !== "loading" && (
        <>
          {rooms?.length ? (
            <>
              {/* ─── Mobile: single full-width featured card ─── */}
              <div className="sm:hidden px-6">
                {activeRoom && (
                  <div
                    className="bg-background rounded-2xl overflow-hidden shadow-xl cursor-pointer mx-auto max-w-md"
                    onClick={() =>
                      router.push(`/hotelrooms?category=${encodeURIComponent(activeRoom.name.toUpperCase())}`)
                    }
                  >
                    <div className="relative w-full h-56">
                      <Image
                        src={getImageUrl(
                          activeRoom.image && activeRoom.image.startsWith("http")
                            ? activeRoom.image
                            : activeRoom.image ?? "/goa_baech.jpg"
                        )}
                        alt={activeRoom.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="flex items-start justify-between px-5 py-5">
                      <div>
                        <h3
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          className="text-xl font-light text-foreground"
                          dangerouslySetInnerHTML={{
                            __html: activeRoom.name || "",
                          }}
                        />
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[11px] font-medium uppercase tracking-widest text-foreground mb-1">
                          From
                        </p>
                        <p className="text-base font-medium text-primary">
                          {formatPrice(activeRoom.starting_price)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ─── Tablet & up: 3D layered carousel ─── */}
              <div
                className="hidden sm:flex relative items-center justify-center"
                style={{ minHeight: 480 }}
              >
                <div className="flex items-center justify-center w-full" style={{ perspective: "1200px" }}>
                  {rooms?.slice(0, 6).map((room, index) => {
                    const cardStyle = getCardStyle(index);
                    if (cardStyle === "hidden") return null;

                    const isFeatured = cardStyle === "featured";
                    const diff = index - activeIndex;

                    const imageSrc =
                      room.image && room.image.startsWith("http")
                        ? room.image
                        : room.image ?? "/goa_baech.jpg";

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
                            : "calc(min(-220px, -18vw) / 2)",
                        }}
                      >
                        <div
                          className="bg-background rounded-2xl overflow-hidden shadow-xl cursor-pointer"
                          onClick={() =>
                            router.push(`/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`)
                          }
                        >
                          {/* Image */}
                          <div
                            className="relative w-full overflow-hidden"
                            style={{ height: isFeatured ? 360 : 260 }}
                          >
                            <Image
                              src={getImageUrl(imageSrc)}
                              alt={room.name}
                              fill
                              className="object-cover object-center"
                            />
                            {!isFeatured && (
                              <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/95">
                                <p className="text-[10px] font-medium uppercase tracking-widest text-foreground/30 mb-0.5">
                                  From
                                </p>
                                <p className="text-sm font-semibold text-primary">
                                  {formatPrice(room.starting_price)}
                                </p>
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
                                  dangerouslySetInnerHTML={{
                                    __html: room.name || "",
                                  }}>
                                </h3>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="text-[14px] font-medium uppercase tracking-widest text-foreground mb-1">
                                  From
                                </p>
                                <p className="text-lg font-medium text-primary">
                                  {formatPrice(room.starting_price)}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Side card name */}
                          {!isFeatured && (
                            <div className="px-4 pt-3 pb-4">
                              <h3 className="text-sm font-medium text-foreground truncate">
                                {room.name}
                              </h3>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="col-span-full flex items-center justify-center min-h-64 py-20">
              <p
                className="text-lg font-light text-black"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                No Rooms available
              </p>
            </div>
          )}

          {/* Navigation */}
          {rooms.length > 0 && (
            <div className="flex items-center justify-center gap-4 mt-10 sm:mt-16">
              <button
                onClick={prev}
                disabled={activeIndex === 0}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary flex items-center cursor-pointer justify-center text-primary hover:bg-primary hover:text-background transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <button
                onClick={next}
                disabled={activeIndex === rooms.length - 1}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary bg-primary flex items-center cursor-pointer justify-center text-background hover:bg-primary transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};