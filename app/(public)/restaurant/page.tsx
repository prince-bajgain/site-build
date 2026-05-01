"use client";

import { useMemo, useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import { useMenuCategories, useMenuItems } from "@/hooks/public/menu";

// Skeleton shimmer for accordion rows
const MenuSkeleton = () => (
    <div className="max-w-2xl mx-auto">
        {/* Title skeleton */}
        <div className="flex flex-col items-center mb-3 gap-2">
            <div className="h-8 w-40 rounded bg-gradient-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-[length:400%_100%] animate-shimmer" />
            <div className="h-[2px] w-14 bg-[#e8dfc8]" />
        </div>

        {/* Accordion rows */}
        <div className="flex flex-col gap-0 mt-4">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-center py-4 gap-4">
                    <div className="h-6 w-36 rounded bg-gradient-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-[length:400%_100%] animate-shimmer" />
                    <div className="h-4 w-4 rounded bg-gradient-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-[length:400%_100%] animate-shimmer" />
                </div>
            ))}
        </div>
    </div>
);

const MenuPage = () => {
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

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Restaurant & Menu"
                name=""
            />

            {/* Menu Section */}
            <section className="bg-[#FDF8EE] py-16 min-h-screen">
                <Container>
                    {isLoading ? (
                        <MenuSkeleton />
                    ) : (
                        <div className="max-w-2xl mx-auto">
                            {/* Page Title */}
                            <h3
                                className="relative text-2xl md:text-3xl font-bold text-primary-12 text-center mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C] after:mt-2 after:mx-auto"
                                style={{ fontFamily: "var(--font-cormorant)" }}
                            >
                                Our Menu
                            </h3>

                            {/* Accordion */}
                            <div className="flex flex-col gap-0">
                                {groupedMenu.map((category) => {
                                    const isOpen = openCategory === category.label;

                                    return (
                                        <div key={category.label}>
                                            {/* Category Header */}
                                            <button
                                                onClick={() => toggle(category.label)}
                                                className="w-full flex items-center justify-center gap-4 py-4 text-[#C9960C] hover:opacity-80 transition-opacity"
                                            >
                                                <span
                                                    className="text-lg font-bold"
                                                    style={{ fontFamily: "var(--font-cormorant)" }}
                                                >
                                                    {category.label}
                                                </span>
                                                <span className="text-xl leading-none">
                                                    {isOpen ? "∧" : "∨"}
                                                </span>
                                            </button>

                                            {/* Menu Items */}
                                            {isOpen && (
                                                <div className="pb-4">
                                                    {category.items.length > 0 ? (
                                                        category.items.map((item) => (
                                                            <div
                                                                key={item.id}
                                                                className="flex items-center justify-between py-3 border-b border-[#15395B]/10 last:border-0"
                                                            >
                                                                <span className="text-sm text-[#15395B]">
                                                                    {item.name}
                                                                </span>
                                                                <span className="text-sm text-[#15395B] font-medium">
                                                                    Rs {item.price}
                                                                </span>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <div className="py-3 text-center text-sm text-gray-400">
                                                            No menu items available
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </Container>
            </section>
        </div>
    );
};

export default MenuPage;