
import { describe, it, expect } from "vitest";

import preferencesReducer, {
  themeChanged,
  currencyChanged,
  selectTheme,
  selectCurrency,
} from "./preferencesSlice";

describe("preferencesSlice", () => {
  const initialState = {
    theme: "light",
    currency: "RWF",
  };

  it("returns the initial preferences", () => {
    expect(preferencesReducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("changes the theme to dark", () => {
    const state = preferencesReducer(initialState, themeChanged("dark"));

    expect(state.theme).toBe("dark");
  });

  it("changes the theme to light", () => {
    const darkState = {
      ...initialState,
      theme: "dark",
    };

    const state = preferencesReducer(darkState, themeChanged("light"));

    expect(state.theme).toBe("light");
  });

  it("rejects an invalid theme", () => {
    const state = preferencesReducer(
      initialState,
      themeChanged("blue")
    );

    expect(state.theme).toBe("light");
  });

  it("changes the currency to USD", () => {
    const state = preferencesReducer(initialState, currencyChanged("USD"));

    expect(state.currency).toBe("USD");
  });

  it("changes the currency to RWF", () => {
    const usdState = {
      ...initialState,
      currency: "USD",
    };

    const state = preferencesReducer(
      usdState,
      currencyChanged("RWF")
    );

    expect(state.currency).toBe("RWF");
  });

  it("rejects an invalid currency", () => {
    const state = preferencesReducer(
      initialState,
      currencyChanged("EUR")
    );

    expect(state.currency).toBe("RWF");
  });

  it("selects the current theme", () => {
    const state = {
      preferences: {
        theme: "dark",
        currency: "RWF",
      },
    };

    expect(selectTheme(state)).toBe("dark");
  });

  it("selects the current currency", () => {
    const state = {
      preferences: {
        theme: "light",
        currency: "USD",
      },
    };

    expect(selectCurrency(state)).toBe("USD");
  });
});
