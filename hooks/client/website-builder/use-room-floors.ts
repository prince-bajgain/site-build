"use client";

import { RoomFloorApiItem } from "@/services/client/website-builder/rooms/room-floor.api";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
    createRoomFloor,
    deleteRoomFloor,
    getRoomFloors,
    updateRoomFloor,
} from "@/services/client/website-builder/rooms/room-floor.api";

let cachedFloors: RoomFloorApiItem[] | null = null;
let cachedFloorsPromise: Promise<RoomFloorApiItem[]> | null = null;

const notifyFloorsChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("room-floors-changed"));
  }
};

export const useRoomFloors = (enabled: boolean = true) => {
  const [floors, setFloors] = useState<RoomFloorApiItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadFloors = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedFloors) {
      setFloors(cachedFloors);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const fetchedFloors = cachedFloorsPromise
        ? await cachedFloorsPromise
        : await (cachedFloorsPromise = getRoomFloors());

      cachedFloors = fetchedFloors;
      cachedFloorsPromise = null;
      setFloors(fetchedFloors);
    } catch (error) {
      cachedFloorsPromise = null;
      console.error("Failed to load floors:", error);
      toast.error("Failed to load floors");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadFloors();

    const handleFloorsChanged = () => {
      cachedFloors = null;
      void loadFloors();
    };

    if (typeof window !== "undefined") {
      window.addEventListener("room-floors-changed", handleFloorsChanged);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("room-floors-changed", handleFloorsChanged);
      }
    };
  }, [loadFloors]);

  const addFloor = useCallback(async (name: string) => {
    setIsSaving(true);
    try {
      const newFloor = await createRoomFloor({ name });
      setFloors((previous) => [newFloor, ...previous]);
      cachedFloors = [newFloor, ...(cachedFloors || [])];
      notifyFloorsChanged();
      toast.success("Floor added successfully");
      return newFloor;
    } catch (error) {
      console.error("Failed to create floor:", error);
      toast.error("Failed to create floor");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateFloorItem = useCallback(async (id: number | string, name: string) => {
    setIsSaving(true);
    try {
      const updatedFloor = await updateRoomFloor(id, { name });
      setFloors((previous) => previous.map((floor) => (floor.id === Number(id) ? updatedFloor : floor)));
      cachedFloors = (cachedFloors || []).map((floor) => (floor.id === Number(id) ? updatedFloor : floor));
      notifyFloorsChanged();
      toast.success("Floor updated successfully");
      return updatedFloor;
    } catch (error) {
      console.error("Failed to update floor:", error);
      toast.error("Failed to update floor");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeFloor = useCallback(async (id: number | string) => {
    setIsSaving(true);
    try {
      await deleteRoomFloor(id);
      setFloors((previous) => previous.filter((floor) => floor.id !== Number(id)));
      cachedFloors = (cachedFloors || []).filter((floor) => floor.id !== Number(id));
      notifyFloorsChanged();
      toast.success("Floor deleted successfully");
    } catch (error) {
      console.error("Failed to delete floor:", error);
      toast.error("Failed to delete floor");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    floors,
    isLoading,
    isSaving,
    addFloor,
    updateFloor: updateFloorItem,
    removeFloor,
    refetch: loadFloors,
  };
};