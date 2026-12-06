
import { createSlice, nanoid } from "@reduxjs/toolkit";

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
    // Add a new activity to a selected day
    activityAdded: {
      reducer(state, action) {
        const activity = action.payload;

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
            cost: activity.cost,
            notes: "",
            createdAt: new Date().toISOString(),
          },
        };
      },
    },

    // Remove an activity and update the remaining order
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

      activity.dayId = targetDayId;

      // Recalculate the order of activities in both days
      [originalDayId, targetDayId].forEach((dayId) => {
        state.activities
          .filter((item) => item.dayId === dayId)
          .sort((a, b) => a.order - b.order)
          .forEach((item, index) => {
            item.order = index;
          });
      });
    },

    // Reorder an activity up or down within its day
    activityReordered(state, action) {
      const { activityId, direction } = action.payload;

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
        direction === "up" ? currentIndex - 1 : currentIndex + 1;

      if (nextIndex < 0 || nextIndex >= dayActivities.length) return;

      const otherActivity = dayActivities[nextIndex];

      const currentOrder = activity.order;
      activity.order = otherActivity.order;
      otherActivity.order = currentOrder;
    },

    // Update an activity's notes
    activityNotesUpdated(state, action) {
      const { activityId, notes } = action.payload;

      const activity = state.activities.find(
        (item) => item.id === activityId
      );

      if (activity) {
        activity.notes = notes;
      }
    },

    // Add another itinerary day
    dayAdded: {
      reducer(state, action) {
        state.days.push({
          id: action.payload.id,
          title: `Day ${state.days.length + 1}`,
          order: state.days.length,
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
});

// Export actions so components can dispatch them
export const {
  activityAdded,
  activityRemoved,
  activityMoved,
  activityReordered,
  activityNotesUpdated,
  dayAdded,
} = itinerarySlice.actions;

// Export reducer so the Redux store can use it
export default itinerarySlice.reducer;
