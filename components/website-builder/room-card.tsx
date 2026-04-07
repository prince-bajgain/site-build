import { RoomData } from "@/constants/website-builder/room";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function RoomCard({ room }: { room: RoomData }) {
    return (
        <div className="overflow-hidden border border-border bg-background">
            <img src={room.image} alt={room.name} className="h-28 w-full object-cover" />

            <div className="space-y-2 p-3">
                <div className="flex items-start justify-between gap-2">
                    <h4 className="text-lg font-medium text-foreground">{room.name}</h4>
                    <div className="text-right">
                        <p className="text-2xl font-medium text-foreground">{room.price}</p>
                        <p className="text-xs text-muted-foreground">Per Night</p>
                    </div>
                </div>

                <p className="text-xs text-muted-foreground">
                    {room.guests} <span className="px-1">&bull;</span> {room.type}
                </p>

                <div className="flex gap-2">
                    <button
                        type="button"
                        className="flex h-9 flex-1 items-center justify-center gap-2 border border-border bg-muted/30 text-base font-medium text-foreground transition-colors hover:bg-muted/50"
                    >
                        <Eye className="h-3.5 w-3.5" />
                        Visible
                    </button>
                    <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center border border-border bg-muted/30 text-foreground transition-colors hover:bg-muted/50"
                        aria-label="Edit room"
                    >
                        <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        className="flex h-9 w-9 items-center justify-center bg-red-500 text-white transition-colors hover:bg-red-600"
                        aria-label="Delete room"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}