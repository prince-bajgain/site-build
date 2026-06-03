"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFacilities } from "@/store/features/template/facilities-slice";

export const useCommonFacilitiesPageData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.facilities.status);
  const commonFacilitiesPageData = useAppSelector((state) => state.facilities);
  const error = useAppSelector((state) => state.facilities.error);

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchFacilities());
    }
  }, [dispatch, status]);

  return { commonFacilitiesPageData, status, error };
};


