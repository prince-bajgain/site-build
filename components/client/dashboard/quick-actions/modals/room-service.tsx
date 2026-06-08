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
import { useQueryClient, useQuery } from "@tanstack/react-query"

type RoomServiceModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialBookingId?: string | null
}

type CartItem = {
  dishId: string
  quantity: number
}

const dishCategories: { id: RoomServiceCategory; label: string; count?: number }[] = [
  { id: "breakfast", label: "BreakFast", count: 10 },
  { id: "lunch", label: "Lunch" },
  { id: "dinner", label: "Dinner" },
  { id: "desserts", label: "Deserts" },
  { id: "beverages", label: "Beverages" },
]

const dishes: RoomServiceDish[] = [
  { id: "dal-bhat", name: "Dal Bhat", price: 160, category: "breakfast", isVeg: true },
  { id: "chicken-thali", name: "Chicken Thali", price: 220, category: "breakfast", isVeg: false },
  { id: "veg-fried-rice", name: "Veg Fried Rice", price: 140, category: "lunch", isVeg: true },
  { id: "chow-mein", name: "Chow Mein", price: 120, category: "lunch", isVeg: true },
  { id: "grilled-salmon", name: "Grilled Salmon", price: 380, category: "dinner", isVeg: false },
  { id: "caesar-salad", name: "Caesar Salad", price: 160, category: "dinner", isVeg: true },
]

const initialCartItems: CartItem[] = [
  { dishId: "chow-mein", quantity: 1 },
  { dishId: "chicken-thali", quantity: 1 },
]

export function RoomServiceModal({ open, onOpenChange,initialBookingId }: RoomServiceModalProps) {
  const [searchText, setSearchText] = useState("")
  const [activeCategory, setActiveCategory] = useState<RoomServiceCategory>("breakfast")
  const [vegOnly, setVegOnly] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems)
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
  const isLoading = isLoadingBookings || isLoadingRooms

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
    setActiveCategory("breakfast")
    setVegOnly(false)
    setCartItems(initialCartItems)
  }

  const handleModalOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      resetForm()
    }

    onOpenChange(nextOpen)
  }

  const addDishToCart = (dishId: string) => {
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

  const updateCartQuantity = (dishId: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.dishId !== dishId))
      return
    }

    setCartItems((prev) =>
      prev.map((item) => (item.dishId === dishId ? { ...item, quantity: nextQuantity } : item))
    )
  }

  const clearCart = () => setCartItems([])

  const handleConfirmOrder = () => {
    if (cartSummary.items.length === 0) {
      showAppToast({
        title: "Cart Empty",
        subtitle: "Please add at least one dish to confirm order",
      })
      return
    }

    handleModalOpenChange(false)
    showAppToast({
      title: "Order Confirmed",
      subtitle: `Room service order confirmed for Rs ${cartSummary.totalAmount}`,
    })
  }

  const getDishQuantity = (dishId: string) =>
    cartItems.find((entry) => entry.dishId === dishId)?.quantity ?? 0

  return (
    <QuickActionModalShell
      open={open}
      onOpenChange={handleModalOpenChange}
      title="Room Select"
      description="Select a room and place a room service order."
      selectLabel="Select room service order"
      selectedRoom={selectedBookingId}
      onSelectedRoomChange={setSelectedBookingId}
      roomOptions={roomOptions}
      roomSelectId={roomSelectId}
      selectPlaceholder={isLoading ? "Loading bookings..." : "Choose booking"}
    >
    {/* <Dialog open={open} onOpenChange={handleModalOpenChange}> */}
      <DialogContent
        className="max-w-[calc(100%-1rem)] gap-0 overflow-hidden rounded-none p-0 sm:max-w-6xl"
        showCloseButton
      >
        <DialogHeader className="border-b border-border px-4 py-3">
          <DialogTitle className="text-2xl font-semibold text-foreground">Room Service</DialogTitle>
          <DialogDescription className="sr-only">Select dishes and place a room service order.</DialogDescription>
        </DialogHeader>

        <div className="grid h-[78vh] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] md:grid-cols-[minmax(0,1.85fr)_360px]">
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
    </QuickActionModalShell>
  )
}
