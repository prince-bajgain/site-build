import { useQuery } from "@tanstack/react-query";
import {
  getGalleries,
  getGalleriesByCategory,
  getGalleryCategories,
  getGalleryCategoryBySlug,
} from "@/services/public/gallery.api";

// GET ALL
export const useGalleries = (page: number) => {
  return useQuery({
    queryKey: ["galleries", page],
    queryFn: () => getGalleries(page),
    placeholderData: (prev) => prev,
  });
};

// Categories
export const useGetGalleryCategories = () => {
  return useQuery({
    queryKey: ["gallery-categories"],
    queryFn: getGalleryCategories,
  });
};

// Category
export const useGetGalleryCategoryBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["gallery-category", slug],
    queryFn: () => getGalleryCategoryBySlug(slug),
    enabled: !!slug,
  });
};

// By Category
export const useGalleriesByCategory = (
  slug: string,
  page: number
) => {
  return useQuery({
    queryKey: ["galleries", slug, page],
    queryFn: () => getGalleriesByCategory(slug, page),
    enabled: !!slug && slug !== "ALL",
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 5,
  });
};