import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  getCommonHomePageData,
  type CommonHomePageData,
} from "@/services/public/common-home-page.api";

type HeaderAndHero = {
  id: number;
  created_at: string;
  updated_at: string;
  logo: string | null;
  title: string;
  sub_title: string;
  background_image: string | null;
};

type AboutUs = {
  id: number;
  created_at: string;
  updated_at: string;
  banner_title: string;
  title1: string;
  title2: string | null;
  section_img: string | null;
  team_member_counts: number;
  year_of_establishment: number;
  happy_guests_count: number;
  awards_count: number;
};

type RoomType = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
  starting_price: number;
  image: string | null;
};

 type GuestTestimonials = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  discription: string;
  image: string | null;
}

type ContactInfo = {
  id: number;
  created_at: string;
  updated_at: string;
  phone_number1: string;
  phone_number2: string | null;
  email1: string;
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

type WebsiteContentState = {
  header_and_hero: HeaderAndHero | null;
  awards_and_recognition: Array<Record<string, unknown>>;
  benefits: Array<Record<string, unknown>>;
  testemonials: Array<GuestTestimonials>;
  facilities_home_page: Array<Record<string, unknown>>;
  about_us: AboutUs | null;
  room_types: RoomType[];
  contact_info: ContactInfo | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: WebsiteContentState = {
  header_and_hero: null,
  awards_and_recognition: [],
  benefits: [],
  testemonials: [],
  facilities_home_page: [],
  about_us: null,
  room_types: [],
  contact_info: null,
  status: "idle",
  error: null,
};

export const fetchCommonHomePageData = createAsyncThunk(
  "websiteContent/fetchCommonHomePageData",
  async () => {
    return await getCommonHomePageData();
  },
);

const normalizeWebsiteContentPayload = (payload: any) => {
  if (
    payload &&
    typeof payload === "object" &&
    payload.data &&
    typeof payload.data === "object" &&
    "header_and_hero" in payload.data
  ) {
    return payload.data;
  }
  return payload;
};

const websiteContentSlice = createSlice({
  name: "websiteContent",
  initialState,
  reducers: {
    setWebsiteContent: (
      state,
      action:
        | PayloadAction<Omit<WebsiteContentState, "status" | "error">>
        | any,
    ) => {
      const responsePayload = normalizeWebsiteContentPayload(action.payload);
      state.header_and_hero = responsePayload.header_and_hero;
      state.awards_and_recognition = responsePayload.awards_and_recognition;
      state.benefits = responsePayload.benefits;
      state.testemonials = responsePayload.testemonials;
      state.facilities_home_page = responsePayload.facilities_home_page;
      state.about_us = responsePayload.about_us;
      state.room_types = responsePayload.room_types;
      state.contact_info = responsePayload.contact_info;
      state.status = "succeeded";
      state.error = null;
    },
    setWebsiteContentLoading: (state) => {
      state.status = "loading";
      state.error = null;
    },
    setWebsiteContentError: (state, action: PayloadAction<string>) => {
      state.status = "failed";
      state.error = action.payload;
    },
    clearWebsiteContent: () => ({
      ...initialState,
    }),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommonHomePageData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCommonHomePageData.fulfilled, (state, action) => {
        const responsePayload = normalizeWebsiteContentPayload(action.payload);
        state.header_and_hero = responsePayload.header_and_hero;
        state.awards_and_recognition = responsePayload.awards_and_recognition;
        state.benefits = responsePayload.benefits;
        state.testemonials = responsePayload.testemonials;
        state.facilities_home_page = responsePayload.facilities_home_page;
        state.about_us = responsePayload.about_us;
        state.room_types = responsePayload.room_types;
        state.contact_info = responsePayload.contact_info;
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(fetchCommonHomePageData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load website content";
      });
  },
});

export const {
  setWebsiteContent,
  setWebsiteContentLoading,
  setWebsiteContentError,
  clearWebsiteContent,
} = websiteContentSlice.actions;

export type {
  HeaderAndHero,
  AboutUs,
  RoomType,
  ContactInfo,
  GuestTestimonials,
  WebsiteContentState,
  CommonHomePageData,
};

export default websiteContentSlice.reducer;
