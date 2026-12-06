
import {
  createSlice,
  createSelector,
  nanoid,
} from "@reduxjs/toolkit";

import { loggedOut } from "../../app/sessionActions";
import { createBooking } from "../booking/bookingSlice";

// Initial itinerary state
const initialState = {
  activities: [],
  days: [
    { id: "day-1", title: "Day 1", order: 0 },
    { id: "day-2", title: "Day 2", order: 1 },
    { id: "day-3", title: "Day 3", order: 2 },
  ],
};

const itinerarySlice = createSlice({
  name: "itinerary",
  initialState,

  reducers: {
    // Add an activity to a selected day
    activityAdded: {
      reducer(state, action) {
        const activity = action.payload;

        const dayExists = state.days.some(
          (day) => day.id === activity.dayId
        );

        if (!dayExists) return;

        const dayActivities = state.activities.filter(
          (item) => item.dayId === activity.dayId
        );

        state.activities.push({
          ...activity,
          order: dayActivities.length,
        });
      },

      prepare(activity) {
        return {
          payload: {
            id: nanoid(),
            destinationId: activity.destinationId,
            name: activity.name,
            dayId: activity.dayId,
            cost: Number(activity.cost) || 0,
            notes: "",
            createdAt: new Date().toISOString(),
          },
        };
      },
    },

    // Remove an activity
    activityRemoved(state, action) {
      const activityId = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (!activity) return;

      const dayId = activity.dayId;

      state.activities = state.activities.filter(
        (item) => item.id !== activityId
      );

      state.activities
        .filter((item) => item.dayId === dayId)
        .sort((a, b) => a.order - b.order)
        .forEach((item, index) => {
          item.order = index;
        });
    },

    // Move an activity to another day
    activityMoved(state, action) {
      const { activityId, targetDayId } = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      const targetDayExists = state.days.some(
        (day) => day.id === targetDayId
      );

      if (!activity || !targetDayExists) return;

      const originalDayId = activity.dayId;

      if (originalDayId === targetDayId) return;

      const targetActivities = state.activities.filter(
        (item) => item.dayId === targetDayId
      );

      activity.dayId = targetDayId;
      activity.order = targetActivities.length;

      [originalDayId, targetDayId].forEach((dayId) => {
        state.activities
          .filter((item) => item.dayId === dayId)
          .sort((a, b) => a.order - b.order)
          .forEach((item, index) => {
            item.order = index;
          });
      });
    },

    // Reorder an activity within its day
    activityReordered(state, action) {
      const { activityId, direction } = action.payload;

      if (!["up", "down"].includes(direction)) return;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (!activity) return;

      const dayActivities = state.activities
        .filter((item) => item.dayId === activity.dayId)
        .sort((a, b) => a.order - b.order);

      const currentIndex = dayActivities.findIndex(
        (item) => item.id === activityId
      );

      const nextIndex =
        direction === "up"
          ? currentIndex - 1
          : currentIndex + 1;

      if (
        nextIndex < 0 ||
        nextIndex >= dayActivities.length
      ) {
        return;
      }

      const otherActivity = dayActivities[nextIndex];

      const currentOrder = activity.order;

      activity.order = otherActivity.order;
      otherActivity.order = currentOrder;
    },

    // Update activity notes
    activityNotesUpdated(state, action) {
      const { activityId, notes } = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (activity) {
        activity.notes = notes;
      }
    },

    // Add another day
    dayAdded: {
      reducer(state, action) {
        const nextOrder = state.days.length;

        state.days.push({
          id: action.payload.id,
          title: `Day ${nextOrder + 1}`,
          order: nextOrder,
        });
      },

      prepare() {
        return {
          payload: {
            id: nanoid(),
          },
        };
      },
    },
  },

  // Respond to actions from other features
  extraReducers: (builder) => {
    builder
      // Clear itinerary after a successful booking
      .addCase(createBooking.fulfilled, () => initialState)

      // Clear itinerary when the user logs out
      .addCase(loggedOut, () => initialState);
  },
});

// Export actions
export const {
  activityAdded,
  activityRemoved,
  activityMoved,
  activityReordered,
  activityNotesUpdated,
  dayAdded,
} = itinerarySlice.actions;

// Basic selectors
export const selectAllActivities = (state) =>
  state.itinerary.activities;

export const selectAllDays = (state) =>
  state.itinerary.days;

// Memoized selector: activity count
export const selectActivityCount = createSelector(
  [selectAllActivities],
  (activities) => activities.length
);

// Memoized selector: day count
export const selectDayCount = createSelector(
  [selectAllDays],
  (days) => days.length
);

// Memoized selector: empty itinerary
export const selectItineraryIsEmpty = createSelector(
  [selectAllActivities],
  (activities) => activities.length === 0
);

// Memoized selector: activities for a selected day
export const selectActivitiesForDay = createSelector(
  [
    selectAllActivities,
    (_state, dayId) => dayId,
  ],
  (activities, dayId) => {
    if (!dayId) return [];

    return activities
      .filter((activity) => activity.dayId === dayId)
      .toSorted((a, b) => a.order - b.order);
  }
);

export default itinerarySlice.reducer;
