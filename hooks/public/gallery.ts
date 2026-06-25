import { useQuery } from "@tanstack/react-query";
import { getGalleries, getGalleriesByCategory, getGalleryCategories, getGalleryCategoryBySlug } from "@/services/public/gallery.api";

//Gallery
export const useGalleries = () => {
  return useQuery({
    queryKey: ["galleries"],
    queryFn: getGalleries,
  });
};

//Gallery Category
export const useGetGalleryCategories = () => {
  return useQuery({
    queryKey: ["gallery-categories"],
    queryFn: getGalleryCategories,
  });
};

// GET SINGLE BY SLUG
export const useGetGalleryCategoryBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["gallery-category", slug],
    queryFn: () => getGalleryCategoryBySlug(slug),
    enabled: !!slug,
  });
};

// GET GALLERIES BY CATEGORY
export const useGalleriesByCategory = (slug: string) => {
  return useQuery({
    queryKey: ["galleries", slug],
    queryFn: () => getGalleriesByCategory(slug),
    enabled: !!slug && slug !== "ALL",
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 5,
  });
};