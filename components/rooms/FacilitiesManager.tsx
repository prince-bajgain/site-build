"use client";

import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Layers, ListChecks, Pencil, Plus, Search, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  createRoomFacilityCategory,
  deleteRoomFacilityCategory,
  getRoomFacilityCategories,
  updateRoomFacilityCategory,
  type RoomFacilityCategory,
} from "@/services/client/website-builder/rooms/room-facility-category.api";
import {
  createRoomFacilityItem,
  deleteRoomFacilityItem,
  getRoomFacilityItems,
  updateRoomFacilityItem,
  type RoomFacilityItemApiItem,
} from "@/services/client/website-builder/rooms/room-facility-item.api";
import {
  createRoomFloor,
  deleteRoomFloor,
  getRoomFloors,
  updateRoomFloor,
  type RoomFloorApiItem,
} from "@/services/client/website-builder/rooms/room-floor.api";

type FacilitiesTab = "categories" | "items" | "floors";

type CategoryFormState = {
  id: number | null;
  name: string;
};

type ItemFormState = {
  id: number | null;
  name: string;
  categoryId: string;
};

type FloorFormState = {
  id: number | null;
  name: string;
};

type DeleteTarget =
  | { type: "category"; id: number; name: string }
  | { type: "item"; id: number; name: string }
  | { type: "floor"; id: number; name: string };

const emptyCategoryForm: CategoryFormState = { id: null, name: "" };
const emptyItemForm: ItemFormState = { id: null, name: "", categoryId: "" };
const emptyFloorForm: FloorFormState = { id: null, name: "" };

