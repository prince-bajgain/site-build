"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addContactMessage,
  fetchContactInfo,
  type CreateContactMessage,
} from "@/store/features/template/contact-slice";

export const useCommonContactPageData = () => {
  const dispatch = useAppDispatch();

  const commonContactPageData = useAppSelector(
    (state) => state.contact
  );

  const status = useAppSelector(
    (state) => state.contact.status
  );

  const error = useAppSelector(
    (state) => state.contact.error
  );

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchContactInfo());
    }
  }, [dispatch, status]);

  const submitContactMessage = async (
    payload: CreateContactMessage
  ) => {
    return await dispatch(addContactMessage(payload));
  };

  return {
    commonContactPageData,
    status,
    error,
    submitContactMessage,
  };
};