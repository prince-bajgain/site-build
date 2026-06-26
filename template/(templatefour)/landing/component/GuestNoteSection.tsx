"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { useState } from "react";
import { getImageUrl } from "@/utils/getImageUrl";
export default function GuestNoteSection() {

    const { testemonials } = useAppSelector((state) => state.websiteContent);
    const [current, setCurrent] = useState(0);

    const reviews =
        testemonials?.length > 0
            ? testemonials.map((t: any) => ({
                id: t.id,
                quote:
                    t.description ??
                    t.review ??
                    t.comment ??
                    t.text ??
                    "",
                name: t.name ?? t.guest_name ?? t.author ?? "",
                avatar:
                    t.avatar ??
                    t.image ??
                    t.profile_image ??
                    "",
            }))
            : [];

    const prev = () =>
        setCurrent((i) => (i === 0 ? reviews.length - 1 : i - 1));

    const next = () =>
        setCurrent((i) => (i === reviews.length - 1 ? 0 : i + 1));

    const review = reviews[current];

    if (reviews.length === 0) {
        return (
            <section className="w-full bg-primary py-20 lg:py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
                    <p className="text-[15px] font-medium uppercase text-neutral-1 mb-8 font-georgia">
                        A Guest&apos;s Note
                    </p>

                    <div className="col-span-full flex items-center justify-center min-h-64 py-20">
                        <p
                            className="text-lg font-light text-black"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            No testimonial available
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="w-full bg-primary py-20 lg:py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">

                <p className="text-[15px] font-medium  uppercase text-neutral-1 mb-8 font-georgia">
                    A Guest&apos;s Note
                </p>

                <h2 className="text-neutral-1 font-gill-sans text-[15px] md:text-[18px] lg:text-[24px] leading-[1.45] font-bold"
                    dangerouslySetInnerHTML={{
                        __html: review?.quote || "",
                    }}>
                </h2>

                {/* User */}
                <div className="flex items-center gap-3 mt-8">

                    {/* Avatar */}
                    <div className="relative w-9 h-9 rounded-full overflow-hidden">
                        <Image
                            src={getImageUrl(review.avatar)}
                            unoptimized
                            fill
                            sizes="(max-width: 1024px) 100vw, 500px"
                            alt="Guest"
                            className="object-cover"
                        />
                    </div>

                    {/* Name */}
                    <p className="text-[13px] tracking-[0.12em] uppercase text-background"
                        dangerouslySetInnerHTML={{
                            __html: review?.name || "",
                        }}>
                    </p>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center gap-4 mt-14">

                    {/* Prev */}
                    <button onClick={prev} className="w-12 h-12 rounded-full bg-background hover:bg-background transition-all duration-200 flex items-center justify-center cursor-pointer">
                        <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>

                    {/* Next */}
                    <button onClick={next} className="w-12 h-12 rounded-full bg-background/30 hover:bg-background transition-all duration-200 flex items-center justify-center cursor-pointer">
                        <ChevronRight className="w-5 h-5 text-foreground" />
                    </button>
                </div>
            </div>
        </section>
    );
}