"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchRoomContent,
  fetchRoomFacilityCategories,
} from "@/store/features/template/room-content-slice";
import { useEffect } from "react";

export const useCommonRoomPageData = () => {
  const dispatch = useAppDispatch();


  const roomStatus = useAppSelector(
    (state) => state.roomContentSlice.roomStatus
  );

  const roomData = useAppSelector(
    (state) => state.roomContentSlice.rooms
  );

  const categories = useAppSelector(
    (state) =>
      state.roomContentSlice.roomFacilityCategories
  );

  const categoryStatus = useAppSelector(
    (state) =>
      state.roomContentSlice.roomFacilityCategoriesStatus
  );

  const error = useAppSelector(
    (state) => state.roomContentSlice.error
  );

  const loading = roomStatus === "loading";


  useEffect(() => {
    if (roomStatus === "idle") {
      dispatch(fetchRoomContent());
    }
  }, [dispatch, roomStatus]);

  useEffect(() => {
    if (categoryStatus === "idle") {
      dispatch(fetchRoomFacilityCategories());
    }
  }, [dispatch, categoryStatus]);



  return {
    roomData,
    categories,
    loading,
    error,
  };
};