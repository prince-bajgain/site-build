import { RoomyRoomData } from "@/lib/website-builder/roomy-room";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function RoomyRoomCard({ room }: { room: RoomyRoomData }) {
    return (
        <div className="overflow-hidden border border-border bg-background rounded-sm">
            <img src={room.image} alt={room.name} className="h-48 w-full object-cover" />

            <div className="space-y-1.5 p-3">
                <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-medium text-foreground">{room.name}</h4>
                    <p className="text-lg font-medium text-foreground">{room.price}</p>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <p className="flex items-center gap-1">
                        <span>{room.guests}</span>
                        <span>&bull;</span>
                        <span>{room.type}</span>
                    </p>
                    <span>Per Night</span>
                </div>

                <div className="flex gap-2">
                    <button
                        type="button"
                        className="flex h-9 flex-1 rounded-sm items-center justify-center gap-2 border border-border bg-muted/30 text-base font-medium text-foreground transition-colors hover:bg-muted/50"
                    >
                        <Eye className="h-3.5 w-3.5" />
                        Visible
                    </button>
                    <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-muted/30 text-foreground transition-colors hover:bg-muted/50"
                        aria-label="Edit room"
                    >
                        <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center rounded-sm bg-danger-8 text-white transition-colors hover:bg-danger-9"
                        aria-label="Delete room"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}