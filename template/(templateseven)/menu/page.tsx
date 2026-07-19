"use client";

import React, { useState, useEffect } from "react";
import { Sofia } from "next/font/google";
import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";
import PageHeroSection from "../components/PageHeroSection";

const sofia = Sofia({ weight: "400", subsets: ["latin"] });

export default function MenuPage() {
  const [active, setActive] = useState("ALL");

  const { restaurantMenuData, resturantMenuCategoryList } =
    useCommonMenuAndRestaurantPageData();

  const menuItems = restaurantMenuData.menu_items ?? [];
  const categoryList = resturantMenuCategoryList ?? [];
  const isLoading =
    restaurantMenuData.menuStatus === "loading" ||
    restaurantMenuData.categoryStatus === "loading";

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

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
      <PageHeroSection title="Restaurant & Menu" align="center" bannerKey="resturant_and_menu_page" />

      <main className="py-16" style={fontStyle}>
        <div className="container mx-auto">
          <div 
            className="flex items-center gap-3 overflow-x-auto pb-3 mb-8 md:justify-center"
            style={{ 
              scrollbarWidth: "none", 
              msOverflowStyle: "none",
            }}
          >
            {isLoading ? (
              [1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-10 bg-slate-200 rounded-lg w-24 shrink-0 animate-pulse" />
              ))
            ) : (
              categories.map((cat: any) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-5 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer rounded-lg shrink-0 ${
                    active === cat
                      ? "bg-secondary text-white shadow-sm"
                      : "text-accent/60 hover:text-slate-600 hover:bg-accent/5"
                  }`}
                  style={fontStyle}
                >
                  {cat}
                </button>
              ))
            )}
          </div>
          {isLoading && (
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100/50 animate-pulse">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between py-4"
                  >
                    <div className="h-5 bg-slate-200 rounded w-1/3 animate-pulse" />
                    <div className="flex-1 mx-4 border-b border-dashed border-slate-200" />
                    <div className="h-5 bg-slate-200 rounded w-16 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          )}
          {!isLoading && filtered.length === 0 && (
            <div className="py-24 text-center text-slate-400 text-sm tracking-widest uppercase">
              No menu items available
            </div>
          )}

          {!isLoading && filtered.length > 0 && (
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100/50">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
                
                <div>
                  {leftCol.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-4"
                    >
                      <span
                        className={`${sofia.className} text-xl text-slate-800 shrink-0`}
                        style={{ fontWeight: 400 }}
                      >
                        {item.name}
                      </span>
                      <div className="flex-1 mx-4 border-b border-dashed border-slate-200 mt-2" />
                      <span
                        className="text-sm font-bold text-slate-700 tracking-wider shrink-0"
                        style={fontStyle}
                      >
                        Rs {item.price}/-
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  {rightCol.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-4"
                    >
                      <span
                        className={`${sofia.className} text-xl text-slate-800 shrink-0`}
                        style={{ fontWeight: 400 }}
                      >
                        {item.name}
                      </span>
                      <div className="flex-1 mx-4 border-b border-dashed border-slate-200 mt-2" />
                      <span
                        className="text-sm font-bold text-slate-700 tracking-wider shrink-0"
                        style={fontStyle}
                      >
                        Rs {item.price}/-
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

        </div>
      </main>
    </>
  );
}
