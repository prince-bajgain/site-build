import {
  getRoomFacilityCategories,
  getRooms,
} from "@/services/public/room.api";

import {
  Room,
  RoomFacilityCategory,
} from "@/schema/public/room";

import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";


type RoomContentState = {
  rooms: Room[];
  roomStatus: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;

  roomFacilityCategories: RoomFacilityCategory[];
  roomFacilityCategoriesStatus:
    | "idle"
    | "loading"
    | "succeeded"
    | "failed";
  roomFacilityCategoriesError: string | null;
};





const initialState: RoomContentState = {
  rooms: [],
  roomStatus: "idle",
  error: null,

  roomFacilityCategories: [],
  roomFacilityCategoriesStatus: "idle",
  roomFacilityCategoriesError: null,
};



export const fetchRoomContent = createAsyncThunk(
  "roomContent/fetchRoomContent",
  async () => {
    const res = await getRooms();

    return res.data?.data ?? [];
  }
);

export const fetchRoomFacilityCategories = createAsyncThunk(
  "roomContent/fetchRoomFacilityCategories",
  async () => {
    const res = await getRoomFacilityCategories();

    return res;
  }
);


const roomContentSlice = createSlice({
  name: "roomContent",
  initialState,
  reducers: {
    setRoomContent: (state, action: PayloadAction<Room[]>) => {
      state.rooms = action.payload;
      state.roomStatus = "succeeded";
    },

    setRoomFacilityCategories: (
      state,
      action: PayloadAction<RoomFacilityCategory[]>
    ) => {
      state.roomFacilityCategories = action.payload;
      state.roomFacilityCategoriesStatus = "succeeded";
    },

    setRoomContentLoading: (state) => {
      state.roomStatus = "loading";
    },

    setRoomContentError: (state, action: PayloadAction<string>) => {
      state.roomStatus = "failed";
      state.error = action.payload;
    },

    clearRoomContent: () => initialState,
  },

  extraReducers: (builder) => {
 

    builder
      .addCase(fetchRoomContent.pending, (state) => {
        state.roomStatus = "loading";
        state.error = null;
      })
      .addCase(fetchRoomContent.fulfilled, (state, action) => {
        state.rooms = action.payload;
        state.roomStatus = "succeeded";
      })
      .addCase(fetchRoomContent.rejected, (state, action) => {
        state.roomStatus = "failed";
        state.error =
          action.error.message ?? "Failed to load room content";
      });


    builder
      .addCase(fetchRoomFacilityCategories.pending, (state) => {
        state.roomFacilityCategoriesStatus = "loading";
        state.roomFacilityCategoriesError = null;
      })
      .addCase(fetchRoomFacilityCategories.fulfilled, (state, action) => {
        state.roomFacilityCategories = action.payload.data;
        state.roomFacilityCategoriesStatus = "succeeded";
      })
      .addCase(fetchRoomFacilityCategories.rejected, (state, action) => {
        state.roomFacilityCategoriesStatus = "failed";
        state.roomFacilityCategoriesError =
          action.error.message ?? "Failed to load categories";
      });
  },
});



export const {
  setRoomContent,
  setRoomFacilityCategories,
  setRoomContentLoading,
  setRoomContentError,
  clearRoomContent,
} = roomContentSlice.actions;

export type { RoomContentState };

export default roomContentSlice.reducer;