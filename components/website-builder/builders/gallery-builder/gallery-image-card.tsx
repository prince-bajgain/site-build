import { GalleryData } from "@/lib/website-builder/gallery-value";

export default function GalleryCard({ room }: { room: GalleryData }) {
    return (
        <div className="overflow-hidden rounded-sm border border-border bg-background">
            <img src={room.image} alt={room.image} className="h-72 w-full object-cover" />
        </div>
    );
}