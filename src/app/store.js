
import { configureStore } from "@reduxjs/toolkit";

import itineraryReducer from "../features/itinerary/itinerarySlice";
import budgetReducer from "../features/budget/budgetSlice";
import bookingReducer from "../features/booking/bookingSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

const STORAGE_KEY = "rwanda-explorer-state";

// Load only the state that should survive a refresh.
function loadPersistedState() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (!savedState) return undefined;

    const parsedState = JSON.parse(savedState);

    return {
      itinerary:
        parsedState.itinerary &&
        Array.isArray(parsedState.itinerary.activities) &&
        Array.isArray(parsedState.itinerary.days)
          ? parsedState.itinerary
          : undefined,

      budget:
        parsedState.budget &&
        Number.isFinite(parsedState.budget.totalBudget)
          ? parsedState.budget
          : undefined,

      preferences:
        parsedState.preferences &&
        ["light", "dark"].includes(parsedState.preferences.theme) &&
        ["RWF", "USD"].includes(parsedState.preferences.currency)
          ? parsedState.preferences
          : undefined,
    };
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    itinerary: itineraryReducer,
    budget: budgetReducer,
    booking: bookingReducer,
    preferences: preferencesReducer,
  },

  preloadedState: loadPersistedState(),
});

// Save only itinerary, budget, and preferences.
// Booking and authentication are deliberately excluded.
let persistTimer;

store.subscribe(() => {
  clearTimeout(persistTimer);

  persistTimer = setTimeout(() => {
    try {
      const { itinerary, budget, preferences } = store.getState();

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          itinerary,
          budget,
          preferences,
        })
      );
    } catch (error) {
      console.error("Could not save application state:", error);
    }
  }, 300);
});
