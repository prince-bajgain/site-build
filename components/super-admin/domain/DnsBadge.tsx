import { cn } from "@/lib/utils"
import type { DnsStatus, SslStatus } from "@/schema/super-admin/domain.schema"

interface DnsBadgeProps {
    status: DnsStatus
}

interface SslBadgeProps {
    status: SslStatus
}

export function DnsBadge({ status }: DnsBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-3 py-0.5 rounded text-xs font-medium",
                status === "Active"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
            )}
        >
            {status}
        </span>
    )
}

export function SslBadge({ status }: SslBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-3 py-0.5 rounded text-xs font-medium",
                status === "Active" ? "bg-green-100 text-green-700" :
                    status === "Pending" ? "bg-orange-100 text-orange-600" :
                        "bg-red-100 text-red-600"
            )}
        >
            {status}
        </span>
    )
}