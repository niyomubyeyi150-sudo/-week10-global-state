
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "light",
  currency: "RWF",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    themeChanged: (state, action) => {
      if (["light", "dark"].includes(action.payload)) {
        state.theme = action.payload;
      }
    },

    currencyChanged: (state, action) => {
      if (["RWF", "USD"].includes(action.payload)) {
        state.currency = action.payload;
      }
    },
  },
});

export const { themeChanged, currencyChanged } =
  preferencesSlice.actions;

export const selectTheme = (state) => state.preferences.theme;
export const selectCurrency = (state) => state.preferences.currency;

export default preferencesSlice.reducer;
