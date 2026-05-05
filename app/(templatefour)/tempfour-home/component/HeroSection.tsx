"use client";


import Image from "next/image";

export default function HeroSection() {

    return (
        <main className="w-full  bg-[#FBF0E7]">
            {/* ─── Hero Section ─── */}
            <section className="relative w-full h-[400px] lg:h-[75vh] min-h-[300px] flex items-center overflow-hidden">
                {/* Background Image */}
                <Image
                    src="/goa_baech.jpg"
                    alt="Hero — Easy Stay Hotel"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40 z-10" />

                {/* Content */}
                <div className="relative z-20  container mx-auto px-6 lg:px-16 text-center lg:text-left flex flex-col items-center lg:items-start">
                    <h1 className="text-neutral-1 text-2xl md:text-3xl lg:text-6xl font-bold font-gill-sans leading-tight mb-4 max-w-2xl">
                        Welcome to Easy Stay
                    </h1>
                    <p className="text-neutral-1/90 text-sm md:text-base lg:text-lg max-w-xl mb-12 font-gill-sans leading-relaxed">
                        Clean, comfortable rooms in prime locations — without the premium price tag.
                        Book direct and save up to 30%.
                    </p>
                </div>
            </section>
            
        </main>
    );
}
