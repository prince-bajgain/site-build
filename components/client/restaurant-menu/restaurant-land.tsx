"use client";
import { menuMetrics } from "@/lib/client/restro/restro.data";
import { useMemo, useState } from "react";
import type { RestaurantMenuItem } from "@/services/client/website-builder/restro-menu.api";
import { useRestaurantMenuItems } from "@/hooks/client/website-builder/use-restaurant-menu-items";
import MenuAddModal from "@/components/website-builder/modals/restro-modal/menu-modal";
import CategoryModal from "@/components/website-builder/modals/restro-modal/category-modal";
import { ConfirmDeleteDialog } from "@/components/super-admin/super-admin-delete";

import { RestaurantTopBar } from "./restaurant-tob-bar";
import { RestroStatCards } from "./restro-stats";
import { MenuPanel } from "./restro-panel";

export function RestaurantLandPageContent() {
  const { items, categories, stats, isLoading, addMenuItem, updateMenuItem, removeMenuItem, toggleItemVisibility, getCategoryName } =
    useRestaurantMenuItems(true);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [vegFilter, setVegFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [menuModalMode, setMenuModalMode] = useState<"add" | "view" | "edit">(
    "add",
  );
  const [selectedItem, setSelectedItem] = useState<RestaurantMenuItem | null>(
    null,
  );
  const [deleteItemId, setDeleteItemId] = useState<number | null>(null);
  const [deleteItemName, setDeleteItemName] = useState("");

  const rows = useMemo(
    () =>
      items.map((item) => ({
        id: String(item.id),
        dishName: item.name,
        price: `Rs ${item.price}`,
        types: item.type,
        available: item.is_visible,
        category: getCategoryName(item.category),
      })),
    [items, getCategoryName],
  );

  const openViewModal = (id: string) => {
    const item = items.find((entry) => entry.id === Number(id));
    if (!item) return;

    setSelectedItem(item);
    setMenuModalMode("view");
    setMenuModalOpen(true);
  };

  const openEditModal = (id: string) => {
    const item = items.find((entry) => entry.id === Number(id));
    if (!item) return;

    setSelectedItem(item);
    setMenuModalMode("edit");
    setMenuModalOpen(true);
  };

  const openDeleteDialog = (id: string) => {
    const item = items.find((entry) => entry.id === Number(id));
    if (!item) return;

    setDeleteItemId(item.id);
    setDeleteItemName(item.name);
  };

  const confirmDelete = async () => {
    if (deleteItemId === null) return;

    await removeMenuItem(deleteItemId);
    setDeleteItemId(null);
    setDeleteItemName("");
  };

  const handleAddValue = async (newValues: { name: string; price: number; type: string; category: number }) => {
    try {
      await addMenuItem(newValues);
    } catch (error) {
      console.error("Failed to add menu item:", error);
    }
  };

  const handleUpdateValue = async (id: number, values: { name: string; price: number; type: string; category: number }) => {
    try {
      await updateMenuItem(id, values);
    } catch (error) {
      console.error("Failed to update menu item:", error);
    }
  };

  const handleToggleVisibility = async (idStr: string) => {
    const id = parseInt(idStr, 10);
    const item = items.find((i) => i.id === id);
    if (item) {
      try {
        await toggleItemVisibility(id, !item.is_visible);
      } catch (error) {
        console.error("Failed to toggle visibility:", error);
      }
    }
  };

  const dynamicMetrics = useMemo(() => {
    if (!stats) return menuMetrics;
    const items = [...menuMetrics];
    if (items.length > 0) items[0] = { ...items[0], value: stats.total_categories.toString() };
    if (items.length > 1) items[1] = { ...items[1], value: stats.total_items.toString() };
    if (items.length > 2) items[2] = { ...items[2], value: stats.veg_items.toString() };
    if (items.length > 3) items[3] = { ...items[3], value: stats.non_veg_items.toString() };
    return items;
  }, [stats]);

  return (
    <section className="space-y-4">
      <RestaurantTopBar />
      <RestroStatCards metrics={dynamicMetrics} />
      {isLoading ? (
        <div className="rounded-none border border-border bg-background px-6 py-8 text-sm text-neutral-6">
          Loading menu items...
        </div>
      ) : (
        <MenuPanel
          rows={rows}
          categories={categories.map((category) => category.name)}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          vegFilter={vegFilter}
          onVegFilterChange={setVegFilter}
          onAddCategory={() => setCategoryModalOpen(true)}
          onAddDish={() => {
            setSelectedItem(null);
            setMenuModalMode("add");
            setMenuModalOpen(true);
          }}
          onViewDetails={openViewModal}
          onEditDetails={openEditModal}
          onDeleteDetails={openDeleteDialog}
          onToggleVisibility={handleToggleVisibility}
        />
      )}

      <MenuAddModal
        open={menuModalOpen}
        onOpenChange={setMenuModalOpen}
        mode={menuModalMode}
        value={
          selectedItem
            ? {
                id: selectedItem.id,
                name: selectedItem.name,
                price: selectedItem.price,
                type: selectedItem.type,
                category: selectedItem.category,
                is_visible: selectedItem.is_visible,
              }
            : undefined
        }
        onAdd={handleAddValue}
        onUpdate={handleUpdateValue}
      />

      <CategoryModal
        open={categoryModalOpen}
        onOpenChange={setCategoryModalOpen}
      />

      <ConfirmDeleteDialog
        open={deleteItemId !== null}
        itemName={deleteItemName || "this dish"}
        onClose={() => {
          setDeleteItemId(null);
          setDeleteItemName("");
        }}
        onConfirm={() => {
          void confirmDelete();
        }}
      />
    </section>
  );
}
