
import { configureStore } from "@reduxjs/toolkit";

import itineraryReducer from "../features/itinerary/itinerarySlice";
import budgetReducer from "../features/budget/budgetSlice";
import bookingReducer from "../features/booking/bookingSlice";
import preferencesReducer from "../features/preferences/preferencesSlice";

export const store = configureStore({
  reducer: {
    itinerary: itineraryReducer,
    budget: budgetReducer,
    booking: bookingReducer,
    preferences: preferencesReducer,
  },
});
