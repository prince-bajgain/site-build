"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCommonHomePageData } from "@/store/features/website-content-slice";

export const useCommonHomePageData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.websiteContent.status);
  const commonHomePageData = useAppSelector((state) => state.websiteContent);
  const error = useAppSelector((state) => state.websiteContent.error);

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchCommonHomePageData());
    }
  }, [dispatch, status]);

  return { commonHomePageData, status, error };
};
