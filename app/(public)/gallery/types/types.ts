export type GalleryCategory = "ALL" | "ROOMS" | "RESTAURANT & BAR" | "FACILITIES";

export type GalleryImage = {
    src: string;
    alt: string;
    category: Exclude<GalleryCategory, "ALL">;
};

export const categories: GalleryCategory[] = ["ALL", "ROOMS", "RESTAURANT & BAR", "FACILITIES"];

export const galleryImages: GalleryImage[] = [
    { src: "/public/about-banner.png", alt: "Room view 1", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Room view 2", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Room view 3", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Room view 4", category: "ROOMS" },
    { src: "/public/about-banner.png", alt: "Restaurant view 1", category: "RESTAURANT & BAR" },
    { src: "/public/about-banner.png", alt: "Restaurant view 2", category: "RESTAURANT & BAR" },
    { src: "/public/about-banner.png", alt: "Facilities view 1", category: "FACILITIES" },
    { src: "/public/about-banner.png", alt: "Facilities view 2", category: "FACILITIES" },
    { src: "/public/about-banner.png", alt: "Facilities view 3", category: "FACILITIES" },
];