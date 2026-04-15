"use client"

import { useMemo, useState } from "react"
import { Minus, Plus, Search, Trash2 } from "lucide-react"

import { showAppToast } from "@/components/common/toaster"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

import { RoomServiceTabBar, type RoomServiceCategory } from "../room-service-tabbar"

type RoomServiceModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type Dish = {
  id: string
  name: string
  price: number
  category: RoomServiceCategory
  isVeg: boolean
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

const dishes: Dish[] = [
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

export function RoomServiceModal({ open, onOpenChange }: RoomServiceModalProps) {
  const [searchText, setSearchText] = useState("")
  const [activeCategory, setActiveCategory] = useState<RoomServiceCategory>("breakfast")
  const [vegOnly, setVegOnly] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems)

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
      .filter((entry): entry is Dish & { quantity: number } => Boolean(entry))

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
    <Dialog open={open} onOpenChange={handleModalOpenChange}>
      <DialogContent
        className="max-w-[calc(100%-1rem)] gap-0 overflow-hidden rounded-none p-0 sm:max-w-6xl"
        showCloseButton
      >
        <DialogHeader className="border-b border-border px-4 py-3">
          <DialogTitle className="text-2xl font-semibold text-foreground">Room Service</DialogTitle>
          <DialogDescription className="sr-only">Select dishes and place a room service order.</DialogDescription>
        </DialogHeader>

        <div className="grid h-[78vh] grid-cols-1 md:grid-cols-[minmax(0,1.85fr)_360px]">
          <div className="border-r border-border p-3">
            <div className="mb-3 flex items-center justify-between gap-3">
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

            <div className="mb-3">
              <RoomServiceTabBar
                tabs={dishCategories}
                activeTab={activeCategory}
                onTabChange={setActiveCategory}
                vegOnly={vegOnly}
                onVegOnlyChange={setVegOnly}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
              {filteredDishes.map((dish) => {
                const quantity = getDishQuantity(dish.id)

                return (
                  <div key={dish.id} className="space-y-2 border border-border p-2.5">
                    <div className="space-y-0.5">
                      <p className="text-xs text-neutral-8">
                        <span className={dish.isVeg ? "text-success-9" : "text-danger-7"}>▣</span> {dish.name}
                      </p>
                      <p className="text-[22px] leading-none font-semibold text-primary-7">Rs {dish.price}</p>
                    </div>

                    {quantity > 0 ? (
                      <div className="flex h-9 items-center justify-between bg-primary-7 px-2 text-white">
                        <button
                          type="button"
                          className="inline-flex size-5 items-center justify-center"
                          onClick={() => updateCartQuantity(dish.id, quantity - 1)}
                          aria-label={`Reduce quantity of ${dish.name}`}
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="text-sm font-medium">{quantity}</span>
                        <button
                          type="button"
                          className="inline-flex size-5 items-center justify-center"
                          onClick={() => updateCartQuantity(dish.id, quantity + 1)}
                          aria-label={`Increase quantity of ${dish.name}`}
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        className="h-9 w-full rounded-none border-primary-4 text-sm text-primary-7 hover:bg-primary-1"
                        onClick={() => addDishToCart(dish.id)}
                      >
                        Add
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex h-full flex-col border-l border-border bg-white p-3">
            <div className="mb-2 flex items-center justify-between">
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

            <div className="flex min-h-0 flex-1 flex-col border border-border bg-white">
              <div className="divide-y divide-border">
                {cartSummary.items.length === 0 ? (
                  <p className="px-3 py-3 text-sm text-muted-foreground">No items in cart.</p>
                ) : (
                  cartSummary.items.map((item) => (
                    <div key={item.id} className="flex items-start justify-between gap-3 px-3 py-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-neutral-8">
                          <span className={item.isVeg ? "text-success-9" : "text-danger-7"}>▣</span> {item.name}
                        </p>
                        <p className="mt-0.5 text-[22px] leading-none font-semibold text-primary-7">Rs {item.price}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex h-9 items-center bg-primary-7 px-2 text-white">
                          <button
                            type="button"
                            className="inline-flex size-5 items-center justify-center"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            aria-label={`Reduce quantity of ${item.name}`}
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            className="inline-flex size-5 items-center justify-center"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          className="inline-flex size-7 items-center justify-center text-danger-7"
                          onClick={() => updateCartQuantity(item.id, 0)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-auto border-t border-border bg-muted/40">
                <div className="flex items-center justify-between px-3 py-2 text-sm">
                  <span className="font-medium text-neutral-9">Total</span>
                  <span className="font-semibold text-neutral-9">Rs {cartSummary.totalAmount}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 px-2 pb-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-9 rounded-none"
                    onClick={() => handleModalOpenChange(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    className="h-9 rounded-none bg-primary-7 text-white hover:bg-primary-8"
                    onClick={handleConfirmOrder}
                  >
                    Confirm Order
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
