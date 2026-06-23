"use client";

import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";

type MenuItem = {
  name: string;
  price: string;
};

type MenuCategory = {
  title: string;
  items: MenuItem[];
};

export default function MenuSection() {
  const {
    restaurantMenuData,
    resturantMenuCategoryList,
  } = useCommonMenuAndRestaurantPageData();

  const menuItems = restaurantMenuData.menu_items ?? [];
  const categories = resturantMenuCategoryList ?? [];

  const groupedCategories: MenuCategory[] = categories.map(
    (cat) => {
      const items = menuItems
        .filter(
          (item) =>
            item.type?.toLowerCase().trim() ===
            cat.name?.toLowerCase().trim()
        )
        .map((item) => ({
          name: item.name,
          price: `Rs ${item.price}/-`,
        }));

      return {
        title: cat.name,
        items,
      };
    }
  );

  return (
    <section className="w-full bg-[#f9f8f6] py-2 pb-10 px-8 ">
      <h1
        className=" py-10 text-center text-4xl underline font-medium "
        style={{ fontFamily: "var(--font-dancing-script, cursive)" }}
      >
        Menu
      </h1>

      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-x-16 gap-y-12 sm:grid-cols-2">

          {groupedCategories && groupedCategories.length > 0 ? (
            groupedCategories.map((category) => (
              <div key={category.title} className="flex flex-col">
                <h2
                  className="mb-5 text-[1.5rem] font-normal leading-none text-[#1a1a1a]"
                  style={{ fontFamily: "var(--font-dancing-script, cursive)" }}
                  dangerouslySetInnerHTML={{
                    __html: category.title || "",
                  }}
                >
                  {/* {category.title} */}
                </h2>

                <div className="flex flex-col">
                  {category.items.map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-baseline justify-between gap-4 py-2.5
              border-b border-[#e8e5e0]
              ${i === 0 ? "border-t border-[#e8e5e0]" : ""}
            `}
                    >
                      <span
                        className="text-sm font-light tracking-[0.02em] text-[#2a2a2a]"
                        style={{ fontFamily: "var(--font-manrope)" }}
                        dangerouslySetInnerHTML={{
                          __html: item.name || "",
                        }}
                      >
                        {/* {item.name} */}
                      </span>

                      <span
                        className="shrink-0 text-sm font-light text-[#666]"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center py-16 min-h-56">
              <p
                className="text-lg text-[#666]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                No items available.
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}