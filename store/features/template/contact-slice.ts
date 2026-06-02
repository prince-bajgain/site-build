import { createContactMessage, getContactInfo } from "@/services/public/contact.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// Contact Info
type ContactInfo = {
  id: number;
  created_at: string;
  updated_at: string;

  phone_number1: string | null;
  phone_number2: string | null;

  email1: string | null;
  email2: string | null;

  address1: string | null;
  address2: string | null;

  facebook_link: string | null;
  insta_link: string | null;
  tiktok_link: string | null;
  whatsapp_link: string | null;

  imap: string | null;
  short_info: string | null;
};

// Contact Info Response
 type ContactInfoResponse = {
  status: string;
  message: string;
  data: ContactInfo;
};

// Contact Message
 type ContactMessage = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  email: string;
  message: string;
};

// Create Contact Message
 type CreateContactMessage = {
  name: string;
  email: string;
  message: string;
};

type contactState = {
  contactInfo: ContactInfo | null;
  contactMessages: ContactMessage[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: contactState = {
  contactInfo: null,
  contactMessages: [],
  status: "idle",
  error: null,
};


// fetch contact info
export const fetchContactInfo = createAsyncThunk(
  "contact/fetchContactInfo",
  async () => {
    const response = await getContactInfo();
    return response;
  }
);

// Create contact message
export const addContactMessage = createAsyncThunk(
    "contact/addContactMessage",
    async (payload: CreateContactMessage) => {
        const response = await createContactMessage(payload);
        return response;
    }
);


const normalizeContactInfoPayload = (payload: any): ContactInfo | null => {
  if (!payload) return null;
  if (typeof payload === "object" && "data" in payload && payload.data) {
    return payload.data;
  }
  return payload;
};

const contactSlice = createSlice({
    name: "contact",
    initialState,
    reducers: {
       setContactInfo: (
         state,
         action: PayloadAction<ContactInfo | ContactInfoResponse | any>,
       ) => {
         state.contactInfo = normalizeContactInfoPayload(action.payload);
         state.status = "idle";
         state.error = null;
       },
       setContactMessages: (state, action: PayloadAction<ContactMessage[]>) => {
         state.contactMessages = action.payload;
       },
       setStatus: (state, action: PayloadAction<"idle" | "loading" | "succeeded" | "failed">) => {
         state.status = action.payload;
       },
       setError: (state, action: PayloadAction<string | null>) => {
         state.error = action.payload;
       },
       clearContactState: () => initialState,
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchContactInfo.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchContactInfo.fulfilled, (state, action) => {
                state.contactInfo = normalizeContactInfoPayload(action.payload);
                state.status = "succeeded";
            })
            .addCase(fetchContactInfo.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message ?? "Failed to load contact info";
            })
            .addCase(addContactMessage.pending, (state) => {
                state.status = "loading";
            })
            .addCase(addContactMessage.fulfilled, (state, action) => {
                state.contactMessages.push(action.payload);
                state.status = "succeeded";
            })
            .addCase(addContactMessage.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message ?? "Failed to send contact message";
            })
    }
});

export const { setContactInfo, setContactMessages, setStatus, setError, clearContactState } = contactSlice.actions;

export const selectContactInfo = (state: { contact: contactState }) => state.contact.contactInfo;
export const selectContactMessages = (state: { contact: contactState }) => state.contact.contactMessages;
export const selectStatus = (state: { contact: contactState }) => state.contact.status;
export const selectError = (state: { contact: contactState }) => state.contact.error;

export type {CreateContactMessage,contactState,ContactInfo,ContactMessage,ContactInfoResponse};

export default contactSlice.reducer;