function CategoryFormDialog({
  open,
  initialValue,
  isSaving,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  initialValue: CategoryFormState;
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: CategoryFormState) => Promise<void>;
}) {
  const [name, setName] = useState(initialValue.name);
  const isEditMode = initialValue.id !== null;

  useEffect(() => {
    if (open) {
      setName(initialValue.name);
    }
  }, [open, initialValue]);

  const handleSubmit = async () => {
    const trimmed = name.trim();

    if (!trimmed) {
      toast.error("Category name is required");
      return;
    }

    await onSubmit({ id: initialValue.id, name: trimmed });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-none">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">
            {isEditMode ? "Edit Category" : "Add Category"}
          </DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the facility category name." : "Create a new facility category to group items under."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <Label htmlFor="category-name">Category Name</Label>
          <Input
            id="category-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Bathroom, Connectivity, Comfort"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                void handleSubmit();
              }
            }}
            autoFocus
          />
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={() => void handleSubmit()} disabled={isSaving} className="bg-primary-6 text-white hover:bg-primary-7">
            {isSaving ? "Saving..." : isEditMode ? "Update Category" : "Add Category"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ItemFormDialog({
  open,
  initialValue,
  categories,
  isSaving,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  initialValue: ItemFormState;
  categories: RoomFacilityCategory[];
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: ItemFormState) => Promise<void>;
}) {
  const [name, setName] = useState(initialValue.name);
  const [categoryId, setCategoryId] = useState(initialValue.categoryId);
  const isEditMode = initialValue.id !== null;

  useEffect(() => {
    if (open) {
      setName(initialValue.name);
      setCategoryId(initialValue.categoryId);
    }
  }, [open, initialValue]);

  const handleSubmit = async () => {
    const trimmed = name.trim();

    if (!trimmed) {
      toast.error("Item name is required");
      return;
    }

    if (!categoryId) {
      toast.error("Please select a category");
      return;
    }

    await onSubmit({ id: initialValue.id, name: trimmed, categoryId });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-none">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">
            {isEditMode ? "Edit Facility Item" : "Add Facility Item"}
          </DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the facility item details." : "Create a new facility item under a category."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="item-name">Item Name</Label>
            <Input
              id="item-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Hair Dryer, Free Wi-Fi, Air Conditioning"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={categoryId} onValueChange={setCategoryId}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={String(category.id)}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {categories.length === 0 && (
              <p className="text-xs text-muted-foreground">Create a category first before adding items.</p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={isSaving || categories.length === 0}
            className="bg-primary-6 text-white hover:bg-primary-7"
          >
            {isSaving ? "Saving..." : isEditMode ? "Update Item" : "Add Item"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FloorFormDialog({
  open,
  initialValue,
  isSaving,
  onOpenChange,
  onSubmit,
}: {
  open: boolean;
  initialValue: FloorFormState;
  isSaving: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: FloorFormState) => Promise<void>;
}) {
  const [name, setName] = useState(initialValue.name);
  const isEditMode = initialValue.id !== null;

  useEffect(() => {
    if (open) {
      setName(initialValue.name);
    }
  }, [open, initialValue]);

  const handleSubmit = async () => {
    const trimmed = name.trim();

    if (!trimmed) {
      toast.error("Floor name is required");
      return;
    }

    await onSubmit({ id: initialValue.id, name: trimmed });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-none">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">
            {isEditMode ? "Edit Floor" : "Add Floor"}
          </DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the floor name." : "Create a new floor that rooms can be assigned to."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <Label htmlFor="floor-name">Floor Name</Label>
          <Input
            id="floor-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Ground Floor, First Floor"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                void handleSubmit();
              }
            }}
            autoFocus
          />
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={() => void handleSubmit()} disabled={isSaving} className="bg-primary-6 text-white hover:bg-primary-7">
            {isSaving ? "Saving..." : isEditMode ? "Update Floor" : "Add Floor"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

const facilitiesKeys = {
  categories: ["room-facility-categories"] as const,
  items: ["room-facility-items"] as const,
  floors: ["room-floors"] as const,
};

export default function FacilitiesManager() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<FacilitiesTab>("categories");

  const [categorySearch, setCategorySearch] = useState("");
  const [itemSearch, setItemSearch] = useState("");
  const [itemCategoryFilter, setItemCategoryFilter] = useState("all");
  const [floorSearch, setFloorSearch] = useState("");

  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [categoryFormValue, setCategoryFormValue] = useState<CategoryFormState>(emptyCategoryForm);

  const [itemDialogOpen, setItemDialogOpen] = useState(false);
  const [itemFormValue, setItemFormValue] = useState<ItemFormState>(emptyItemForm);

  const [floorDialogOpen, setFloorDialogOpen] = useState(false);
  const [floorFormValue, setFloorFormValue] = useState<FloorFormState>(emptyFloorForm);

  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);

  // Queries

  const {
    data: categories = [],
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useQuery({
    queryKey: facilitiesKeys.categories,
    queryFn: getRoomFacilityCategories,
  });

  const {
    data: items = [],
    isLoading: isItemsLoading,
    isError: isItemsError,
  } = useQuery({
    queryKey: facilitiesKeys.items,
    queryFn: getRoomFacilityItems,
  });

  const {
    data: floors = [],
    isLoading: isFloorsLoading,
    isError: isFloorsError,
  } = useQuery({
    queryKey: facilitiesKeys.floors,
    queryFn: getRoomFloors,
  });

  const isInitialLoading = isCategoriesLoading || isItemsLoading || isFloorsLoading;
  const isLoadError = isCategoriesError || isItemsError || isFloorsError;

  // Mutations - Category

  const createCategoryMutation = useMutation({
    mutationFn: createRoomFacilityCategory,
    onSuccess: () => {
      toast.success("Category created successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.categories });
      setCategoryDialogOpen(false);
    },
    onError: (error) => {
      console.error("Failed to save category:", error);
      toast.error("Failed to save category");
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) => updateRoomFacilityCategory(id, { name }),
    onSuccess: () => {
      toast.success("Category updated successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.categories });
      setCategoryDialogOpen(false);
    },
    onError: (error) => {
      console.error("Failed to save category:", error);
      toast.error("Failed to save category");
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: deleteRoomFacilityCategory,
    onSuccess: () => {
      toast.success("Category deleted successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.categories });
      setDeleteTarget(null);
    },
    onError: (error) => {
      console.error("Failed to delete:", error);
      toast.error("Failed to delete category");
    },
  });

  // Mutations - Item

  const createItemMutation = useMutation({
    mutationFn: createRoomFacilityItem,
    onSuccess: () => {
      toast.success("Facility item created successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.items });
      setItemDialogOpen(false);
    },
    onError: (error) => {
      console.error("Failed to save facility item:", error);
      toast.error("Failed to save facility item");
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: ({ id, name, category }: { id: number; name: string; category: number }) =>
      updateRoomFacilityItem(id, { name, category }),
    onSuccess: () => {
      toast.success("Facility item updated successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.items });
      setItemDialogOpen(false);
    },
    onError: (error) => {
      console.error("Failed to save facility item:", error);
      toast.error("Failed to save facility item");
    },
  });

  const deleteItemMutation = useMutation({
    mutationFn: deleteRoomFacilityItem,
    onSuccess: () => {
      toast.success("Facility item deleted successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.items });
      setDeleteTarget(null);
    },
    onError: (error) => {
      console.error("Failed to delete:", error);
      toast.error("Failed to delete facility item");
    },
  });

  // Mutations - Floor

  const createFloorMutation = useMutation({
    mutationFn: createRoomFloor,
    onSuccess: () => {
      toast.success("Floor created successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.floors });
      setFloorDialogOpen(false);
    },
    onError: (error: any) => {
      console.error("Failed to save floor:", error);
      toast.error(error.response.data.name[0] || "Failed to save floor");
    },
  });

  const updateFloorMutation = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) => updateRoomFloor(id, { name }),
    onSuccess: () => {
      toast.success("Floor updated successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.floors });
      setFloorDialogOpen(false);
    },
    onError: (error) => {
      console.error("Failed to save floor:", error);
      toast.error("Failed to save floor");
    },
  });

  const deleteFloorMutation = useMutation({
    mutationFn: deleteRoomFloor,
    onSuccess: () => {
      toast.success("Floor deleted successfully");
      queryClient.invalidateQueries({ queryKey: facilitiesKeys.floors });
      setDeleteTarget(null);
    },
    onError: (error) => {
      console.error("Failed to delete:", error);
      toast.error("Failed to delete floor");
    },
  });

  const isSaving =
    createCategoryMutation.isPending ||
    updateCategoryMutation.isPending ||
    deleteCategoryMutation.isPending ||
    createItemMutation.isPending ||
    updateItemMutation.isPending ||
    deleteItemMutation.isPending ||
    createFloorMutation.isPending ||
    updateFloorMutation.isPending ||
    deleteFloorMutation.isPending;

  const categoryMap = useMemo(() => new Map(categories.map((category) => [category.id, category])), [categories]);

  const itemCountByCategory = useMemo(() => {
    const counts = new Map<number, number>();
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, [items]);

  const filteredCategories = useMemo(() => {
    const query = categorySearch.trim().toLowerCase();
    return categories.filter((category) => query === "" || category.name.toLowerCase().includes(query));
  }, [categories, categorySearch]);

  const filteredItems = useMemo(() => {
    const query = itemSearch.trim().toLowerCase();
    return items.filter((item) => {
      const searchMatch = query === "" || item.name.toLowerCase().includes(query);
      const categoryMatch = itemCategoryFilter === "all" || String(item.category) === itemCategoryFilter;
      return searchMatch && categoryMatch;
    });
  }, [items, itemSearch, itemCategoryFilter]);

  const filteredFloors = useMemo(() => {
    const query = floorSearch.trim().toLowerCase();
    return floors.filter((floor) => query === "" || floor.name.toLowerCase().includes(query));
  }, [floors, floorSearch]);

  // Category CRUD

  const openAddCategory = () => {
    setCategoryFormValue(emptyCategoryForm);
    setCategoryDialogOpen(true);
  };

  const openEditCategory = (category: RoomFacilityCategory) => {
    setCategoryFormValue({ id: category.id, name: category.name });
    setCategoryDialogOpen(true);
  };

  const handleCategorySubmit = async (values: CategoryFormState) => {
    try {
      if (values.id !== null) {
        await updateCategoryMutation.mutateAsync({ id: values.id, name: values.name });
      } else {
        await createCategoryMutation.mutateAsync({ name: values.name });
      }
    } catch {
      // Error feedback is handled by the mutation's onError callback.
    }
  };

  // Item CRUD

  const openAddItem = () => {
    setItemFormValue({
      ...emptyItemForm,
      categoryId: itemCategoryFilter !== "all" ? itemCategoryFilter : "",
    });
    setItemDialogOpen(true);
  };

  const openEditItem = (item: RoomFacilityItemApiItem) => {
    setItemFormValue({ id: item.id, name: item.name, categoryId: String(item.category) });
    setItemDialogOpen(true);
  };

  const handleItemSubmit = async (values: ItemFormState) => {
    const category = Number(values.categoryId);

    try {
      if (values.id !== null) {
        await updateItemMutation.mutateAsync({ id: values.id, name: values.name, category });
      } else {
        await createItemMutation.mutateAsync({ name: values.name, category });
      }
    } catch {
      // Error feedback is handled by the mutation's onError callback.
    }
  };

  // Floor CRUD

  const openAddFloor = () => {
    setFloorFormValue(emptyFloorForm);
    setFloorDialogOpen(true);
  };

  const openEditFloor = (floor: RoomFloorApiItem) => {
    setFloorFormValue({ id: floor.id, name: floor.name });
    setFloorDialogOpen(true);
  };

  const handleFloorSubmit = async (values: FloorFormState) => {
    try {
      if (values.id !== null) {
        await updateFloorMutation.mutateAsync({ id: values.id, name: values.name });
      } else {
        await createFloorMutation.mutateAsync({ name: values.name });
      }
    } catch {
      // Error feedback is handled by the mutation's onError callback.
    }
  };

  // Delete (shared)

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      if (deleteTarget.type === "category") {
        await deleteCategoryMutation.mutateAsync(deleteTarget.id);
      } else if (deleteTarget.type === "item") {
        await deleteItemMutation.mutateAsync(deleteTarget.id);
      } else {
        await deleteFloorMutation.mutateAsync(deleteTarget.id);
      }
    } catch {
      // Error feedback is handled by the relevant mutation's onError callback.
    }
  };

  if (isInitialLoading) {
    return (
      <div className="rounded-none border border-border bg-background p-6 text-sm text-muted-foreground">
        Loading facilities...
      </div>
    );
  }

  if (isLoadError) {
    return (
      <div className="rounded-none border border-border bg-background p-6 text-sm text-destructive">
        Failed to load facilities. Please try refreshing the page.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 border-b border-border px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Facilities & Floors</h2>
          <p className="text-sm text-muted-foreground">Manage facility categories, the items rooms can offer and floors.</p>
        </div>

        {activeTab === "categories" ? (
          <Button onClick={openAddCategory} className="gap-2 bg-primary-6 text-white hover:bg-primary-7">
            <Plus className="size-4" />
            Add Category
          </Button>
        ) : activeTab === "items" ? (
          <Button onClick={openAddItem} className="gap-2 bg-primary-6 text-white hover:bg-primary-7" disabled={categories.length === 0}>
            <Plus className="size-4" />
            Add Item
          </Button>
        ) : (
          <Button onClick={openAddFloor} className="gap-2 bg-primary-6 text-white hover:bg-primary-7">
            <Plus className="size-4" />
            Add Floor
          </Button>
        )}
      </div>

      <div className="grid gap-3 px-5 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-none border border-border bg-background p-4">
          <div className="flex size-10 items-center justify-center rounded-none bg-primary-6/10 text-primary-6">
            <Tag className="size-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Categories</p>
            <p className="text-2xl font-semibold text-foreground">{categories.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-none border border-border bg-background p-4">
          <div className="flex size-10 items-center justify-center rounded-none bg-primary-6/10 text-primary-6">
            <ListChecks className="size-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Facility Items</p>
            <p className="text-2xl font-semibold text-foreground">{items.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-none border border-border bg-background p-4">
          <div className="flex size-10 items-center justify-center rounded-none bg-primary-6/10 text-primary-6">
            <Building2 className="size-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Floors</p>
            <p className="text-2xl font-semibold text-foreground">{floors.length}</p>
          </div>
        </div>
      </div>

      <div className="px-5">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as FacilitiesTab)}>
          <TabsList>
            <TabsTrigger value="categories" className="gap-2">
              <Tag className="size-4" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="items" className="gap-2">
              <Layers className="size-4" />
              Items
            </TabsTrigger>
            <TabsTrigger value="floors" className="gap-2">
              <Building2 className="size-4" />
              Floors
            </TabsTrigger>
          </TabsList>

          {/* Categories Tab */}
          <TabsContent value="categories" className="space-y-4 pt-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={categorySearch}
                onChange={(event) => setCategorySearch(event.target.value)}
                placeholder="Search categories"
                className="pl-9"
              />
            </div>

            <p className="text-sm text-muted-foreground">{filteredCategories.length} categories found</p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCategories.map((category) => (
                <div key={category.id} className="flex items-center justify-between gap-3 rounded-none border border-border bg-background p-4">
                  <div className="min-w-0">
                    <h4 className="truncate text-base font-medium text-foreground">{category.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      {itemCountByCategory.get(category.id) ?? 0} item{(itemCountByCategory.get(category.id) ?? 0) === 1 ? "" : "s"}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <Button type="button" variant="outline" size="icon" onClick={() => openEditCategory(category)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setDeleteTarget({ type: "category", id: category.id, name: category.name })}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}

              {filteredCategories.length === 0 && (
                <div className="col-span-full rounded-none border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                  No categories found.
                </div>
              )}
            </div>
          </TabsContent>

          {/* Items Tab */}
          <TabsContent value="items" className="space-y-4 pt-4">
            <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={itemSearch}
                  onChange={(event) => setItemSearch(event.target.value)}
                  placeholder="Search facility items"
                  className="pl-9"
                />
              </div>

              <Select value={itemCategoryFilter} onValueChange={setItemCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={String(category.id)}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <p className="text-sm text-muted-foreground">{filteredItems.length} items found</p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 rounded-none border border-border bg-background p-4">
                  <div className="min-w-0">
                    <h4 className="truncate text-base font-medium text-foreground">{item.name}</h4>
                    <p className="truncate text-xs text-muted-foreground">
                      {categoryMap.get(item.category)?.name ?? "Uncategorized"}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <Button type="button" variant="outline" size="icon" onClick={() => openEditItem(item)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setDeleteTarget({ type: "item", id: item.id, name: item.name })}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}

              {filteredItems.length === 0 && (
                <div className="col-span-full rounded-none border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                  No facility items found.
                </div>
              )}
            </div>
          </TabsContent>

          {/* Floors Tab */}
          <TabsContent value="floors" className="space-y-4 pt-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={floorSearch}
                onChange={(event) => setFloorSearch(event.target.value)}
                placeholder="Search floors"
                className="pl-9"
              />
            </div>

            <p className="text-sm text-muted-foreground">{filteredFloors.length} floors found</p>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFloors.map((floor) => (
                <div key={floor.id} className="flex items-center justify-between gap-3 rounded-none border border-border bg-background p-4">
                  <div className="min-w-0">
                    <h4 className="truncate text-base font-medium text-foreground">{floor.name}</h4>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <Button type="button" variant="outline" size="icon" onClick={() => openEditFloor(floor)}>
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setDeleteTarget({ type: "floor", id: floor.id, name: floor.name })}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              ))}

              {filteredFloors.length === 0 && (
                <div className="col-span-full rounded-none border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                  No floors found.
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <CategoryFormDialog
        open={categoryDialogOpen}
        initialValue={categoryFormValue}
        isSaving={isSaving}
        onOpenChange={setCategoryDialogOpen}
        onSubmit={handleCategorySubmit}
      />

      <ItemFormDialog
        open={itemDialogOpen}
        initialValue={itemFormValue}
        categories={categories}
        isSaving={isSaving}
        onOpenChange={setItemDialogOpen}
        onSubmit={handleItemSubmit}
      />

      <FloorFormDialog
        open={floorDialogOpen}
        initialValue={floorFormValue}
        isSaving={isSaving}
        onOpenChange={setFloorDialogOpen}
        onSubmit={handleFloorSubmit}
      />

      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent className="max-w-md rounded-none">
          <DialogHeader>
            <DialogTitle>
              Delete {deleteTarget?.type === "category" ? "Category" : deleteTarget?.type === "item" ? "Facility Item" : "Floor"}
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{deleteTarget?.name}</strong>?
              {deleteTarget?.type === "category"
                ? " This will not automatically remove items already assigned to this category on the server."
                : deleteTarget?.type === "floor"
                  ? " Rooms currently assigned to this floor may be affected."
                  : ""}{" "}
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={isSaving}>
              Cancel
            </Button>
            <Button className="bg-red-600 text-white hover:bg-red-700" onClick={() => void confirmDelete()} disabled={isSaving}>
              {isSaving ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}