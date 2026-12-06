
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import { submitBooking as sendBooking } from "../../api/bookingApi";
import { loggedOut } from "../../app/sessionActions";

// Send booking details to the simulated API
export const createBooking = createAsyncThunk(
  "booking/createBooking",
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await sendBooking(bookingData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.message || "Something went wrong. Please try again."
      );
    }
  }
);

const initialState = {
  status: "idle",
  booking: null,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {
    bookingReset: () => initialState,
  },

  extraReducers: (builder) => {
    builder
      // Booking request started
      .addCase(createBooking.pending, (state) => {
        state.status = "submitting";
        state.error = null;
        state.booking = null;
      })

      // Booking completed successfully
      .addCase(createBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.booking = action.payload;
        state.error = null;
      })

      // Booking request failed
      .addCase(createBooking.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || "Booking failed. Please try again.";
      })

      // Reset booking information when the user logs out
      .addCase(loggedOut, () => initialState);
  },
});

export const { bookingReset } = bookingSlice.actions;

// Selectors
export const selectBookingStatus = (state) => state.booking.status;
export const selectBooking = (state) => state.booking.booking;
export const selectBookingError = (state) => state.booking.error;

export default bookingSlice.reducer;
