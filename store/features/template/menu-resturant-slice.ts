import {
  getMenuItems,
  getMenuItemsByCategory,
} from "@/services/public/menu.api";
import type {
  MenuItem,
  MenuItemsByCategoryResponse,
} from "@/schema/public/menu";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// Types
type RestaurantMenuState = {
  menu_items: MenuItem[];
  menu_items_by_category: MenuItemsByCategoryResponse | null;

  menuStatus: "idle" | "loading" | "succeeded" | "failed";
  categoryStatus: "idle" | "loading" | "succeeded" | "failed";

  error: string | null;
};

// Thunks
export const fetchRestaurantMenu = createAsyncThunk(
  "restaurantMenu/fetchRestaurantMenu",
  async () => {
    return await getMenuItems();
  }
);

export const fetchRestaurantMenuByCategory = createAsyncThunk(
  "restaurantMenu/fetchRestaurantMenuByCategory",
  async (slug: string) => {
    return await getMenuItemsByCategory(slug);
  }
);

// Initial State
const initialState: RestaurantMenuState = {
  menu_items: [],
  menu_items_by_category: null,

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

    setMenuItemsByCategory: (
      state,
      action: PayloadAction<MenuItemsByCategoryResponse | null>
    ) => {
      state.menu_items_by_category = action.payload;
    },

    clearRestaurantMenu: () => initialState,
  },

  extraReducers: (builder) => {
    builder

      // ALL MENU
      .addCase(fetchRestaurantMenu.pending, (state) => {
        state.menuStatus = "loading";
      })
      .addCase(fetchRestaurantMenu.fulfilled, (state, action) => {
        // ✅ FIXED
      state.menu_items = [action.payload];
        state.menuStatus = "succeeded";
      })
      .addCase(fetchRestaurantMenu.rejected, (state, action) => {
        state.menuStatus = "failed";
        state.error = action.error.message ?? "Failed";
      })

      // CATEGORY MENU
      .addCase(fetchRestaurantMenuByCategory.pending, (state) => {
        state.categoryStatus = "loading";
      })
      .addCase(fetchRestaurantMenuByCategory.fulfilled, (state, action) => {
        state.menu_items_by_category = action.payload;
        state.categoryStatus = "succeeded";
      })
      .addCase(fetchRestaurantMenuByCategory.rejected, (state, action) => {
        state.categoryStatus = "failed";
        state.error = action.error.message ?? "Failed";
      });
  },
});

export const { setMenuItems, setMenuItemsByCategory, clearRestaurantMenu } =
  restaurantMenuSlice.actions;

export default restaurantMenuSlice.reducer;