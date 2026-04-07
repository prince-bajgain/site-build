import { Eye, Pencil, Trash2 } from 'lucide-react';

interface RoomData {
    id: string;
    name: string;
    guests: string;
    type: string;
    price: string;
    image: string;
}

interface FloorData {
    floor: string;
    rooms: RoomData[];
}

const FLOORS: FloorData[] = [
    {
        floor: 'Floor 1',
        rooms: [
            {
                id: 'f1-r1',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
            {
                id: 'f1-r2',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
        ],
    },
    {
        floor: 'Floor 2',
        rooms: [
            {
                id: 'f2-r1',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
            {
                id: 'f2-r2',
                name: 'Room 202',
                guests: '2 Guest',
                type: 'Standard Room',
                price: 'Rs 1000',
                image: '/client/room_plan.png',
            },
        ],
    },
];

function RoomCard({ room }: { room: RoomData }) {
    return (
        <div className="overflow-hidden border border-border bg-background">
            <img src={room.image} alt={room.name} className="h-28 w-full object-cover" />

            <div className="space-y-2 p-3">
                <div className="flex items-start justify-between gap-2">
                    <h4 className="text-2xl font-medium text-foreground">{room.name}</h4>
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

export default function RoomSuitesSection() {
    return (
        <div className="h-auto overflow-visible">
            <div className="space-y-5 p-4">
                {FLOORS.map((section) => (
                    <div key={section.floor} className="space-y-2.5">
                        <h4 className="text-xl font-medium text-foreground">{section.floor}</h4>
                        <div className="grid gap-2.5 md:grid-cols-2">
                            {section.rooms.map((room) => (
                                <RoomCard key={room.id} room={room} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}