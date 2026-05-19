export interface GalleryData {
    id: string;
    image: string;
}

export interface GalleryCategoryData {
    category: string;
    gallery: GalleryData[];
}
