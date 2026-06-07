import { getMenuCategories, getMenuItems } from "@/services/public/menu.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// Types
type MenuItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  price: number;
  type: string;
  is_visible: boolean;
  category: number;
};

type MenuCategory = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
};

type RestaurantMenuState = {
  menu_categories: MenuCategory[];
  menu_items: MenuItem[];

  menuStatus:
  | "idle"
  | "loading"
  | "succeeded"
  | "failed";

  categoryStatus:
  | "idle"
  | "loading"
  | "succeeded"
  | "failed";

  error: string | null;
};

// Thunks
export const fetchRestaurantMenu = createAsyncThunk(
  "restaurantMenu/fetchRestaurantMenu",
  async () => {
    const response = await getMenuItems();
    // console.log("API Response:", response.results);
    return response.results;
  }
);

export const fetchRestaurantMenuCategories = createAsyncThunk(
  "restaurantMenu/fetchRestaurantMenuCategories",
  async () => {
    return await getMenuCategories();
  }
);

// Initial State
const initialState: RestaurantMenuState = {
  menu_categories: [],
  menu_items: [],

  menuStatus: "idle",
  categoryStatus: "idle",

  error: null,
};

// Slice
const restaurantMenuSlice = createSlice({
  name: "restaurantMenu",
  initialState,
  reducers: {
    setMenuItems: (state, action: PayloadAction<MenuItem[]>) => {
      state.menu_items = action.payload;
    },

    setMenuCategories: (
      state,
      action: PayloadAction<MenuCategory[]>
    ) => {
      state.menu_categories = action.payload;
    },

    clearRestaurantMenu: () => initialState,
  },

  extraReducers: (builder) => {
    builder

      // Menu Items
      .addCase(fetchRestaurantMenu.pending, (state) => {
        state.menuStatus = "loading";
      })

      .addCase(fetchRestaurantMenu.fulfilled, (state, action) => {
        state.menu_items = action.payload;
        state.menuStatus = "succeeded";
      })

      .addCase(fetchRestaurantMenu.rejected, (state, action) => {
        state.menuStatus = "failed";
        state.error = action.error.message ?? "Failed";
      })

      // Categories
      .addCase(fetchRestaurantMenuCategories.pending, (state) => {
        state.categoryStatus = "loading";
      })

      .addCase(fetchRestaurantMenuCategories.fulfilled, (state, action) => {
        state.menu_categories = action.payload;
        state.categoryStatus = "succeeded";
      })

      .addCase(fetchRestaurantMenuCategories.rejected, (state, action) => {
        state.categoryStatus = "failed";
        state.error = action.error.message ?? "Failed";
      })
  },
});

export const {
  setMenuItems,
  setMenuCategories,
  clearRestaurantMenu,
} = restaurantMenuSlice.actions;

export type {
  MenuItem,
  MenuCategory,
  RestaurantMenuState
}
export default restaurantMenuSlice.reducer;