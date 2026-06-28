"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../temptwo-home/component/ContactSection";

const inter = Inter({ subsets: ["latin"] });

function MenuItem({
  name,
  price,
}: {
  name: string;
  price: string;
}) {
  return (
    <div className="bg-accent px-5 py-4 flex items-center gap-3 hover:bg-accent transition-colors duration-200 cursor-pointer">

      {/* Name */}
      <span
        className={`${inter.className} text-primary text-[16px]  whitespace-nowrap shrink-0`}
        dangerouslySetInnerHTML={{
          __html: name || "",
        }}>
        {/* {name} */}
      </span>

      {/* Dotted Line */}
      <span className="flex-1 border-b border-dotted border-primary/40 mb-0.5" />

      {/* Price */}
      <span className={` ${inter.className} text-primary text-[16px]   whitespace-nowrap shrink-0`}>
        {price}
      </span>
    </div>
  );
}

export default function Restaurant() {
  const { data: banner } = useBanners();
  const [active, setActive] = useState("ALL");
  const {
    restaurantMenuData,
    resturantMenuCategoryList,
  } = useCommonMenuAndRestaurantPageData();

  const menuItems = restaurantMenuData.menu_items ?? [];
  const categoryList = resturantMenuCategoryList ?? [];

  const categories = [
    "ALL",
    ...Array.from(
      new Set(
        categoryList.map((c) =>
          c.name?.toUpperCase().trim()
        )
      )
    ),
  ];

  const filtered =
    active === "ALL"
      ? menuItems
      : menuItems.filter(
        (item) => {
          return categories[item.category].toLowerCase().trim() === active.toLowerCase().trim()
        }
          
      );

    useEffect(() => {
    console.log("Menu Items:", menuItems);
    console.log("Categories:", categoryList);
    console.log("Active Category:", active);
    console.log("Filtered Items:", filtered);
  },[menuItems, categoryList,active,filtered]);

  const half = Math.ceil(filtered.length / 2);
  const leftCol = filtered.slice(0, half);
  const rightCol = filtered.slice(half);

  return (
    <div className="bg-accent">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={getImageUrl(banner?.our_story_page) || "/placeholder.jpg"}
          alt="Restaurant & Menu"
          unoptimized
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-primary/20" />

        <div className="absolute inset-0 flex items-center px-5 lg:px-10 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-accent text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Restaurant & Menu
          </h1>
        </div>
      </section>

      {/* ─── Menu Section ─── */}
      <main className="bg-accent min-h-60">
        <div className="max-w-7xl mx-auto py-12 px-5 lg:px-10">

          {/* Filter Tabs */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() =>{ setActive(cat)}}
                className={`${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border transition-all duration-200 cursor-pointer ${active === cat
                  ? "bg-primary text-accent border-primary"
                  : "bg-transparent text-primary border-primary/20 hover:bg-primary hover:text-accent hover:border-primary"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="bg-foreground border border-primary/20 p-7">
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

                {/* LEFT */}
                <div className="flex flex-col gap-3">
                  {leftCol.map((item) => (
                    <MenuItem
                      key={item.id}
                      name={item.name}
                      price={`Rs ${item.price}`}
                    />
                  ))}
                </div>

                {/* RIGHT */}
                <div className="flex flex-col gap-3">
                  {rightCol.map((item) => (
                    <MenuItem
                      key={item.id}
                      name={item.name}
                      price={`Rs ${item.price}`}
                    />
                  ))}
                </div>

              </div>
            ) : (
              <div className="flex items-center justify-center py-20 min-h-32">
                <p className="text-lg text-primary/60 font-light sm:text-lg"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  No menu items available
                </p>
              </div>
            )}
          </div>

        </div>
      </main>
       <ContactSection />
    </div>
  );
}