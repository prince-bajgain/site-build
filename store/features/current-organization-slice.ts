import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CurrentOrganizationState = {
  uniqueIdentifier: string | null;
  templateId: number | null;
  frontendDomain: string | null;
  organizationId: number | null;
  domain: string | null;
  isLoaded: boolean;
};

const initialState: CurrentOrganizationState = {
  uniqueIdentifier: null,
  templateId: null,
  frontendDomain: null,
  organizationId: null,
  domain: null,
  isLoaded: false,
};

const currentOrganizationSlice = createSlice({
  name: "currentOrganization",
  initialState,
  reducers: {
    setCurrentOrganization: (
      state,
      action: PayloadAction<Omit<CurrentOrganizationState, "isLoaded">>,
    ) => {
      state.uniqueIdentifier = action.payload.uniqueIdentifier;
      state.templateId = action.payload.templateId;
      state.frontendDomain = action.payload.frontendDomain;
      state.organizationId = action.payload.organizationId;
      state.domain = action.payload.domain;
      state.isLoaded = true;
    },
    clearCurrentOrganization: () => ({
      ...initialState,
    }),
  },
});

export const { setCurrentOrganization, clearCurrentOrganization } =
  currentOrganizationSlice.actions;

export default currentOrganizationSlice.reducer;
