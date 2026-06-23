"use client"

import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"

import { RoomServiceCartFoodCard, type RoomServiceCartFoodItem } from "./cart-food-card"

type RoomServiceCartSidebarProps = {
	items: RoomServiceCartFoodItem[]
	totalAmount: number
	showHeader?: boolean
	onDecreaseQuantity: (dishId: string | number) => void
	onIncreaseQuantity: (dishId: string | number) => void
	onRemoveItem: (dishId: string | number) => void
	onClearCart: () => void
	onCancel: () => void
	onConfirmOrder: () => void
}

export function RoomServiceCartSidebar({
	items,
	totalAmount,
	showHeader = true,
	onDecreaseQuantity,
	onIncreaseQuantity,
	onRemoveItem,
	onClearCart,
	onCancel,
	onConfirmOrder,
}: RoomServiceCartSidebarProps) {
	return (
		<div className="flex h-full flex-col bg-white p-3">
			{showHeader ? (
				<div className="mb-2 flex items-center justify-between">
					<h3 className="text-2xl font-semibold text-neutral-9">Cart Items</h3>

					<button
						type="button"
						className="inline-flex h-7 items-center gap-1 rounded-none bg-danger-7 px-2.5 text-[11px] text-white"
						onClick={onClearCart}
					>
						<Trash2 className="size-3" />
						Clear Cart
					</button>
				</div>
			) : null}

			<div className="flex min-h-0 flex-1 flex-col">
				<div className="flex-1 space-y-3 overflow-y-auto">
					{items.length === 0 ? (
						<p className="border border-border px-3 py-3 text-sm text-muted-foreground">No items in cart.</p>
					) : (
						items.map((item) => (
							<RoomServiceCartFoodCard
								key={item.id}
								item={item}
								onDecrease={onDecreaseQuantity}
								onIncrease={onIncreaseQuantity}
								onRemove={onRemoveItem}
							/>
						))
					)}
				</div>

				<div className="mt-3 border border-border bg-muted/40">
					<div className="flex items-center justify-between px-3 py-2 text-sm">
						<span className="font-medium text-neutral-9">Total</span>
						<span className="font-semibold text-neutral-9">Rs {totalAmount}</span>
					</div>

					<div className="grid grid-cols-2 gap-2 px-2 pb-2">
						<Button type="button" variant="outline" className="h-9 rounded-none" onClick={onCancel}>
							Cancel
						</Button>
						<Button
							type="button"
							className="h-9 rounded-none bg-primary-7 text-white hover:bg-primary-8"
							onClick={onConfirmOrder}
						>
							Confirm Order
						</Button>
					</div>
				</div>
			</div>
		</div>
	)
}
