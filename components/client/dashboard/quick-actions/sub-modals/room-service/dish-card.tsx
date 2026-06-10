"use client"

import { Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

import type { RoomServiceCategory } from "./service-tabbar"

export type RoomServiceDish = {
  id: string | number
  name: string
  price: number
  category: RoomServiceCategory
  isVeg: boolean
}

type RoomServiceDishCardProps = {
  dish: RoomServiceDish
  quantity: number
  onAdd: (dishId: string | number) => void
  onDecrease: (dishId: string | number) => void
  onIncrease: (dishId: string | number) => void
}

export function RoomServiceDishCard({
  dish,
  quantity,
  onAdd,
  onDecrease,
  onIncrease,
}: RoomServiceDishCardProps) {
  return (
    <div className="space-y-2 border border-border p-2.5">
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
            onClick={() => onDecrease(dish.id)}
            aria-label={`Reduce quantity of ${dish.name}`}
          >
            <Minus className="size-3" />
          </button>
          <span className="text-sm font-medium">{quantity}</span>
          <button
            type="button"
            className="inline-flex size-5 items-center justify-center"
            onClick={() => onIncrease(dish.id)}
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
          onClick={() => onAdd(dish.id)}
        >
          Add
        </Button>
      )}
    </div>
  )
}
