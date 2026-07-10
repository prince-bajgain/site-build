"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCommonHomePageData } from "@/store/features/website-content-slice";

export const useCommonHomePageData = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.websiteContent.status);
  const commonHomePageData = useAppSelector((state) => state.websiteContent);
  const error = useAppSelector((state) => state.websiteContent.error);

  // Module-scoped flag to avoid dispatching the same thunk multiple
  // times when multiple components mount concurrently. We keep the
  // flag on `globalThis` so it persists across component instances
  // and module reloads on the client. If a request fails we reset
  // the flag to allow retries.
  let hasDispatchedCommonHomePageData = (globalThis as any).__hasDispatchedCommonHomePageData || false;

  useEffect(() => {
    if ((status === "idle" || status === "failed") && !hasDispatchedCommonHomePageData) {
      // mark as dispatched to prevent other mounts from triggering again
      (globalThis as any).__hasDispatchedCommonHomePageData = true;
      hasDispatchedCommonHomePageData = true;

      // dispatch and if it fails, reset the flag so callers can retry
      dispatch(fetchCommonHomePageData()).catch(() => {
        (globalThis as any).__hasDispatchedCommonHomePageData = false;
        hasDispatchedCommonHomePageData = false;
      });
    }
  }, [dispatch, status]);

  return { commonHomePageData, status, error };
};
