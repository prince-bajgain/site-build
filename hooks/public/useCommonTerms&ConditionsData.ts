"use client"

import { fetchTermsAndConditions } from "@/store/features/template/terms-conditions-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useEffect } from "react";

export const useCommonTermsAndConditionsData = () => {
  const dispatch = useAppDispatch();

  const termsAndConditionsData = useAppSelector(
    (state) => state.termsAndConditionsSlice
  );

  const { status, error } = termsAndConditionsData;

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchTermsAndConditions());
    }
  }, [dispatch, status]);

  return {
    termsAndConditionsData,
    status,
    error,
  };
};
