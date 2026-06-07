"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";

const inter = Inter({ subsets: ["latin"] });

function MenuItem({
  name,
  price,
}: {
  name: string;
  price: string;
}) {
  return (
    <div className="bg-background px-5 py-4 flex items-center gap-3 hover:bg-background transition-colors duration-200 cursor-pointer">
      <span className={`${inter.className} text-foreground text-[16px]`}>
        {name}
      </span>

      <span className="flex-1 border-b border-dotted border-foreground/40 mb-0.5" />

      <span className={`${inter.className} text-foreground text-[16px]`}>
        {price}
      </span>
    </div>
  );
}

export default function Restaurant() {
  const [active, setActive] = useState("ALL");

  const { restaurantMenuData, fetchMenu, menuItemsByCategory } =
    useCommonMenuAndRestaurantPageData();

  // ALL DATA
  const allMenuItems = restaurantMenuData.menu_items ?? [];

  // CATEGORY DATA
  const categoryItems = menuItemsByCategory?.data?.data ?? [];

  // ✅ FINAL DATA SOURCE (FIXED)
  const filteredItems =
    active === "ALL" ? allMenuItems : categoryItems;

  // Build categories
  const categories = [
    "ALL",
    ...Array.from(
      new Set(
        categoryItems
          .map((c: any) => c.name?.toUpperCase().trim())
          .filter(Boolean)
      )
    ),
  ];

  useEffect(() => {
    if (allMenuItems.length === 0) {
      fetchMenu();
    }
  }, []);

  const handleCategoryClick = (cat: string) => {
    setActive(cat);

    if (cat === "ALL") {
      fetchMenu();
    } else {
      fetchMenu(cat.toLowerCase());
    }
  };

  const half = Math.ceil(filteredItems.length / 2);
  const leftCol = filteredItems.slice(0, half);
  const rightCol = filteredItems.slice(half);

  return (
    <div className="bg-himalyan-2 min-h-screen">
      {/* HERO */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="Restaurant & Menu"
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-foreground/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
          <h1
            className="text-background/80 text-4xl md:text-7xl font-semibold"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Restaurant & Menu
          </h1>
        </div>
      </section>

      {/* MENU */}
      <main className="bg-[#F5F3F2] min-h-60">
        <div className="max-w-7xl mx-auto py-12">
          {/* FILTER */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`${inter.className} px-5 py-2.5 text-[14px] uppercase border ${
                  active === cat
                    ? "bg-[#463F37] text-white"
                    : "bg-transparent text-[#857668]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div className="bg-[#E7E3DF] border border-[#C1B6AB] p-7">
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="flex flex-col gap-3">
                  {leftCol.map((item: any) => (
                    <MenuItem
                      key={item.id}
                      name={item.name}
                      price={`Rs ${item.price}`}
                    />
                  ))}
                </div>

                <div className="flex flex-col gap-3">
                  {rightCol.map((item: any) => (
                    <MenuItem
                      key={item.id}
                      name={item.name}
                      price={`Rs ${item.price}`}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center py-20">
                No menu items available
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}