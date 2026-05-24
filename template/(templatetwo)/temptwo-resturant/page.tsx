"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] })

const categories = [
  "ALL",
  "BREAKFAST",
  "LUNCH",
  "DINNER",
  "DESERTS",
  "BEVERAGES",
];

const menuItems = [
  { id: 1, name: "Lobster Bisque", price: "Rs 1250", category: "DINNER" },
  { id: 2, name: "Eggs Benedict", price: "Rs 650", category: "BREAKFAST" },
  { id: 3, name: "Grilled Salmon", price: "Rs 1,450", category: "DINNER" },
  { id: 4, name: "Crème Brûlée", price: "Rs 480", category: "DESERTS" },
  { id: 5, name: "Iced Matcha Latte", price: "Rs 320", category: "BEVERAGES" },
  { id: 6, name: "French Onion Soup", price: "Rs 890", category: "LUNCH" },
  { id: 7, name: "Avocado Toast", price: "Rs 520", category: "BREAKFAST" },
  { id: 8, name: "Caesar Salad", price: "Rs 720", category: "LUNCH" },
  { id: 9, name: "Chocolate Fondant", price: "Rs 560", category: "DESERTS" },
  { id: 10, name: "Fresh Mango Juice", price: "Rs 260", category: "BEVERAGES" },
  { id: 11, name: "Truffle Pasta", price: "Rs 1,350", category: "DINNER" },
  { id: 12, name: "Cheese Platter", price: "Rs 980", category: "LUNCH" },
  { id: 13, name: "Pancake Stack", price: "Rs 450", category: "BREAKFAST" },
  { id: 14, name: "Tiramisu", price: "Rs 520", category: "DESERTS" },
  { id: 15, name: "Cold Brew Coffee", price: "Rs 290", category: "BEVERAGES" },
  { id: 16, name: "Beef Tenderloin", price: "Rs 2,200", category: "DINNER" },
];

function MenuItem({
  name,
  price,
}: {
  name: string;
  price: string;
}) {
  return (
    <div className="bg-neutral-1 px-5 py-4 flex items-center gap-3 hover:bg-neutral-50 transition-colors duration-200 cursor-pointer">

      {/* Name */}
      <span
        className={`${inter.className} text-[#463F37] text-[16px]  whitespace-nowrap shrink-0`}
      >
        {name}
      </span>

      {/* Dotted Line */}
      <span className="flex-1 border-b border-dotted border-[#463F37]/40 mb-0.5" />

      {/* Price */}
      <span className={` ${inter.className} text-[#463F37] text-[16px]   whitespace-nowrap shrink-0`}>
        {price}
      </span>
    </div>
  );
}

export default function Restaurant() {
  const [active, setActive] = useState("ALL");

  const filtered =
    active === "ALL"
      ? menuItems
      : menuItems.filter((item) => item.category === active);

  const half = Math.ceil(filtered.length / 2);

  const leftCol = filtered.slice(0, half);
  const rightCol = filtered.slice(half);

  return (
    <div className="bg-himalyan-2 min-h-screen">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
          alt="Restaurant & Menu"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            Restaurant & Menu
          </h1>
        </div>
      </section>

      {/* ─── Menu Section ─── */}
      <main className="bg-[#F5F3F2] min-h-screen">
        <div className="max-w-7xl mx-auto py-12">

          {/* Filter Tabs */}
          <div className="flex items-center gap-3 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`  ${inter.className} px-5 py-2.5 text-[14px] tracking-[0.15em] uppercase border transition-all duration-200 cursor-pointer  ${active === cat
                  ? "bg-[#463F37] text-neutral-1 border-[#463F37]"
                  : "bg-transparent text-[#857668] border-[#463F37]/40 hover:border-[#463F37]"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="bg-[#E7E3DF] border border-[#C1B6AB] p-7 ">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

              <div className="flex flex-col gap-3">
                {leftCol.map((item) => (
                  <MenuItem
                    key={item.id}
                    name={item.name}
                    price={item.price}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-3">
                {rightCol.map((item) => (
                  <MenuItem
                    key={item.id}
                    name={item.name}
                    price={item.price}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}