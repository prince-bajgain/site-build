"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchGalleries, fetchGalleryCategories } from "@/store/features/template/gallery-slice";
import { useEffect } from "react";

export const useCommonGalleryPageData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.gallery.galleriesStatus);
  const categoriesStatus = useAppSelector((state) => state.gallery.categoriesStatus);

  const loading = status === "loading" || categoriesStatus === "loading";
  const error = useAppSelector((state) => state.gallery.error);
  const commonGalleryPageData = useAppSelector((state) => state.gallery);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchGalleries(1));
    }
    if (categoriesStatus === "idle") {
      dispatch(fetchGalleryCategories());
    }
  }, [dispatch, status, categoriesStatus]);

  return { galleryList: commonGalleryPageData.galleries, galleryCategoriesList: commonGalleryPageData.categories, galleryStatus: commonGalleryPageData.galleriesStatus, loading, error };
};