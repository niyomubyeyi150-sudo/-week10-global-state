
import { describe, it, expect } from "vitest";

import bookingReducer, {
  createBooking,
  bookingReset,
  selectBookingStatus,
  selectBooking,
  selectBookingError,
} from "./bookingSlice";

import { loggedOut } from "../../app/sessionActions";

const initialState = {
  status: "idle",
  booking: null,
  error: null,
};

const bookingData = {
  name: "Test Traveller",
  email: "traveller@example.com",
};

describe("booking reducer", () => {
  it("starts with an idle booking state", () => {
    expect(bookingReducer(undefined, { type: "unknown" })).toEqual(
      initialState
    );
  });

  it("sets status to submitting when a booking starts", () => {
    const stateWithOldData = {
      status: "failed",
      booking: { reference: "OLD-123" },
      error: "Previous error",
    };

    const action = createBooking.pending("request-1", bookingData);
    const newState = bookingReducer(stateWithOldData, action);

    expect(newState.status).toBe("submitting");
    expect(newState.booking).toBeNull();
    expect(newState.error).toBeNull();
  });

  it("stores booking details when booking succeeds", () => {
    const booking = {
      reference: "RWT-12345",
      name: "Test Traveller",
    };

    const action = createBooking.fulfilled(
      booking,
      "request-1",
      bookingData
    );

    const newState = bookingReducer(initialState, action);

    expect(newState.status).toBe("succeeded");
    expect(newState.booking).toEqual(booking);
    expect(newState.error).toBeNull();
  });

  it("stores the error when booking fails", () => {
    const action = createBooking.rejected(
      null,
      "request-1",
      bookingData,
      "Payment could not be completed."
    );

    const newState = bookingReducer(initialState, action);

    expect(newState.status).toBe("failed");
    expect(newState.error).toBe("Payment could not be completed.");
  });

  it("uses a fallback message when no rejection payload exists", () => {
    const action = createBooking.rejected(
      new Error("Network error"),
      "request-1",
      bookingData
    );

    const newState = bookingReducer(initialState, action);

    expect(newState.status).toBe("failed");
    expect(newState.error).toBe("Booking failed. Please try again.");
  });

  it("resets booking state when bookingReset is dispatched", () => {
    const completedState = {
      status: "succeeded",
      booking: { reference: "RWT-12345" },
      error: null,
    };

    expect(bookingReducer(completedState, bookingReset())).toEqual(
      initialState
    );
  });

  it("resets booking state when the user logs out", () => {
    const completedState = {
      status: "succeeded",
      booking: { reference: "RWT-12345" },
      error: null,
    };

    expect(bookingReducer(completedState, loggedOut())).toEqual(
      initialState
    );
  });
});

describe("booking selectors", () => {
  const state = {
    booking: {
      status: "succeeded",
      booking: { reference: "RWT-12345" },
      error: null,
    },
  };

  it("selects the booking status", () => {
    expect(selectBookingStatus(state)).toBe("succeeded");
  });

  it("selects the booking details", () => {
    expect(selectBooking(state)).toEqual({
      reference: "RWT-12345",
    });
  });

  it("selects the booking error", () => {
    const failedState = {
      booking: {
        status: "failed",
        booking: null,
        error: "Booking failed.",
      },
    };

    expect(selectBookingError(failedState)).toBe("Booking failed.");
  });
});
