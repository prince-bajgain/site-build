import { MoreVertical } from "lucide-react"
// import { Toggle } from "@/components/ui/toggle"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { RoomFacilityCategory } from "@/types/client/website-builder/facility-category-types"

interface FacilityCategoryTableProps {
    values: RoomFacilityCategory[]
    onToggleVisibility: (id: number) => Promise<void>
    onViewDetails: (id: number) => void
    onEditDetails: (id: number) => void
    onMoveToTrash: (id: number) => void
}

export default function FacilityCategoryTable({
    values,
    onToggleVisibility,
    onViewDetails,
    onEditDetails,
    onMoveToTrash,
}: FacilityCategoryTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead className="border-b border-border bg-muted/50">
                    <tr>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">Category Name</th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">Visible On Site</th>
                        <th className="px-6 py-3 text-right font-semibold text-foreground">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {values.length === 0 ? (
                        <tr>
                            <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">
                                No facility categories found
                            </td>
                        </tr>
                    ) : (
                        values.map((value) => (
                            <tr key={value.id} className="border-b border-border hover:bg-muted/30">
                                <td className="px-6 py-4 text-foreground">{value.name}</td>
                                {/* <td className="px-6 py-4">
                                    <Toggle
                                        pressed={value.is_visible}
                                        onPressedChange={() => onToggleVisibility(value.id)}
                                        className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                                    >
                                        <div className={`h-5 w-9 rounded-full border-2 transition-all ${value.is_visible ? "border-primary bg-primary" : "border-muted-foreground bg-muted-foreground/20"}`} />
                                    </Toggle>
                                </td> */}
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
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}
