"use client";

import { useBanners } from "@/hooks/public/banner";
import { useMenuCategories, useMenuItems } from "@/hooks/public/menu";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";
import { useMemo, useState } from "react";

function MenuSection({
  title,
  items,
}: {
  title: string;
  items: { id: number, created_at: string, updated_at: string, category: number, is_visible: boolean, name: string, price: number }[];
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-1">
        <h2 className="font-playfair text-2xl font-semibold text-accent mb-2"
          dangerouslySetInnerHTML={{
            __html: title || "",
          }}>
          {/* {title} */}
        </h2>
        <div className="h-px bg-primary w-full opacity-40" />
      </div>

      <ul>
        {items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between py-1 border-b border-secondary last:border-b-0"
          >
            <span className="text-lg text-accent"
              dangerouslySetInnerHTML={{
                __html: item.name || "",
              }}>
              {/* {item.name} */}
            </span>
            <span className="text-lg text-accent/70 ml-4 shrink-0">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MenuSectionSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      <div className="mb-1">
        <div className="h-7 w-1/3 rounded bg-accent/10 mb-2" />
        <div className="h-px bg-primary w-full opacity-40" />
      </div>

      <ul>
        {Array.from({ length: 4 }).map((_, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between py-2 border-b border-secondary last:border-b-0"
          >
            <div className="h-4 w-2/5 rounded bg-accent/10" />
            <div className="h-4 w-10 rounded bg-accent/10 ml-4 shrink-0" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RestaurantPage() {
  const { data: banner } = useBanners();
  const { data: categories = [], isLoading: categoriesLoading } = useMenuCategories();
  const { data: menuItemsData, isLoading: itemsLoading } = useMenuItems();

  const isLoading = categoriesLoading || itemsLoading;

  const menuItems = menuItemsData?.results ?? [];
  const firstCategory = categories?.[0]?.name ?? null;

  const [openCategory, setOpenCategory] = useState<string | null>(firstCategory);

  const toggle = (label: string) => {
    setOpenCategory((prev) => (prev === label ? null : label));
  };

  const groupedMenu = useMemo(() => {
    return categories.map((category) => ({
      label: category.name,
      items: menuItems.filter((item) => item.category === category.id),
    }));
  }, [categories, menuItems]);

  const half = Math.ceil(groupedMenu.length / 2);

  const left = groupedMenu.slice(0, half);
  const right = groupedMenu.slice(half);
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative h-[380px] md:h-[430px] lg:h-[490px] overflow-hidden">
        <Image
          src={getImageUrl(banner?.resturant_and_menu_page) || "/goa_beach.jpg"}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/38 z-10" />

        <div className=" container absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
            Restaurant & Menu
          </h1>
        </div>
      </section>

      {/* MENU SECTION */}
      <section className="bg-background mx-auto py-16 md:py-20">
        <div className="container mx-auto">

          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14">
              <div className="flex flex-col gap-14">
                {Array.from({ length: 2 }).map((_, index) => (
                  <MenuSectionSkeleton key={index} />
                ))}
              </div>
              <div className="flex flex-col gap-14">
                {Array.from({ length: 2 }).map((_, index) => (
                  <MenuSectionSkeleton key={index} />
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-14">

                <div className="flex flex-col gap-14">
                  {left.map((section, index) => (
                    <MenuSection
                      key={index}
                      title={section.label}
                      items={section.items}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-14">
                {right.length === 0 ? (
                  <div className="col-span-full flex items-center justify-center min-h-32">
                    <p
                      className="text-lg font-light text-black"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      No menu available
                    </p>
                  </div>
                ) : (
                  right.map((section, index) => (
                    <MenuSection
                      key={index}
                      title={section.label}
                      items={section.items}
                    />
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </section >
    </div >
  );
}