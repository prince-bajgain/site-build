"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  getCoreValues,
  createCoreValue,
  updateCoreValue,
  deleteCoreValue,
  type CoreValue,
} from "@/services/client/website-builder/values.api";

let cachedAboutValues: CoreValue[] | null = null;
let cachedAboutValuesPromise: Promise<CoreValue[]> | null = null;

export const useAboutValues = (enabled: boolean) => {
  const [values, setValues] = useState<CoreValue[]>([]);
  const [initialValues, setInitialValues] = useState<CoreValue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadValues = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedAboutValues) {
      setValues(cachedAboutValues);
      setInitialValues(cachedAboutValues);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const fetchedValues = cachedAboutValuesPromise
        ? await cachedAboutValuesPromise
        : await (cachedAboutValuesPromise = getCoreValues());

      cachedAboutValues = fetchedValues;
      cachedAboutValuesPromise = null;
      setValues(fetchedValues);
      setInitialValues(fetchedValues);
    } catch (error) {
      cachedAboutValuesPromise = null;
      console.error("Failed to load core values:", error);
      toast.error("Failed to load core values");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadValues();
  }, [loadValues]);

  const isDirty = useMemo(() => {
    return JSON.stringify(values) !== JSON.stringify(initialValues);
  }, [values, initialValues]);

  const addValue = useCallback((newValue: Omit<CoreValue, "id" | "created_at" | "updated_at">) => {
    setValues((prev) => [
      ...prev,
      {
        id: Math.min(0, ...prev.map((v) => v.id)) - 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ...newValue,
      },
    ]);
  }, []);

  const updateValueLocal = useCallback(
    (id: number, updates: Partial<CoreValue>) => {
      setValues((prev) =>
        prev.map((v) =>
          v.id === id ? { ...v, ...updates, updated_at: new Date().toISOString() } : v
        )
      );
    },
    []
  );

  const deleteValueLocal = useCallback((id: number) => {
    setValues((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const toggleVisibility = useCallback((id: number) => {
    setValues((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, is_visible: !v.is_visible } : v
      )
    );
  }, []);

  const save = useCallback(async () => {
    if (!enabled) return;

    setIsSaving(true);
    try {
      // Sync changes: create new, update existing, delete removed
      const currentIds = new Set(values.map((v) => v.id));
      const initialIds = new Set(initialValues.map((v) => v.id));

      // Delete removed values
      for (const id of initialIds) {
        if (!currentIds.has(id)) {
          await deleteCoreValue(id);
        }
      }

      // Create or update values
      for (const value of values) {
        const initial = initialValues.find((v) => v.id === value.id);

        if (!initial) {
          // New value
          await createCoreValue({
            name: value.name,
            description: value.description,
            is_visible: value.is_visible,
          });
        } else if (
          initial.name !== value.name ||
          initial.description !== value.description ||
          initial.is_visible !== value.is_visible
        ) {
          // Updated value
          await updateCoreValue(value.id, {
            name: value.name,
            description: value.description,
            is_visible: value.is_visible,
          });
        }
      }

      // Reload to get fresh data
      const fetchedValues = await getCoreValues();
      cachedAboutValues = fetchedValues;
      cachedAboutValuesPromise = null;
      setValues(fetchedValues);
      setInitialValues(fetchedValues);
      toast.success("Core values updated successfully");
    } catch (error) {
      console.error("Failed to save core values:", error);
      toast.error("Failed to save core values");
    } finally {
      setIsSaving(false);
    }
  }, [enabled, values, initialValues]);

  return {
    values,
    isLoading,
    isSaving,
    isDirty,
    addValue,
    updateValue: updateValueLocal,
    deleteValue: deleteValueLocal,
    toggleVisibility,
    save,
  };
};
