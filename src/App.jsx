
import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";
import ItineraryPage from "./pages/ItineraryPage";
import BudgetPage from "./pages/BudgetPage";
import CheckoutPage from "./pages/CheckoutPage";

function ComingSoon({ title, description }) {
  return (
    <main className="min-h-screen bg-[#F7F5F0] px-6 pb-12 pt-28 lg:ml-64">
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-[#B85C46]">
          RWANDA EXPLORER TRIPS
        </p>

        <h1 className="mt-5 text-4xl font-semibold text-[#302B31]">
          {title}
        </h1>

        <p className="mt-5 leading-7 text-[#716B70]">
          {description}
        </p>

        <a
          href="/"
          className="mt-8 inline-flex bg-[#B85C46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984833]"
        >
          Back to homepage
        </a>
      </div>
    </main>
  );
}

export default function App() {
  const location = useLocation();
  const isCheckoutPage = location.pathname === "/checkout";

  return (
    <>
      <Header />

      {!isCheckoutPage && <Sidebar />}

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/destinations"
          element={<DestinationsPage />}
        />

        <Route
          path="/itinerary"
          element={<ItineraryPage />}
        />

        <Route
          path="/budget"
          element={<BudgetPage />}
        />

        <Route
          path="/checkout"
          element={<CheckoutPage />}
        />

        <Route
          path="/preferences"
          element={
            <ComingSoon
              title="Your preferences"
              description="Manage your application theme and preferred currency."
            />
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}
