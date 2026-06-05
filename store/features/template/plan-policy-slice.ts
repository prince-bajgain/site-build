import { getPrivacyPolicy } from "@/services/public/privacy_policy";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

/**
 * Types
 */
export type PrivacyPolicy = {
  id: number;
  created_at: string;
  updated_at: string;
  content: string;
};

export type PlanPolicyState = {
  privacy_policy: PrivacyPolicy | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

/**
 * Initial State
 */
const initialState: PlanPolicyState = {
  privacy_policy: null,
  status: "idle",
  error: null,
};

/**
 * API Thunk
 */
export const fetchPlanPolicy = createAsyncThunk<
  PrivacyPolicy, // return type
  void,
  { rejectValue: string }
>("planPolicy/fetchPlanPolicy", async (_, thunkAPI) => {
  try {
    const response = await getPrivacyPolicy();

    // handle API formats:
    // { data: {...} } OR direct object
    const data = response?.data ?? response;

    return data as PrivacyPolicy;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error?.message || "Failed to fetch privacy policy"
    );
  }
});

/**
 * Slice
 */
const planPolicySlice = createSlice({
  name: "planPolicy",
  initialState,
  reducers: {
    setPrivacyPolicy: (state, action: PayloadAction<PrivacyPolicy>) => {
      state.privacy_policy = action.payload;
    },

    clearPrivacyPolicy: (state) => {
      state.privacy_policy = null;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchPlanPolicy.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchPlanPolicy.fulfilled, (state, action) => {
        state.privacy_policy = action.payload;
        state.status = "succeeded";
      })

      .addCase(fetchPlanPolicy.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || action.error.message || "Failed to fetch privacy policy";
      });
  },
});

/**
 * Actions
 */
export const {
  setPrivacyPolicy,
  clearPrivacyPolicy,
} = planPolicySlice.actions;

/**
 * Reducer
 */
export default planPolicySlice.reducer;