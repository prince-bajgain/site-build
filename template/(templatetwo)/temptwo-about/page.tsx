"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import CoreValuesHimalaya from "./core_value/page";
import {useEffect} from "react"
import LeaderShipTeamHimalya from "./LeaderShip_Team/page";
import { useTemplateAbout } from "@/hooks/public/use-template-about";
import { useBanners } from "@/hooks/public/banner";
import { BACKEND_URL } from "@/apiConfig/backendURL";

const inter = Inter({ subsets: ["latin"] });

const getImageUrl = (path?: string | null) => {
  if (!path) return "/placeholder.jpg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${BACKEND_URL}${path}`;
  }

  return `${BACKEND_URL}/media/${path}`;
};

export default function AboutUsPage() {
  const { data: banner } = useBanners();
  const { aboutUs } = useTemplateAbout();
  const safeAbout = aboutUs ?? null;

  useEffect(()=>{
    console.log("About Us Data:",aboutUs);
    
  },[aboutUs])

  const stats = safeAbout
    ? [
      {
        label: "Team Members",
        value: safeAbout.team_member_counts ?? 0,
      },
      {
        label: "Year of Establishment",
        value: safeAbout.year_of_establishment ?? "-",
      },
      {
        label: "Awards",
        value: safeAbout.awards_count ?? 0,
      },
      {
        label: "Awards",
        value: safeAbout.awards_count ?? 0,
      },
    ]
    : [];

    useEffect(() => {
      if(safeAbout){
        console.log("About Content:",safeAbout);
      }
    },[safeAbout])

  return (
    <main className="bg-background min-h-screen">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.our_story_page) || "/public/hotel-image.jpg"}
          alt={aboutUs?.banner_title || "About Us - Hotel Darbar"}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background/80 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            {aboutUs?.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── Main Content ─── */}
      <section className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 gap-10">

          <div>
            {/* Label */}
            <p className="text-[13px] font-bold tracking-[0.22em] uppercase text-foreground mb-3 ">
              About Us
            </p>

            {/* Heading */}
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl md:text-7xl font-light text-foreground mb-6 leading-tight "
            >
              {safeAbout?.title1}
            </h2>

            {/* Body */}
            <div className="space-y-4 text-[16px] text-foreground leading-[1.9] mb-10 max-w-7xl ">
              <p className={` ${inter.className} text-[15px] text-foreground/80 leading-relaxed max-w-7xl `}>
                Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has been a beacon of
                sophistication since 1892. Our grand architecture, impeccable service, and attention
                to every detail create an unforgettable experience.
              </p>
              <p className={` ${inter.className} text-[15px] text-foreground/80 leading-relaxed max-w-7xl `}>
                From our Michelin-starred restaurant to our world-class spa, every moment at The
                Royal is designed to exceed your expectations. We&apos;ve hosted royalty, dignitaries,
                and discerning travelers from around the globe.
              </p>
            </div>

            {/* Image */}
            <div
              className="relative w-full overflow-hidden"
              style={{ height: "420px" }}
            >
              {safeAbout?.section_img ? (
                <Image
                  src={process.env.NEXT_PUBLIC_SERVER_URL+safeAbout.section_img}
                  alt="Hotel Interior"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
              ) : null}
            </div>
          </div>
        </div>
        <div className="border mt-10 border-background grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-background">
          {stats.map((stat,index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center py-10 px-6 text-center"
            >
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl md:text-5xl font-light text-foreground mb-3 leading-none"
              >
                {stat.value}
              </p>
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-foreground">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </section>

      <CoreValuesHimalaya />
      <LeaderShipTeamHimalya />
    </main>
  );
}
