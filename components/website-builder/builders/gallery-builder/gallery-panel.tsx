import { FLOORS } from '@/lib/website-builder/roomy-room';

export default function GalleryPanel() {
    return (
        <div className="h-auto overflow-visible pb-2">
            <div className="space-y-5 p-4">
                {FLOORS.map((section) => (
                    <div key={section.floor} className="space-y-2.5">
                        <h4 className="text-xl font-medium text-foreground">{section.floor}</h4>
                        <div className="grid gap-2.5 md:grid-cols-2">
                            {section.rooms.map((room) => (
                                <div key={room.id} className="overflow-hidden rounded-sm border border-border bg-background">
                                    <img src={room.image} alt={room.name} className="h-48 w-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}