
import { describe, it, expect } from "vitest";

import itineraryReducer, {
  activityAdded,
  activityRemoved,
  activityMoved,
  activityReordered,
  selectActivityCount,
  selectDayCount,
  selectItineraryIsEmpty,
  selectActivitiesForDay,
} from "./itinerarySlice";

// Helper to create a small test itinerary
function createTestState() {
  let state = itineraryReducer(undefined, { type: "test/init" });

  state = itineraryReducer(
    state,
    activityAdded({
      destinationId: "kigali",
      name: "Visit Kigali",
      dayId: "day-1",
      cost: 15000,
    })
  );

  state = itineraryReducer(
    state,
    activityAdded({
      destinationId: "musanze",
      name: "Visit Musanze",
      dayId: "day-1",
      cost: 25000,
    })
  );

  return state;
}

describe("itinerary reducer", () => {
  it("adds an activity with a generated ID", () => {
    const state = itineraryReducer(
      undefined,
      activityAdded({
        destinationId: "kigali",
        name: "Visit Kigali",
        dayId: "day-1",
        cost: 15000,
      })
    );

    expect(state.activities).toHaveLength(1);
    expect(state.activities[0].id).toBeTruthy();
    expect(state.activities[0].name).toBe("Visit Kigali");
    expect(state.activities[0].dayId).toBe("day-1");
    expect(state.activities[0].cost).toBe(15000);
    expect(state.activities[0].notes).toBe("");
  });

  it("removes an activity", () => {
    const initialState = createTestState();
    const activityId = initialState.activities[0].id;

    const state = itineraryReducer(
      initialState,
      activityRemoved(activityId)
    );

    expect(state.activities).toHaveLength(1);
    expect(state.activities[0].name).toBe("Visit Musanze");
  });

  it("moves an activity to another day", () => {
    const initialState = createTestState();
    const activityId = initialState.activities[0].id;

    const state = itineraryReducer(
      initialState,
      activityMoved({
        activityId,
        targetDayId: "day-2",
      })
    );

    const movedActivity = state.activities.find(
      (activity) => activity.id === activityId
    );

    expect(movedActivity.dayId).toBe("day-2");
    expect(movedActivity.order).toBe(0);
  });

  it("reorders activities within a day", () => {
    const initialState = createTestState();
    const firstActivityId = initialState.activities[0].id;

    const state = itineraryReducer(
      initialState,
      activityReordered({
        activityId: firstActivityId,
        direction: "down",
      })
    );

    const orderedActivities = state.activities
      .slice()
      .sort((a, b) => a.order - b.order);

    expect(orderedActivities[0].name).toBe("Visit Musanze");
    expect(orderedActivities[1].name).toBe("Visit Kigali");
  });

  it("does not mutate the previous state", () => {
    const previousState = createTestState();
    const previousSnapshot = JSON.stringify(previousState);

    const nextState = itineraryReducer(
      previousState,
      activityAdded({
        destinationId: "rubavu",
        name: "Visit Rubavu",
        dayId: "day-2",
        cost: 20000,
      })
    );

    expect(JSON.stringify(previousState)).toBe(previousSnapshot);
    expect(nextState).not.toBe(previousState);
    expect(nextState.activities).toHaveLength(3);
    expect(previousState.activities).toHaveLength(2);
  });
});

describe("itinerary selectors", () => {
  it("returns the activity count", () => {
    const state = { itinerary: createTestState() };

    expect(selectActivityCount(state)).toBe(2);
  });

  it("returns activities for a day in the correct order", () => {
    const state = { itinerary: createTestState() };

    const activities = selectActivitiesForDay(state, "day-1");

    expect(activities).toHaveLength(2);
    expect(activities[0].name).toBe("Visit Kigali");
    expect(activities[1].name).toBe("Visit Musanze");
  });

  it("identifies an empty itinerary", () => {
    const state = {
      itinerary: itineraryReducer(undefined, {
        type: "test/init",
      }),
    };

    expect(selectItineraryIsEmpty(state)).toBe(true);
    expect(selectDayCount(state)).toBe(3);
  });
});
