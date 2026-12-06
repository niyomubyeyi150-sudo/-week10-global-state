
import { configureStore } from "@reduxjs/toolkit";
import itineraryReducer from "../features/itinerary/itinerarySlice";

export const store = configureStore({
  reducer: {
    itinerary: itineraryReducer,
  },
});
