"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFacilities } from "@/store/features/template/facilities-slice";

export const useCommonFacilitiesPageData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.websiteContent.status);
  const commonFacilitiesPageData = useAppSelector((state) => state.websiteContent);
  const error = useAppSelector((state) => state.websiteContent.error);

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchFacilities());
    }
  }, [dispatch, status]);

  return { commonFacilitiesPageData, status, error };
};


