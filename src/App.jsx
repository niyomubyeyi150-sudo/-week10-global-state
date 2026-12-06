
import { Routes, Route, Navigate, Link } from "react-router-dom";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

import HomePage from "./pages/HomePage";
import DestinationsPage from "./pages/DestinationsPage";

function ComingSoon({ title, description }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-6 pt-24">
      <div className="max-w-xl text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-[#B85C46]">
          RWANDA EXPLORER TRIPS
        </p>

        <h1 className="mt-5 text-4xl font-semibold text-[#302B31]">
          {title}
        </h1>

        <p className="mt-5 leading-7 text-[#716B70]">
          {description}
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex bg-[#B85C46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984833]"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Sidebar />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Destinations */}
        <Route
          path="/destinations"
          element={<DestinationsPage />}
        />

        {/* Itinerary */}
        <Route
          path="/itinerary"
          element={
            <ComingSoon
              title="Your travel itinerary"
              description="Organise your activities into days and create your personal travel plan."
            />
          }
        />

        {/* Budget */}
        <Route
          path="/budget"
          element={
            <ComingSoon
              title="Your travel budget"
              description="Estimate your travel costs and keep track of your spending."
            />
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout"
          element={
            <ComingSoon
              title="Complete your booking"
              description="Review your travel plans and prepare your booking."
            />
          }
        />

        {/* Preferences */}
        <Route
          path="/preferences"
          element={
            <ComingSoon
              title="Your preferences"
              description="Manage your application theme and preferred currency."
            />
          }
        />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
