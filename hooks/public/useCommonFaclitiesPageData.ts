"use client";

import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchFacilities } from "@/store/features/template/facilities-slice";

export const useCommonFacilitiesPageData = () => {
  const dispatch = useAppDispatch();

  const { facilities, status, error, } = useAppSelector(
    (state) => state.facilities
  );

  const hasFetched = useRef(false);

  useEffect(() => {
    if (status === "idle" && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchFacilities());
    }
  }, [dispatch, status]);

  return { facilities, status, error };
};