"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchAboutContent } from "@/store/features/template/about-content-slice";

export const useAboutPageData = () => {
  const dispatch = useAppDispatch();

  const status = useAppSelector(
    (state) => state.aboutContentSlice.aboutStatus
  );
  const loading = status === "loading";

  const error = useAppSelector(
    (state) => state.aboutContentSlice.error
  );

  const aboutContent = useAppSelector(
    (state) => state.aboutContentSlice.aboutUs
  );

  useEffect(() => {
    if (!loading && !aboutContent) {
      dispatch(fetchAboutContent());
    }
  }, [dispatch, loading, aboutContent]);

  return {
    aboutData : aboutContent,
    loading,
    error,
  };
};