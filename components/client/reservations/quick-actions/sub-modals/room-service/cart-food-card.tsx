"use client"

import { Minus, Plus, Trash2 } from "lucide-react"

export type RoomServiceCartFoodItem = {
	id: string | number
	name: string
	price: number
	isVeg: boolean
	quantity: number
}

type RoomServiceCartFoodCardProps = {
	item: RoomServiceCartFoodItem
	onDecrease: (dishId: string | number) => void
	onIncrease: (dishId: string | number) => void
	onRemove: (dishId: string | number) => void
}

export function RoomServiceCartFoodCard({
	item,
	onDecrease,
	onIncrease,
	onRemove,
}: RoomServiceCartFoodCardProps) {
	return (
		<div className="flex items-start justify-between gap-3 border border-border bg-white px-3 py-3">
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
						onClick={() => onDecrease(item.id)}
						aria-label={`Reduce quantity of ${item.name}`}
					>
						<Minus className="size-3" />
					</button>
					<span className="w-5 text-center text-sm font-medium">{item.quantity}</span>
					<button
						type="button"
						className="inline-flex size-5 items-center justify-center"
						onClick={() => onIncrease(item.id)}
						aria-label={`Increase quantity of ${item.name}`}
					>
						<Plus className="size-3" />
					</button>
				</div>

				<button
					type="button"
					className="inline-flex size-7 items-center justify-center text-danger-7"
					onClick={() => onRemove(item.id)}
					aria-label={`Remove ${item.name}`}
				>
					<Trash2 className="size-3.5" />
				</button>
			</div>
		</div>
	)
}
