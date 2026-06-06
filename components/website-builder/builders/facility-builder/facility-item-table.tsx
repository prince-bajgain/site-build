import { MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { RoomFacilityItemApiItem } from "@/types/client/website-builder/facility-items"
import { useRoomFacilityCategories } from "@/hooks/client/website-builder/use-room-facility-categories"

interface FacilityItemTableProps {
    values: RoomFacilityItemApiItem[]
    onToggleVisibility: (id: number) => Promise<void>
    onViewDetails: (id: number) => void
    onEditDetails: (id: number) => void
    onMoveToTrash: (id: number) => void
}

export default function FacilityItemTable({
    values,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: FacilityItemTableProps) {
    const { categories } = useRoomFacilityCategories()

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="border-b border-border bg-muted/50">
                    <tr>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">Facility Item Name</th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">Category</th>
                        <th className="px-6 py-3 text-right font-semibold text-foreground">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {values.length === 0 ? (
                        <tr>
                            <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">
                                No facility items found
                            </td>
                        </tr>
                    ) : (
                        values.map((value) => {
                            const categoryName = categories.find((c) => c.id === value.category)?.name
                            
                            return (
                                <tr key={value.id} className="border-b border-border hover:bg-muted/30">
                                    <td className="px-6 py-4 text-foreground">{value.name}</td>
                                    <td className="px-6 py-4 text-foreground">{categoryName || value.category}</td>
                                    <td className="px-6 py-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => onViewDetails(value.id)}>
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => onEditDetails(value.id)}>
                                                    Edit
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => onMoveToTrash(value.id)}
                                                    className="text-destructive"
                                                >
                                                    Move to Trash
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            )
                        })
                    )}
                </tbody>
            </table>
        </div>
    )
}
