import { Check, LogIn, LogOut, SquareX, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { ClientDashboardBookingStatus as BookingStatus} from "@/types/client/dashboard/booking-table.types"
import { ReservationStatus } from "@/schema/client/reservation/reservation.schema"

type AppStatusBadgeProps = {
	label: string
	className?: string
	icon?: LucideIcon
	rounded?: "none" | "sm" | "full"
}

type StatusConfig = {
	label: string
	className: string
	icon?: LucideIcon
}

const baseBadgeClass = "inline-flex h-6 items-center gap-1.5 border px-2 text-xs font-medium"

const roundedClass: Record<NonNullable<AppStatusBadgeProps["rounded"]>, string> = {
	none: "rounded-none",
	sm: "rounded-sm",
	full: "rounded-full",
}
const reservationStatusConfig: Record<ReservationStatus, StatusConfig> = {
	pending: {
		label: "Pending",
		className: "border-warning-3 bg-warning-1 text-warning-8",
	},
	booked: {
		label: "Booked",
		icon: Check,
		className: "border-primary-2 bg-primary-1 text-primary-6",
	},
	"checked-out": {
		label: "Checked Out",
		icon: LogOut,
		className: "border-warning-3 bg-warning-1 text-warning-8",
	},
	"checked-in": {
		label: "Checked In",
		icon: LogIn,
		className: "border-success-3 bg-success-1 text-success-9",
	},
	cancelled: {
		label: "Cancel Reservation",
		icon: SquareX,
		className: "border-danger-3 bg-danger-1 text-danger-8",
	},
	canceled: {
		label: "Cancel Reservation",
		icon: SquareX,
		className: "border-danger-3 bg-danger-1 text-danger-8",
	},
	completed: {
		label: "Checked Out",
		icon: Check,
		className: "border-success-3 bg-success-1 text-success-9",
	},
	ongoing: {
		label: "Ongoing",
		icon: Check,
		className: "border-success-3 bg-success-1 text-success-9",
	},
}

const bookingStatusConfig: Record<BookingStatus, StatusConfig> = {
	pending: {
		label: "Pending",
		className: "border-warning-3 bg-warning-1 text-warning-8",
	},
	booked: {
		label: "Booked",
		icon: Check,
		className: "border-primary-2 bg-primary-1 text-primary-6",
	},
	"checked-out": {
		label: "Checked Out",
		icon: LogOut,
		className: "border-warning-3 bg-warning-1 text-warning-8",
	},
	"checked-in": {
		label: "Checked In",
		icon: LogIn,
		className: "border-success-3 bg-success-1 text-success-9",
	},
	cancelled: {
		label: "Cancel Reservation",
		icon: SquareX,
		className: "border-danger-3 bg-danger-1 text-danger-8",
	},
	canceled: {
		label: "Cancel Reservation",
		icon: SquareX,
		className: "border-danger-3 bg-danger-1 text-danger-8",
	},
	completed: {
		label: "Checked Out",
		icon: Check,
		className: "border-success-3 bg-success-1 text-success-9",
	},
	confirmed: {
		label: "Confirmed",
		icon: Check,
		className: "border-success-3 bg-success-1 text-success-9",
	},
}

export function AppStatusBadge({ label, className, icon: Icon, rounded = "sm" }: AppStatusBadgeProps) {
	return (
		<Badge className={cn(baseBadgeClass, roundedClass[rounded], className)}>
			{Icon ? <Icon className="size-3.5" /> : null}
			{label}
		</Badge>
	)
}

export function ClientBookingStatusBadge({ status }: { status: BookingStatus }) {
	const config = bookingStatusConfig[status]

	return (
		<AppStatusBadge
			label={config.label}
			className={config.className}
			icon={config.icon}
			rounded="none"
		/>
	)
}

export function ClientReservationStatusBadge({ status }: { status: ReservationStatus }) {
	const config = reservationStatusConfig[status]

	return (
		<AppStatusBadge
			label={config.label}
			className={config.className}
			icon={config.icon}
			rounded="none"
		/>
	)
}