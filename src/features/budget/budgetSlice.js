
import { createSlice, createSelector } from "@reduxjs/toolkit";
import { selectAllActivities } from "../itinerary/itinerarySlice";

const initialState = {
  totalBudget: 500000,
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,

  reducers: {
    budgetLimitUpdated: (state, action) => {
      const newBudget = Number(action.payload);

      if (Number.isFinite(newBudget) && newBudget >= 0) {
        state.totalBudget = newBudget;
      }
    },
  },
});

export const { budgetLimitUpdated } = budgetSlice.actions;

// Read the total budget
export const selectTotalBudget = (state) => state.budget.totalBudget;

// Calculate total activity spending
export const selectTotalSpent = createSelector(
  [selectAllActivities],
  (activities) =>
    activities.reduce(
      (total, activity) => total + (Number(activity.cost) || 0),
      0
    )
);

// Calculate remaining budget
export const selectRemainingBudget = createSelector(
  [selectTotalBudget, selectTotalSpent],
  (budget, spent) => budget - spent
);

// Calculate budget progress
export const selectBudgetProgress = createSelector(
  [selectTotalBudget, selectTotalSpent],
  (budget, spent) => {
    if (budget <= 0) {
      return spent > 0 ? 100 : 0;
    }

    return Math.min((spent / budget) * 100, 100);
  }
);

// Check whether spending exceeds the budget
export const selectIsOverBudget = createSelector(
  [selectTotalBudget, selectTotalSpent],
  (budget, spent) => spent > budget
);

// Get individual activity costs
export const selectActivityCosts = createSelector(
  [selectAllActivities],
  (activities) =>
    activities.map((activity) => ({
      id: activity.id,
      name: activity.name,
      cost: Number(activity.cost) || 0,
    }))
);

export default budgetSlice.reducer;
