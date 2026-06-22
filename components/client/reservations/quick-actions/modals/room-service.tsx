"use client";

import { useEffect, useMemo, useState } from "react";

import { Search, Trash2 } from "lucide-react";

import {
  useMutation,
  useQuery,
} from "@tanstack/react-query";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";

import { QuickActionModalShell } from "../quick-action-modal-shell";

import { useBookingTable } from "@/hooks/client/dashboard/useBookingTable";

import {
  RoomServiceDishCard,
  type RoomServiceDish,
} from "../sub-modals/room-service/dish-card";

import { RoomServiceCartSidebar } from "../sub-modals/room-service/cart-sidebar";

import {
  RoomServiceTabBar,
  type RoomServiceCategory,
} from "../sub-modals/room-service/service-tabbar";

import { getRestaurantCategories } from "@/services/client/website-builder/restro-category.api";
import { getRestaurantMenuItems } from "@/services/client/website-builder/restro-menu.api";

import { createRoomOrder } from "@/services/client/dashboard/room-service.api";

import { toast } from "sonner";

type RoomServiceModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialBookingId?: string | null;
};

type CartItem = {
  dishId: string | number;
  quantity: number;
};

export function RoomServiceModal({
  open,
  onOpenChange,
  initialBookingId,
}: RoomServiceModalProps) {
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<RoomServiceCategory>("");
  const [vegOnly, setVegOnly] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedBookingId, setSelectedBookingId] =
    useState("");

  const {
    rows,
    isLoading: isLoadingBookings,
  } = useBookingTable({
    enabled: open,
    statuses: ["confirmed"],
  });

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
  } = useQuery({
    queryKey: [
      "client",
      "restaurant",
      "categories",
    ],
    queryFn: getRestaurantCategories,
    enabled: open,
  });

  const {
    data: menuItems = [],
    isLoading: isLoadingMenuItems,
  } = useQuery({
    queryKey: [
      "client",
      "restaurant",
      "menuItems",
    ],
    queryFn: getRestaurantMenuItems,
    enabled: open,
  });

  const isLoading =
    isLoadingBookings ||
    isLoadingCategories ||
    isLoadingMenuItems;

  const dishCategories = useMemo(() => {
    return categories.map((cat) => ({
      id: cat.id,
      label: cat.name,
    }));
  }, [categories]);

  const dishes: RoomServiceDish[] = useMemo(() => {
    return menuItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      isVeg: item.type === "veg",
    }));
  }, [menuItems]);

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].id);
    }
  }, [categories, activeCategory]);

  useEffect(() => {
    if (!open) {
      setSelectedBookingId("");
      return;
    }

    if (initialBookingId) {
      setSelectedBookingId(initialBookingId);
    }
  }, [initialBookingId, open]);

  const bookingOptions = useMemo(
    () =>
      rows.map((booking) => ({
        value: booking.id,
        label: `Room ${booking.roomNo} • ${booking.guestName}`,
      })),
    [rows]
  );

  const selectedBooking =
    rows.find(
      (booking) =>
        booking.id === selectedBookingId
    ) ?? null;

  const filteredDishes = useMemo(() => {
    const query = searchText
      .trim()
      .toLowerCase();

    return dishes.filter((dish) => {
      const matchesCategory =
        dish.category === activeCategory;

      const matchesVeg = vegOnly
        ? dish.isVeg
        : true;

      const matchesQuery =
        query.length > 0
          ? dish.name
              .toLowerCase()
              .includes(query)
          : true;

      return (
        matchesCategory &&
        matchesVeg &&
        matchesQuery
      );
    });
  }, [
    dishes,
    activeCategory,
    searchText,
    vegOnly,
  ]);

  const cartSummary = useMemo(() => {
    const items = cartItems
      .map((entry) => {
        const dish = dishes.find(
          (item) =>
            item.id === entry.dishId
        );

        if (!dish) return null;

        return {
          ...dish,
          quantity: entry.quantity,
        };
      })
      .filter(
        (
          item
        ): item is RoomServiceDish & {
          quantity: number;
        } => Boolean(item)
      );

    const totalAmount = items.reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    );

    return {
      items,
      totalAmount,
    };
  }, [cartItems, dishes]);

  const resetForm = () => {
    setSearchText("");

    if (categories.length > 0) {
      setActiveCategory(categories[0].id);
    }

    setVegOnly(false);
    setCartItems([]);
    setSelectedBookingId("");
  };

  const handleModalOpenChange = (
    nextOpen: boolean
  ) => {
    if (!nextOpen) {
      resetForm();
    }

    onOpenChange(nextOpen);
  };

  const addDishToCart = (
    dishId: string | number
  ) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.dishId === dishId
      );

      if (existing) {
        return prev.map((item) =>
          item.dishId === dishId
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          dishId,
          quantity: 1,
        },
      ];
    });
  };

  const updateCartQuantity = (
    dishId: string | number,
    nextQuantity: number
  ) => {
    if (nextQuantity <= 0) {
      setCartItems((prev) =>
        prev.filter(
          (item) =>
            item.dishId !== dishId
        )
      );

      return;
    }

    setCartItems((prev) =>
      prev.map((item) =>
        item.dishId === dishId
          ? {
              ...item,
              quantity: nextQuantity,
            }
          : item
      )
    );
  };

  const clearCart = () =>
    setCartItems([]);

  const orderMutation = useMutation({
    mutationFn: async () => {
      if (!selectedBooking) {
        throw new Error(
          "Select a booking first"
        );
      }

      const roomId =
        typeof selectedBooking.raw.room ===
          "object" &&
        selectedBooking.raw.room
          ? selectedBooking.raw.room.id
          : selectedBooking.raw.room;

      const menu_items =
        cartItems.flatMap((item) =>
          Array(item.quantity).fill(
            item.dishId
          )
        );

      return createRoomOrder({
        room: Number(roomId),
        menu_items:
          menu_items as number[],
      });
    },

    onSuccess: () => {
      toast.success(
        `Room service order confirmed for Rs ${cartSummary.totalAmount}`
      );

      handleModalOpenChange(false);
    },

    onError: (error) => {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to place room service order"
      );
    },
  });

  const handleConfirmOrder = () => {
    if (!selectedBookingId) {
      toast.error(
        "Please select a booking first"
      );
      return;
    }

    if (
      cartSummary.items.length === 0
    ) {
      toast.error(
        "Please add at least one dish"
      );
      return;
    }

    orderMutation.mutate();
  };

  const getDishQuantity = (
    dishId: string | number
  ) =>
    cartItems.find(
      (entry) =>
        entry.dishId === dishId
    )?.quantity ?? 0;

  if (!selectedBooking) {
    return (
      <QuickActionModalShell
        open={open}
        onOpenChange={
          handleModalOpenChange
        }
        title="Room Service"
        description="Select a booking to place a room service order."
      >
        <div className="space-y-2">
          <label className="text-sm font-medium">
            Select Booking
          </label>

          <Select
            value={selectedBookingId}
            onValueChange={
              setSelectedBookingId
            }
            disabled={
              bookingOptions.length === 0
            }
          >
            <SelectTrigger className="rounded-none">
              <SelectValue
                placeholder={
                  isLoading
                    ? "Loading bookings..."
                    : "Choose booking"
                }
              />
            </SelectTrigger>

            <SelectContent>
              {bookingOptions.map(
                (booking) => (
                  <SelectItem
                    key={booking.value}
                    value={booking.value}
                  >
                    {booking.label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        <p className="text-sm text-muted-foreground">
          Please select a booking
          to view the menu.
        </p>
      </QuickActionModalShell>
    );
  }

  return (
    // KEEP YOUR EXISTING ROOM SERVICE DIALOG
    // ONLY CHANGE THE BOOKING SELECT INSIDE HEADER
    // TO USE selectedBookingId + bookingOptions
    // AS SHOWN ABOVE.
    <Dialog
      open={open}
      onOpenChange={
        handleModalOpenChange
      }
    >
      {/* Rest of your existing dialog remains unchanged */}
    </Dialog>
  );
}