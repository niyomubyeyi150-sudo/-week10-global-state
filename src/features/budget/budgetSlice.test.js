
import { describe, it, expect } from "vitest";

import budgetReducer, {
  budgetLimitUpdated,
  selectTotalBudget,
  selectTotalSpent,
  selectRemainingBudget,
  selectBudgetProgress,
  selectIsOverBudget,
  selectActivityCosts,
} from "./budgetSlice";

function createState(totalBudget = 100000, activities = []) {
  return {
    budget: { totalBudget },
    itinerary: { activities },
  };
}

describe("budget reducer", () => {
  it("updates the total budget", () => {
    const state = budgetReducer(
      undefined,
      budgetLimitUpdated(750000)
    );

    expect(state.totalBudget).toBe(750000);
  });

  it("rejects negative budget values", () => {
    const initialState = { totalBudget: 500000 };

    const state = budgetReducer(
      initialState,
      budgetLimitUpdated(-1000)
    );

    expect(state.totalBudget).toBe(500000);
  });
});

describe("budget selectors", () => {
  it("returns the total budget", () => {
    const state = createState(200000);

    expect(selectTotalBudget(state)).toBe(200000);
  });

  it("calculates total spending", () => {
    const state = createState(100000, [
      { id: "1", name: "Museum", cost: 15000 },
      { id: "2", name: "Hotel", cost: 35000 },
    ]);

    expect(selectTotalSpent(state)).toBe(50000);
  });

  it("calculates the remaining budget", () => {
    const state = createState(100000, [
      { id: "1", name: "Museum", cost: 20000 },
      { id: "2", name: "Hotel", cost: 30000 },
    ]);

    expect(selectRemainingBudget(state)).toBe(50000);
  });

  it("calculates budget progress as a percentage", () => {
    const state = createState(100000, [
      { id: "1", name: "Museum", cost: 25000 },
    ]);

    expect(selectBudgetProgress(state)).toBe(25);
  });

  it("detects when spending exceeds the budget", () => {
    const state = createState(50000, [
      { id: "1", name: "Hotel", cost: 40000 },
      { id: "2", name: "Tour", cost: 20000 },
    ]);

    expect(selectIsOverBudget(state)).toBe(true);
  });

  it("returns false when spending is within budget", () => {
    const state = createState(100000, [
      { id: "1", name: "Hotel", cost: 40000 },
    ]);

    expect(selectIsOverBudget(state)).toBe(false);
  });

  it("returns individual activity costs", () => {
    const state = createState(100000, [
      { id: "1", name: "Museum", cost: 15000 },
      { id: "2", name: "Hotel", cost: 35000 },
    ]);

    expect(selectActivityCosts(state)).toEqual([
      { id: "1", name: "Museum", cost: 15000 },
      { id: "2", name: "Hotel", cost: 35000 },
    ]);
  });
});
