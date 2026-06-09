"use client"

import { useEffect, useId, useMemo, useState } from "react"
import { Search, Trash2 } from "lucide-react"

import { showAppToast } from "@/components/common/toaster"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"

import {
  RoomServiceDishCard,
  type RoomServiceDish,
} from "../sub-modals/room-service/dish-card"
import { RoomServiceCartSidebar } from "../sub-modals/room-service/cart-sidebar"
import { RoomServiceTabBar, type RoomServiceCategory } from "../sub-modals/room-service/service-tabbar"
import { QuickActionModalShell } from "../quick-action-modal-shell"
import { useBookingTable } from "@/hooks/client/dashboard/useBookingTable"
import { getConfirmedBookings } from "@/services/client/dashboard/check-out.api"
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query"
import { getRestaurantCategories } from "@/services/client/website-builder/restro-category.api"
import { getRestaurantMenuItems } from "@/services/client/website-builder/restro-menu.api"
import { createRoomOrder } from "@/services/client/dashboard/room-service.api"

type RoomServiceModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialBookingId?: string | null
}

type CartItem = {
  dishId: string | number
  quantity: number
}

export function RoomServiceModal({ open, onOpenChange, initialBookingId }: RoomServiceModalProps) {
  const [searchText, setSearchText] = useState("")
  const [activeCategory, setActiveCategory] = useState<RoomServiceCategory>("")
  const [vegOnly, setVegOnly] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [selectedBookingId, setSelectedBookingId] = useState("")
  const roomSelectId = useId()
  const queryClient = useQueryClient()
  
  const { rows, isLoading: isLoadingBookings } = useBookingTable({
    enabled: open,
    statuses: ["confirmed"],
  })
  
  const { isLoading: isLoadingRooms } = useQuery({
    queryKey: ["client", "dashboard", "rooms"],
    queryFn: getConfirmedBookings,
    enabled: open,
  })

  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["client", "restaurant", "categories"],
    queryFn: getRestaurantCategories,
    enabled: open,
  })

  const { data: menuItems = [], isLoading: isLoadingMenuItems } = useQuery({
    queryKey: ["client", "restaurant", "menuItems"],
    queryFn: getRestaurantMenuItems,
    enabled: open,
  })

  const dishCategories = useMemo(() => {
    return categories.map(cat => ({ id: cat.id, label: cat.name }))
  }, [categories])

  const dishes: RoomServiceDish[] = useMemo(() => {
    return menuItems.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      isVeg: item.type === "veg"
    }))
  }, [menuItems])

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].id)
    }
  }, [categories, activeCategory])

  const isLoading = isLoadingBookings || isLoadingRooms || isLoadingCategories || isLoadingMenuItems

  useEffect(() => {
    if (!open) {
      setSelectedBookingId("")
      return
    }

    if (initialBookingId) {
      setSelectedBookingId(initialBookingId)
    }
  }, [initialBookingId, open])

  const roomOptions = useMemo(
    () =>
      rows.map((booking) => ({
        value: booking.id,
        label: `Room - ${booking.roomNo} · ${booking.guestName}`,
      })),
    [rows]
  )

  const selectedBooking = rows.find((booking) => booking.id === selectedBookingId) ?? null

  const filteredDishes = useMemo(() => {
    const query = searchText.trim().toLowerCase()

    return dishes.filter((dish) => {
      const matchesCategory = dish.category === activeCategory
      const matchesVeg = vegOnly ? dish.isVeg : true
      const matchesQuery = query.length > 0 ? dish.name.toLowerCase().includes(query) : true

      return matchesCategory && matchesVeg && matchesQuery
    })
  }, [activeCategory, searchText, vegOnly])

  const cartSummary = useMemo(() => {
    const items = cartItems
      .map((entry) => {
        const dish = dishes.find((item) => item.id === entry.dishId)

        if (!dish) {
          return null
        }

        return {
          ...dish,
          quantity: entry.quantity,
        }
      })
      .filter((entry): entry is RoomServiceDish & { quantity: number } => Boolean(entry))

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return { items, totalAmount }
  }, [cartItems])

  const resetForm = () => {
    setSearchText("")
    if (categories.length > 0) setActiveCategory(categories[0].id)
    setVegOnly(false)
    setCartItems([])
  }

  const handleModalOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      resetForm()
    }

    onOpenChange(nextOpen)
  }

  const addDishToCart = (dishId: string | number) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.dishId === dishId)

      if (existing) {
        return prev.map((item) =>
          item.dishId === dishId ? { ...item, quantity: item.quantity + 1 } : item
        )
      }

      return [...prev, { dishId, quantity: 1 }]
    })
  }

  const updateCartQuantity = (dishId: string | number, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.dishId !== dishId))
      return
    }

    setCartItems((prev) =>
      prev.map((item) => (item.dishId === dishId ? { ...item, quantity: nextQuantity } : item))
    )
  }

  const clearCart = () => setCartItems([])

  const orderMutation = useMutation({
    mutationFn: async () => {
      if (!selectedBooking) throw new Error("Select a booking first")
      
      const roomId = typeof selectedBooking.raw.room === 'object' && selectedBooking.raw.room !== null 
        ? selectedBooking.raw.room.id 
        : selectedBooking.raw.room;
        
      const menu_items = cartItems.flatMap(item => Array(item.quantity).fill(item.dishId))

      return createRoomOrder({
        room: Number(roomId),
        menu_items: menu_items as number[]
      })
    },
    onSuccess: () => {
      showAppToast({
        title: "Order Confirmed",
        subtitle: `Room service order confirmed for Rs ${cartSummary.totalAmount}`,
      })
      handleModalOpenChange(false)
    },
    onError: (error) => {
      showAppToast({
        title: "Order Failed",
        subtitle: error instanceof Error ? error.message : "Failed to place room service order",
      })
    }
  })

  const handleConfirmOrder = () => {
    if (!selectedBookingId) {
      showAppToast({ title: "Booking Required", subtitle: "Please select a booking first" })
      return
    }

    if (cartSummary.items.length === 0) {
      showAppToast({
        title: "Cart Empty",
        subtitle: "Please add at least one dish to confirm order",
      })
      return
    }

    orderMutation.mutate()
  }

  const getDishQuantity = (dishId: string | number) =>
    cartItems.find((entry) => entry.dishId === dishId)?.quantity ?? 0

  if (!selectedBooking) {
    return (
      <QuickActionModalShell
        open={open}
        onOpenChange={handleModalOpenChange}
        title="Room Service"
        description="Select a booking to place a room service order."
        selectLabel="Select Booking"
        selectedRoom={selectedBookingId}
        onSelectedRoomChange={setSelectedBookingId}
        roomOptions={roomOptions}
        roomSelectId={roomSelectId}
        selectPlaceholder={isLoading ? "Loading bookings..." : "Choose booking"}
      >
          <p className="text-sm text-muted-foreground">Please select a booking from the list above to view the menu.</p>
      </QuickActionModalShell>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleModalOpenChange}>
      <DialogContent
        className="max-w-[calc(100%-1rem)] gap-0 overflow-hidden rounded-none p-0 sm:max-w-6xl"
        showCloseButton
      >
        <DialogHeader className="border-b border-border px-4 py-3 flex flex-row items-center justify-between">
          <div>
            <DialogTitle className="text-2xl font-semibold text-foreground">Room Service</DialogTitle>
            <DialogDescription className="sr-only">Select dishes and place a room service order.</DialogDescription>
          </div>
          
          <div className="w-64 mr-8">
            <Select
              value={selectedBookingId || undefined}
              onValueChange={setSelectedBookingId}
              disabled={roomOptions.length === 0}
            >
              <SelectTrigger
                id={roomSelectId}
                className="h-9 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
              >
                <SelectValue placeholder={isLoading ? "Loading bookings..." : "Choose booking"} />
              </SelectTrigger>
              <SelectContent>
                {roomOptions.map((room) => (
                  <SelectItem key={room.value} value={room.value}>
                    {room.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </DialogHeader>

        <div className="grid h-[78vh] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[minmax(0,1.85fr)_360px] bg-background">
            <div className="col-span-full grid border-b border-border md:grid-cols-[minmax(0,1.85fr)_360px]">
              <div className="border-r border-border px-3 py-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-semibold text-neutral-9">Select Dishes</h3>

                  <div className="relative w-full max-w-80">
                    <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={searchText}
                      onChange={(event) => setSearchText(event.target.value)}
                      placeholder="Search Dish"
                      className="h-10 rounded-none pl-8"
                    />
                  </div>
                </div>
              </div>

              <div className="px-3 py-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-neutral-9">Cart Items</h3>

                  <button
                    type="button"
                    className="inline-flex h-7 items-center gap-1 rounded-none bg-danger-7 px-2.5 text-[11px] text-white"
                    onClick={clearCart}
                  >
                    <Trash2 className="size-3" />
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="border-r border-border p-2.5">
              <div className="-mx-2.5">
                <RoomServiceTabBar
                  tabs={dishCategories}
                  activeTab={activeCategory}
                  onTabChange={setActiveCategory}
                  vegOnly={vegOnly}
                  onVegOnlyChange={setVegOnly}
                />
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2 xl:grid-cols-4">
                {filteredDishes.map((dish) => {
                  const quantity = getDishQuantity(dish.id)

                  return (
                    <RoomServiceDishCard
                      key={dish.id}
                      dish={dish}
                      quantity={quantity}
                      onAdd={addDishToCart}
                      onDecrease={(dishId) => updateCartQuantity(dishId, getDishQuantity(dishId) - 1)}
                      onIncrease={(dishId) => updateCartQuantity(dishId, getDishQuantity(dishId) + 1)}
                    />
                  )
                })}
              </div>
            </div>

            <div className="h-full border-l border-border">
              <RoomServiceCartSidebar
                items={cartSummary.items}
                totalAmount={cartSummary.totalAmount}
                showHeader={false}
                onDecreaseQuantity={(dishId) => updateCartQuantity(dishId, getDishQuantity(dishId) - 1)}
                onIncreaseQuantity={(dishId) => updateCartQuantity(dishId, getDishQuantity(dishId) + 1)}
                onRemoveItem={(dishId) => updateCartQuantity(dishId, 0)}
                onClearCart={clearCart}
                onCancel={() => handleModalOpenChange(false)}
                onConfirmOrder={handleConfirmOrder}
              />
            </div>
          </div>
      </DialogContent>
    </Dialog>
  )
}
