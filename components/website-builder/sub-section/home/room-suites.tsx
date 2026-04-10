import { FLOORS } from '@/lib/website-builder/room';
import RoomCard from '../../builders/home-builder/room-card';

export default function RoomSuitesSection() {
    return (
        <div className="h-auto overflow-visible pb-2">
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