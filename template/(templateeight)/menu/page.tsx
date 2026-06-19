"use client";

import { useState } from "react";
import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";
import PageHeroSection from "../components/PageHeroSection";

export default function MenuPage() {
  const [active, setActive] = useState("ALL");

  const { restaurantMenuData, resturantMenuCategoryList } =
    useCommonMenuAndRestaurantPageData();

  const menuItems = restaurantMenuData.menu_items ?? [];
  const categoryList = resturantMenuCategoryList ?? [];
  const isLoading =
    restaurantMenuData.menuStatus === "loading" ||
    restaurantMenuData.categoryStatus === "loading";

  const categories = [
    "ALL",
    ...Array.from(
      new Set(categoryList.map((c: any) => c.name?.toUpperCase().trim()))
    ),
  ];

  const filtered =
    active === "ALL"
      ? menuItems
      : menuItems.filter((item: any) => {
          const cat = categoryList.find((c: any) => c.id === item.category);
          return cat?.name?.toUpperCase().trim() === active;
        });

  const half = Math.ceil(filtered.length / 2);
  const leftCol = filtered.slice(0, half);
  const rightCol = filtered.slice(half);

  return (
    <>
      <PageHeroSection title="Restaurant & Menu" bannerKey="resturant_and_menu_page" />

      <main className="bg-white min-h-screen">
        <div className="container py-10 lg:py-14">

          <div
            className="flex items-center gap-6 mb-10 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {categories.map((cat: any) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-sm font-semibold tracking-widest uppercase whitespace-nowrap shrink-0 pb-1 transition-all duration-200 cursor-pointer ${
                  active === cat
                    ? "text-primary"
                    : "text-zinc-400 hover:text-primary"
                }`}
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-1">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-4 border-b border-zinc-100 animate-pulse"
                >
                  <div className="h-4 bg-zinc-200 rounded w-2/5" />
                  <div className="h-4 bg-zinc-200 rounded w-1/5" />
                </div>
              ))}
            </div>
          )}

          {!isLoading && filtered.length === 0 && (
            <div className="py-24 text-center text-zinc-400 text-sm tracking-widest uppercase">
              No menu items available
            </div>
          )}

          {!isLoading && filtered.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
              <div>
                {leftCol.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-4 border-b border-zinc-100"
                  >
                    <span
                      className="text-sm font-semibold uppercase tracking-wide text-[#0d0d0d]"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="text-sm font-bold text-primary tracking-widest ml-4 shrink-0"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      ${item.price}/NIGHT
                    </span>
                  </div>
                ))}
              </div>

              <div>
                {rightCol.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between py-4 border-b border-zinc-100"
                  >
                    <span
                      className="text-sm font-semibold uppercase tracking-wide text-[#0d0d0d]"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="text-sm font-bold text-primary tracking-widest ml-4 shrink-0"
                      style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                      ${item.price}/NIGHT
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
    </>
  );
}
