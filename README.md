# Rwanda Explorer Trips

A travel planning application that helps users discover destinations across Rwanda, build day-by-day itineraries, manage travel budgets, and submit bookings.

Built with React, Redux Toolkit, React Context, and TanStack Query as part of the SheCanCode Week 10 Global State Management assignment.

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

| State | Management tool | Reason |
|---|---|---|
| Destination data | TanStack Query | Handles fetching, caching, and request states |
| Search term | React `useState` | Local to the destinations page |
| Region and experience filters | React Router URL search parameters | Keeps filters shareable through the URL |
| Itinerary | Redux Toolkit | Shared across multiple pages |
| Budget | Redux Toolkit | Shared calculations and budget tracking |
| Booking | Redux Toolkit | Handles asynchronous booking states |
| Authentication | React Context | Provides user information throughout the application |
| Theme and currency | Redux Toolkit | Shared application preferences |
| Persistent state | Browser local storage | Restores selected application state after refresh |

Memoized selectors created with `createSelector` are used for derived values such as total spending, remaining budget, budget progress, and itinerary information.

## Project Structure

```text
src/
├── api/
│   ├── axios.js
│   ├── bookingApi.js
│   └── destinationsApi.js
│
├── app/
│   ├── sessionActions.js
│   └── store.js
│
├── components/
│   └── layout/
│       ├── Header.jsx
│       └── Sidebar.jsx
│
├── context/
│   ├── auth-context.js
│   ├── AuthContext.jsx
│   └── useAuth.js
│
├── features/
│   ├── booking/
│   │   └── bookingSlice.js
│   ├── budget/
│   │   └── budgetSlice.js
│   ├── itinerary/
│   │   └── itinerarySlice.js
│   └── preferences/
│       └── preferencesSlice.js
│
├── hooks/
│   └── useDestinations.js
│
├── pages/
│   ├── HomePage.jsx
│   ├── DestinationsPage.jsx
│   ├── ItineraryPage.jsx
│   ├── BudgetPage.jsx
│   ├── CheckoutPage.jsx
│   └── PreferencesPage.jsx
│
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/niyomubyeyi150-sudo/-week10-global-state.git
```

### 2. Navigate into the project

```bash
cd week10-global-state
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Running Tests

Run the test suite with:

```bash
npm run test -- --run
```

The tests cover Redux reducers, selectors, state transitions, and application logic.

Run the linter:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Data Persistence

The application persists the following Redux state:

- Itinerary
- Budget
- Preferences

Authentication and booking information are intentionally excluded from local storage.

## Testing Summary

The current test suite contains 36 passing tests across four test files:

- Itinerary slice: 8 tests
- Budget slice: 9 tests
- Booking slice: 10 tests
- Preferences slice: 9 tests

## Project Information

**Project:** Rwanda Explorer Trips  
**Course:** SheCanCode – Week 10 Global State Management  
**Student:** [Nadine NIYOMUBYEYI]  
**GitHub Repository:** [https://github.com/niyomubyeyi150-sudo/-week10-global-state.git]  
**Live Application:** [https://week10-global-state-acmer1.vercel.app/]

---

