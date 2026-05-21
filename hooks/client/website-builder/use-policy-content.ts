"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import {
  getPolicyContent,
  updatePolicyContent,
  type PolicyContent,
  type PolicyPageType,
} from "@/services/client/website-builder/policy-content.api";

type CachedPolicyContent = {
  data: PolicyContent;
  content: string;
};

const cachedPolicyContent: Partial<Record<PolicyPageType, CachedPolicyContent>> = {};
const cachedPolicyContentPromises: Partial<Record<PolicyPageType, Promise<PolicyContent>>> = {};

export const usePolicyContent = (pageType: PolicyPageType | null) => {
  const [data, setData] = useState<PolicyContent | null>(null);
  const [content, setContent] = useState("");
  const [initialContent, setInitialContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const load = useCallback(async () => {
    if (!pageType) {
      setIsLoading(false);
      setData(null);
      setContent("");
      setInitialContent("");
      return;
    }

    const cached = cachedPolicyContent[pageType];
    if (cached) {
      setData(cached.data);
      setContent(cached.content);
      setInitialContent(cached.content);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const response = cachedPolicyContentPromises[pageType]
        ? await cachedPolicyContentPromises[pageType]!
        : await (cachedPolicyContentPromises[pageType] = getPolicyContent(pageType));

      const resolvedContent = response.content ?? "";
      cachedPolicyContent[pageType] = { data: response, content: resolvedContent };
      cachedPolicyContentPromises[pageType] = undefined;
      setData(response);
      setContent(resolvedContent);
      setInitialContent(resolvedContent);
    } catch (error) {
      cachedPolicyContentPromises[pageType] = undefined;
      console.error(`Failed to load ${pageType} content:`, error);
      toast.error(`Failed to load ${pageType === "privacy-policy" ? "privacy policy" : "terms and conditions"}`);
    } finally {
      setIsLoading(false);
    }
  }, [pageType]);

  useEffect(() => {
    void load();
  }, [load]);

  const isDirty = useMemo(() => content !== initialContent, [content, initialContent]);

  const save = useCallback(async () => {
    if (!pageType) return;

    setIsSaving(true);

    try {
      const updated = await updatePolicyContent(pageType, content);
      const resolvedContent = updated.content ?? "";
      cachedPolicyContent[pageType] = { data: updated, content: resolvedContent };
      cachedPolicyContentPromises[pageType] = undefined;
      setData(updated);
      setContent(resolvedContent);
      setInitialContent(resolvedContent);
      toast.success(
        pageType === "privacy-policy"
          ? "Privacy policy updated successfully"
          : "Terms and conditions updated successfully",
      );
    } catch (error) {
      console.error(`Failed to update ${pageType} content:`, error);
      toast.error(
        pageType === "privacy-policy"
          ? "Failed to update privacy policy"
          : "Failed to update terms and conditions",
      );
    } finally {
      setIsSaving(false);
    }
  }, [content, pageType]);

  return {
    data,
    content,
    setContent,
    isLoading,
    isSaving,
    isDirty,
    save,
  } as const;
};