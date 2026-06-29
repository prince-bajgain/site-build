import { useState, useEffect } from 'react';
import GalleryCard from './gallery-image-card';
import type { GalleryData } from '@/lib/website-builder/gallery-value';

const PAGE_SIZE = 6;

type GalleryPanelProps = {
    images: GalleryData[]
    onDelete?: (id: string) => void
    isSaving?: boolean
}

export default function GalleryPanel({ images = [], onDelete, isSaving = false }: GalleryPanelProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.max(1, Math.ceil(images.length / PAGE_SIZE));

    // Reset to page 1 whenever the image list changes (e.g. category switch,
    // add, or delete that shrinks the last page away).
    useEffect(() => {
        setCurrentPage(1);
    }, [images]);

    // Clamp current page if a deletion shrinks totalPages below it.
    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

    const start = (currentPage - 1) * PAGE_SIZE;
    const pageImages = images.slice(start, start + PAGE_SIZE);

    // Build the page number sequence with ellipsis:
    // e.g. [1, '…', 4, 5, 6, '…', 12]
    const getPageNumbers = (): (number | '…')[] => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        const pages: (number | '…')[] = [1];
        if (currentPage > 3) pages.push('…');
        const around = [currentPage - 1, currentPage, currentPage + 1].filter(
            (p) => p > 1 && p < totalPages
        );
        pages.push(...around);
        if (currentPage < totalPages - 2) pages.push('…');
        pages.push(totalPages);
        return pages;
    };

    return (
        <div className="flex flex-col">
            <div className="space-y-3 p-4">
                {images.length === 0 ? (
                    <div className="py-8 text-center text-neutral-6">No images yet</div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {pageImages.map((img) => (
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

            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1 border-t border-border px-4 py-3">
                    {/* Previous */}
                    <button
                        onClick={() => setCurrentPage((p) => p - 1)}
                        disabled={currentPage === 1}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-border text-sm transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Previous page"
                    >
                        ‹
                    </button>

                    {/* Page numbers */}
                    {getPageNumbers().map((page, i) =>
                        page === '…' ? (
                            <span
                                key={`ellipsis-${i}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-sm text-muted-foreground"
                            >
                                …
                            </span>
                        ) : (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                aria-current={currentPage === page ? 'page' : undefined}
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-none border text-sm transition-colors
                                    ${currentPage === page
                                        ? 'border-foreground bg-foreground text-background'
                                        : 'border-border hover:bg-muted'
                                    }`}
                            >
                                {page}
                            </button>
                        )
                    )}

                    {/* Next */}
                    <button
                        onClick={() => setCurrentPage((p) => p + 1)}
                        disabled={currentPage === totalPages}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-border text-sm transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Next page"
                    >
                        ›
                    </button>
                </div>
            )}
        </div>
    );
}