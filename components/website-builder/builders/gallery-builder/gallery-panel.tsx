import GalleryCard from './gallery-image-card';
import type { GalleryData } from '@/lib/website-builder/gallery-value';

type GalleryPanelProps = {
    images: GalleryData[]
    onDelete?: (id: string) => void
    isSaving?: boolean
}

export default function GalleryPanel({ images = [], onDelete, isSaving = false }: GalleryPanelProps) {
        return (
                <div className="h-auto overflow-visible pb-2">
                        <div className="space-y-3 p-4">

                                {images.length === 0 ? (
                                    <div className="py-8 text-center text-neutral-6">No images yet</div>
                                ) : (
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        {images.map((img) => (
                                            <div key={img.id} className="relative">
                                                <GalleryCard room={{ id: String(img.id), image: img.image }} />
                                                <button
                                                    onClick={() => onDelete?.(img.id)}
                                                    disabled={isSaving}
                                                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-none border border-border bg-white/90 text-black shadow-sm transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                                                    aria-label="Delete image"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                        </div>
                </div>
        )
}