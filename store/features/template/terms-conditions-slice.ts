import { getTermsAndConditions } from "@/services/public/terms_conditions";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

export type TermsAndConditions = {
  id: number;
  created_at: string;
  updated_at: string;
  content: string;
};

export type TermsAndConditionsState = {
  termsAndConditions: TermsAndConditions | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: TermsAndConditionsState = {
  termsAndConditions: null,
  status: "idle",
  error: null,
};

export const fetchTermsAndConditions = createAsyncThunk<
  TermsAndConditions,
  void,
  { rejectValue: string }
>("termsAndConditions/fetchTermsAndConditions", async (_, thunkAPI) => {
  try {
    const response = await getTermsAndConditions();

    const data = response?.data ?? response;

    return data as TermsAndConditions;
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error?.message || "Failed to fetch terms and conditions"
    );
  }
});

const termsAndConditionsSlice = createSlice({
  name: "termsAndConditions",
  initialState,
  reducers: {
    setTermsAndConditions: (
      state,
      action: PayloadAction<TermsAndConditions>
    ) => {
      state.termsAndConditions = action.payload;
    },

    clearTermsAndConditions: (state) => {
      state.termsAndConditions = null;
      state.status = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchTermsAndConditions.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchTermsAndConditions.fulfilled, (state, action) => {
        state.termsAndConditions = action.payload;
        state.status = "succeeded";
      })

      .addCase(fetchTermsAndConditions.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload ||
          action.error.message ||
          "Failed to fetch terms and conditions";
      });
  },
});

export const {
  setTermsAndConditions,
  clearTermsAndConditions,
} = termsAndConditionsSlice.actions;


export default termsAndConditionsSlice.reducer;