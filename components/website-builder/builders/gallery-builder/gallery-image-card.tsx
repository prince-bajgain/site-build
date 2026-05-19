import { GalleryData } from "@/lib/website-builder/gallery-value";

export default function GalleryCard({ room }: { room: GalleryData }) {
    return (
        <div className="overflow-hidden border border-border bg-background rounded-sm">
            <img src={room.image} alt={room.image} className="h-48 w-full object-cover" />
        </div>
    );
}