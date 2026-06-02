import { getFacilities } from "@/services/client/website-builder/facilities.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

type Facility = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  image: string;
  is_visible: boolean;
}

type FacilitiesState = {
  facilities: Facility[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: FacilitiesState = {
  facilities: [],
  status: "idle",
  error: null,
};

export const fetchFacilities = createAsyncThunk(
  "facilities/fetchFacilities",
  async () => {
    const response = await getFacilities();
    return response;
  }
);

const normalizePayload = (payload: any) => {
  if (
    payload &&
    typeof payload === "object" &&
    payload.data &&
    typeof payload.data === "object" &&
    "facilities" in payload.data
  ) {
    return payload.data;
  }
  return payload;
};

const facilitiesSlice = createSlice({
  name: "facilities",
  initialState,
  reducers: {
    setFacilities: (state, action: PayloadAction<Facility[]>) => {
      state.facilities = action.payload;
    },
    clearFacilities: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFacilities.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFacilities.fulfilled, (state, action) => {
        state.facilities = normalizePayload(action.payload);
        state.status = "succeeded";
      })
      .addCase(fetchFacilities.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load facilities";
      });
  },
});

export const {
  setFacilities,
  clearFacilities,
} = facilitiesSlice.actions;

export const selectFacilities = (state: { facilities: FacilitiesState }) => state.facilities.facilities;
export const selectFacilitiesStatus = (state: { facilities: FacilitiesState }) => state.facilities.status;
export const selectFacilitiesError = (state: { facilities: FacilitiesState }) => state.facilities.error;

export type {
  Facility,
  FacilitiesState,
};

export default facilitiesSlice.reducer;
