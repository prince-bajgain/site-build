"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import ContactSection from "../landing/component/ContactSection";

const Flavors = () => {
    const { data: banner } = useBanners();
    const {
        restaurantMenuData,
        resturantMenuCategoryList,
    } = useCommonMenuAndRestaurantPageData();

    const [active, setActive] = useState("All");

    const isLoading =
        restaurantMenuData.menuStatus === "loading" ||
        restaurantMenuData.categoryStatus === "loading";

    const menuItems = restaurantMenuData.menu_items ?? [];
    const categories = resturantMenuCategoryList ?? [];

    const filteredItems = useMemo(() => {
        if (active === "All") {
            return menuItems;
        }

        const selectedCategory = categories.find(
            (cat) => cat.name === active
        );

        if (!selectedCategory) {
            return [];
        }

        return menuItems.filter(
            (item) => item.category === selectedCategory.id
        );
    }, [active, categories, menuItems]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                Loading...
            </div>
        );
    }

    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
                <Image
                    src={getImageUrl(banner?.resturant_and_menu_page) || "/public/hotel-image.jpg"}
                    alt="Restaurant & Menu - Hotel Darbar"
                    unoptimized
                    fill
                    priority
                    className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-black/35 z-10" />

                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
                    <h1
                        className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
                        style={{
                            fontFamily: "'Cormorant Garamond', serif",
                        }}
                    >
                        Restaurant & Menu
                    </h1>
                </div>
            </section>

            {/* Menu Section */}
            <main className="bg-neutral-2">
                {/* Category Tabs */}
                <div className="pt-14 pb-0">
                    <div
                        className="flex items-center justify-center gap-10 px-6 lg:px-10 flex-wrap"
                        style={{
                            fontFamily: "'Cormorant Garamond', serif",
                        }}
                    >
                        <button
                            onClick={() => setActive("All")}
                            className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${active === "All"
                                ? "text-light-4 font-medium"
                                : "text-neutral-8 hover:text-light-4"
                                }`}
                        >
                            All
                        </button>

                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActive(category.name)}
                                className={`text-[18px] tracking-wide pb-1 transition-colors duration-200 cursor-pointer ${active === category.name
                                    ? "text-light-4 font-medium"
                                    : "text-neutral-8 hover:text-light-4"
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>

                    <div className="mt-3 w-full overflow-hidden flex items-center justify-center">
                        <Image
                            src="/Line.png"
                            alt="line"
                            unoptimized
                            width={1200}
                            height={18}
                        />
                    </div>
                </div>

                {/* Menu Items */}
                <div className="max-w-7xl mx-auto py-10 px-6 lg:px-10">
                    {filteredItems.length === 0 ? (
                        <div
                            className="text-center text-gray-500"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            No menu items found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {filteredItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between border border-neutral-1 px-4 py-4 hover:bg-neutral-3 shadow-md transition-colors duration-200 cursor-pointer"
                                >
                                    <span
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                        }}
                                        className="text-neutral-11 text-[18px] font-medium"
                                        dangerouslySetInnerHTML={{
                                            __html: item.name || "",
                                        }}>
                                        {/* {item.name} */}
                                    </span>

                                    <span
                                        className="text-light-4 text-[18px] font-medium tracking-wide whitespace-nowrap ml-4"
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                        }}
                                    >
                                        Rs. {item.price}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <ContactSection/>
        </div>
    );
};

export default Flavors;