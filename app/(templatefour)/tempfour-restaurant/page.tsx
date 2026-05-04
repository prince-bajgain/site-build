"use client";

import Image from "next/image";

const menuSections = [
  {
    title: "Breakfast",
    items: Array(9).fill({ name: "Lobster Bisque", price: "Rs 1250" }),
  },
  {
    title: "Lunch",
    items: Array(7).fill({ name: "Lobster Bisque", price: "Rs 1250" }),
  },
  {
    title: "Dinner",
    items: Array(9).fill({ name: "Lobster Bisque", price: "Rs 1250" }),
  },
  {
    title: "Desserts",
    items: Array(12).fill({ name: "Lobster Bisque", price: "Rs 1250" }),
  },
];

function MenuSection({
  title,
  items,
}: {
  title: string;
  items: { name: string; price: string }[];
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-4">
        <h2 className="font-playfair text-xl font-semibold text-neutral-900 mb-2">
          {title}
        </h2>
        <div className="h-px bg-[#D4680A] w-full opacity-40" />
      </div>

      <ul>
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between py-3 border-b border-neutral-100 last:border-b-0"
          >
            <span className="text-sm text-neutral-700">{item.name}</span>
            <span className="text-sm text-neutral-500 ml-4 shrink-0">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RestaurantPage() {
  const left = [menuSections[0], menuSections[2]];
  const right = [menuSections[1], menuSections[3]];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
        <Image
          src="/public/about-banner.png"
          alt="Restaurant — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/35 z-10" />

        <div className="absolute inset-0 z-20 flex items-start justify-center flex-col px-6 lg:px-16">
          <h1 className="text-neutral-1 text-3xl md:text-4xl lg:text-5xl font-bold font-gill-sans">
            Restaurant & Menu
          </h1>
        </div>
      </section>

      {/* MENU SECTION */}
     <section className="bg-[#FBF0E7] mx-auto px-6 lg:px-16 py-16 md:py-20">
        <div className="max-w-[1200px] ">

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14">
            
            <div className="flex flex-col gap-14">
              {left.map((section) => (
                <MenuSection
                  key={section.title}
                  title={section.title}
                  items={section.items}
                />
              ))}
            </div>

            <div className="flex flex-col gap-14">
              {right.map((section) => (
                <MenuSection
                  key={section.title}
                  title={section.title}
                  items={section.items}
                />
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}