"use client";

import { useMemo, useState } from "react";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import { useMenuCategories, useMenuItems } from "@/hooks/public/menu";
import { MenuSkeleton } from "@/components/(public)/loader/menu";
import { useBanners } from "@/hooks/public/banner";
import { ChevronDown, ChevronUp } from "lucide-react";
import ContactSection from "../templateone-home/component/ContactSection";


const MenuPage = () => {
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

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image={banner?.resturant_and_menu_page || "/public/about-banner.png"}
                title="Restaurant & Menu"
                name=""
            />

            {/* Menu Section */}
            <section className="bg-foreground py-16 ">
                <Container>
                    {isLoading ? (
                        <MenuSkeleton />
                    ) : (
                        <div className="container mx-auto">
                            {/* Page Title */}
                            <h3
                                className="relative text-2xl md:text-3xl font-bold text-primary-12 text-center mb-3 after:content-[''] after:block after:w-14 after:h-0.5 after:bg-secondary after:mt-2 after:mx-auto"
                                style={{ fontFamily: "var(--font-cormorant)" }}
                            >
                                Our Menu
                            </h3>

                            <div className="flex flex-col gap-0">
                                {groupedMenu.map((category) => {
                                    const isOpen = openCategory === category.label;
                                    return (
                                        <div key={category.label}>
                                            <button
                                                onClick={() => toggle(category.label)}
                                                className="w-full flex items-center justify-center gap-2 py-3 text-secondary hover:opacity-80 transition-opacity"
                                            >
                                                <span
                                                    className="text-xl font-bold"
                                                    style={{ fontFamily: "var(--font-cormorant)" }}
                                                >
                                                    {category.label}
                                                </span>
                                                <span className="text-xl leading-none">
                                                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                                                </span>
                                            </button>

                                            {/* Menu Items */}
                                            {isOpen && (
                                                <div className="pb-3">
                                                    {category.items.length > 0 ? (
                                                        category.items.map((item) => (
                                                            <div
                                                                key={item.id}
                                                                className="flex items-center justify-between py-3 border-b border-primary"
                                                            >
                                                                <span className="text-[16px] text-primary"
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: item.name || "",
                                                                    }}>
                                                                    {/* {item.name} */}
                                                                </span>
                                                                <span className="text-[16px] text-primary font-medium">
                                                                    Rs {item.price}
                                                                </span>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <div className="col-span-full">
                                                            <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
                                                                No Menu Items Available
                                                            </div>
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
            <ContactSection />
        </div>
    );
};

export default MenuPage;