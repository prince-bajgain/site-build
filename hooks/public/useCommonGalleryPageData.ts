"use client"

import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { fetchGalleries, fetchGalleryCategories, fetchGalleriesByCategory } from "@/store/features/template/gallery-slice"
import { useEffect } from "react"

export const useCommonGalleryPageData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.gallery.status);
  const commonGalleryPageData = useAppSelector((state) => state.gallery);
  const error = useAppSelector((state) => state.gallery.error);

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchGalleries());
      dispatch(fetchGalleryCategories());
      dispatch(fetchGalleriesByCategory("all"));
    }
  }, [dispatch, status]);

  return { commonGalleryPageData, status, error };
};