"use client";

import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";
import Image from "next/image";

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
        <h2 className="font-playfair text-2xl font-semibold text-neutral-11 mb-2">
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
            <span className="text-lg text-neutral-700">{item.name}</span>
            <span className="text-lg text-neutral-500 ml-4 shrink-0">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RestaurantPage() {
  const {
    restaurantMenuData,
    resturantMenuCategoryList,
  } = useCommonMenuAndRestaurantPageData();


  const menuDataArray = restaurantMenuData?.menu_items || [];

  console.log("CATEGORIES:", resturantMenuCategoryList);
  console.log("MENU ITEMS:", menuDataArray);

  // merge categories + items
  const menuSections =
    resturantMenuCategoryList?.map((category: any) => {
      const items = menuDataArray
        .filter((item: any) => item.category === category.id)
        .map((item: any) => ({
          name: item.name,
          price: `Rs ${item.price}`,
        }));

      return {
        title: category.name,
        items,
      };
    }) || [];


  const left = menuSections.filter((_: any, i: number) => i % 2 === 0);
  const right = menuSections.filter((_: any, i: number) => i % 2 !== 0);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
        <Image
          src="/goa_baech.jpg"
          alt="Restaurant — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/35 z-10" />

        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Restaurant & Menu
          </h1>
        </div>
      </section>

      {/* MENU SECTION */}
      <section className="bg-[#FBF0E7] mx-auto px-6 lg:px-16 py-16 md:py-20">
        <div className="max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14">
            <div className="flex flex-col gap-14">
              {left.map((section: any) => (
                <MenuSection
                  key={section.title}
                  title={section.title}
                  items={section.items}
                />
              ))}
            </div>

            <div className="flex flex-col gap-14">
              {right.map((section: any) => (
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