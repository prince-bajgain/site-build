"use client"
import RoomSuitesSection from "@/components/website-builder/sub-section/home/home-room-suites"
import { Plus } from "lucide-react";
import { useState } from "react";

export default function RoomsSuitesTypes() {
    const [openRoomTypeSignal, setOpenRoomTypeSignal] = useState(0);
    return (
        <>
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <h2 className="text-2xl font-medium text-foreground">Rooms & Suites Types</h2>
                <button className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
                    onClick={() => setOpenRoomTypeSignal((prev) => prev + 1)}
                >
                    <Plus className="h-4 w-4" />
                    Add New Room Type
                </button>

            </div>

            <RoomSuitesSection openAddModalSignal={openRoomTypeSignal}/>
        </>
    )
}
