# Rwanda Explorer Trips

**Discover Rwanda. Plan your journey. Manage your travel.**

Rwanda Explorer Trips is a travel planning application that helps users discover destinations across Rwanda, build day-by-day itineraries, manage travel budgets, and submit bookings.

Built with React, Redux Toolkit, React Context, and TanStack Query as part of the SheCanCode Week 10 Global State Management assignment.

**Student:** Nadine NIYOMUBYEYI

## Project Links

- **Live Application:** [Rwanda Explorer Trips](https://week10-global-state-acmer1.vercel.app/)
- **GitHub Repository:** [week10-global-state](https://github.com/niyomubyeyi150-sudo/-week10-global-state.git)
- **Demo Video:** Add your video link here.

## Features

### Explore destinations
- Browse destinations across Rwanda.
- Search destinations by name or description.
- Filter destinations by region and experience type.
- Keep filters in the URL so filtered views can be shared.
- View destination information, estimated costs, and the best time to visit.
- Add destinations to your itinerary.

### Itinerary management
- Organize activities into travel days.
- Add and remove activities.
- Reorder activities within a day.
- Move activities between days.
- Add notes to itinerary activities.

### Budget management
- Set a total travel budget.
- Track estimated activity costs.
- View total spending and remaining budget.
- Monitor budget usage with a progress indicator.
- Receive an over-budget warning.
- Display costs in Rwandan Francs (RWF) or US Dollars (USD).

### Booking and checkout
- Enter traveller information.
- Review booking details before confirmation.
- Submit bookings through a simulated API.
- Handle loading, success, and failure states.
- Retry failed bookings.
- Clear the itinerary after a successful booking.

### Authentication
- Sign in using a name and email address.
- Display the signed-in user's information.
- Log out and reset itinerary and booking state.

### Preferences
- Switch between light and dark themes.
- Change the displayed currency between RWF and USD.

### State persistence
- Save itinerary, budget, and preferences in browser local storage.
- Restore persisted application state after refreshing the page.
- Keep authentication and booking state out of persistent storage.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| Vite | Development server and build tool |
| Tailwind CSS v4 | Styling and responsive layouts |
| Redux Toolkit | Managing shared application state |
| React Redux | Connecting React components to Redux |
| React Context API | Managing authentication state |
| TanStack Query | Fetching and managing server data |
| React Router | Application navigation and URL filters |
| Axios | Handling API requests |
| Lucide React | Interface icons |
| Vitest | Testing reducers and selectors |

## State Management Strategy

The application uses different state-management tools according to the type of data being managed.

| Piece of state | Kind | Tool | Justification |
|---|---|---|---|
| Destination data | Server state | TanStack Query | Handles fetching, caching, loading, and error states |
| Destination search term | Local UI state | React `useState` | Only needed on the destinations page |
| Selected region | URL state | React Router `useSearchParams` | Makes filters shareable and bookmarkable |
| Selected experience type | URL state | React Router `useSearchParams` | Keeps filter selection in the URL |
| Itinerary activities | Shared client state | Redux Toolkit | Used across destinations, itinerary, budget, and checkout |
| Itinerary days | Shared client state | Redux Toolkit | Shared across itinerary-related pages |
| Activity notes and ordering | Shared client state | Redux Toolkit | Keeps itinerary changes consistent |
| Total travel budget | Shared client state | Redux Toolkit | Used for budget calculations and tracking |
| Booking status | Asynchronous client state | Redux Toolkit and `createAsyncThunk` | Manages pending, successful, and failed requests |
| Booking result and error | Shared client state | Redux Toolkit | Makes booking results available to checkout |
| Authenticated user | Session state | React Context | Shares user information and authentication functions |
| Theme preference | Shared client state | Redux Toolkit | Keeps theme consistent across pages |
| Currency preference | Shared client state | Redux Toolkit | Keeps displayed currency consistent |
| Traveller form values | Local form state | React component state | Only needed during checkout |
| Persisted itinerary, budget, and preferences | Persistent client state | Browser `localStorage` | Restores selected state after refreshing |

Memoized selectors created with `createSelector` calculate derived values such as total spending, remaining budget, budget progress, and itinerary information.

## Redux Data Flow: Add Activity to Day

The following diagram shows how adding a destination to an itinerary updates the Redux store.

```mermaid
flowchart TD
    A[User selects a destination] --> B[Clicks Add to Itinerary]
    B --> C[DestinationsPage dispatches activityAdded]
    C --> D[Prepare callback generates ID and timestamp]
    D --> E[Itinerary reducer receives action]
    E --> F{Does the target day exist?}
    F -->|Yes| G[Add activity to itinerary]
    F -->|No| H[Keep state unchanged]
    G --> I[Redux store updates]
    I --> J[Selectors provide updated state]
    J --> K[React components re-render]
    K --> L[Destination button shows Added to Day 1]
    K --> M[Itinerary and budget display updated information]
    I --> N[Selected state is saved to localStorage]
```

### How the flow works

1. The user selects a destination.
2. Clicking **Add to itinerary** dispatches `activityAdded`.
3. The prepare callback generates a unique activity ID and timestamp.
4. The reducer checks the target day and adds the activity.
5. Redux updates the store.
6. Components receive updated data through exported selectors.
7. The destination button, itinerary, and budget information update.
8. The store subscription schedules persistence of the selected state.

## Redux Slices: Actions and Selectors

### 1. Itinerary Slice

**File:** `src/features/itinerary/itinerarySlice.js`

Manages travel days and itinerary activities.

**Actions**

| Action | Purpose |
|---|---|
| `activityAdded` | Adds an activity to a day |
| `activityRemoved` | Removes an activity |
| `activityMoved` | Moves an activity to another day |
| `activityReordered` | Changes activity order |
| `activityNotesUpdated` | Updates activity notes |
| `dayAdded` | Adds a new itinerary day |

**Selectors**

- `selectAllActivities`
- `selectAllDays`
- `selectActivityCount`
- `selectDayCount`
- `selectItineraryIsEmpty`
- `selectActivitiesForDay`

**Cross-slice behavior:** The itinerary resets after a successful booking and when the user logs out.

### 2. Budget Slice

**File:** `src/features/budget/budgetSlice.js`

Manages the total travel budget and calculates spending using itinerary activities.

**Action**

- `budgetLimitUpdated` – updates the total budget.

**Selectors**

- `selectTotalBudget`
- `selectTotalSpent`
- `selectRemainingBudget`
- `selectBudgetProgress`
- `selectIsOverBudget`
- `selectActivityCosts`

Memoized selectors use `createSelector` to calculate derived values instead of storing duplicated totals.

### 3. Booking Slice

**File:** `src/features/booking/bookingSlice.js`

