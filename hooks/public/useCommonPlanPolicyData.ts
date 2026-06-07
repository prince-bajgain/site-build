"use client"

import { fetchPlanPolicy } from "@/store/features/template/plan-policy-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useEffect } from "react";

export const useCommonPlanPolicyData = () => {
  const dispatch = useAppDispatch();

  const planPolicyData = useAppSelector((state) => state.planPolicySlice);

  const { status, error } = planPolicyData;

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchPlanPolicy());
    }
  }, [dispatch, status]);

  return {
    planPolicyData,
    status,
    error,
  };
};