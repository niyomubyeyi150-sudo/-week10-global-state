
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  MapPin,
  ShieldCheck,
  UserRound,
  AlertCircle,
  Compass,
} from "lucide-react";

import { useAuth } from "../context/useAuth";

import {
  selectAllActivities,
  selectAllDays,
} from "../features/itinerary/itinerarySlice";

import { selectTotalSpent } from "../features/budget/budgetSlice";

import {
  createBooking,
  selectBooking,
  selectBookingError,
  selectBookingStatus,
} from "../features/booking/bookingSlice";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const { user } = useAuth();

  const activities = useSelector(selectAllActivities);
  const days = useSelector(selectAllDays);
  const totalSpent = useSelector(selectTotalSpent);

  const bookingStatus = useSelector(selectBookingStatus);
  const booking = useSelector(selectBooking);
  const bookingError = useSelector(selectBookingError);

  const [step, setStep] = useState(1);
  const [formError, setFormError] = useState("");

  const [traveller, setTraveller] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
  });

  const isSubmitting = bookingStatus === "submitting";
  const isEmpty = activities.length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setTraveller((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleContinue = (event) => {
    event.preventDefault();

    if (
      !traveller.name.trim() ||
      !traveller.email.trim() ||
      !traveller.phone.trim()
    ) {
      setFormError("Please complete all traveller details.");
      return;
    }

    setFormError("");
    setStep(2);
  };

  const handleConfirmBooking = () => {
    if (isSubmitting || isEmpty) return;

    dispatch(
      createBooking({
        traveller: {
          name: traveller.name.trim(),
          email: traveller.email.trim(),
          phone: traveller.phone.trim(),
        },
        activities,
        days,
        totalCost: totalSpent,
        currency: "RWF",
        createdAt: new Date().toISOString(),
      })
    );
  };

  // Successful booking
  if (bookingStatus === "succeeded" && booking) {
    return (
      <main className="relative ml-0 box-border min-h-screen w-full min-w-0 overflow-x-hidden bg-[#F7F5F0] px-4 pb-12 pt-36 sm:px-8 sm:pt-40 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-center py-8">
          <section className="w-full rounded-3xl border border-[#E9E4DC] bg-white px-6 py-12 text-center shadow-sm sm:px-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EEF4EA]">
              <CheckCircle2 size={42} className="text-[#54804E]" />
            </div>

            <p className="mt-7 text-xs font-bold tracking-[0.2em] text-[#B85C46]">
              BOOKING CONFIRMED
            </p>

            <h1 className="mt-4 text-3xl font-bold text-[#302B31] sm:text-4xl">
              Your Rwanda adventure awaits!
            </h1>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#716B70]">
              Thank you for choosing Rwanda Explorer Trips.
              Your booking has been submitted successfully.
            </p>

            <div className="mx-auto mt-9 max-w-lg rounded-2xl bg-[#F7F5F0] p-6 text-left">
              <p className="text-sm text-[#716B70]">
                Booking reference
              </p>

              <p className="mt-2 break-all text-2xl font-bold text-[#B85C46]">
                {booking.bookingReference}
              </p>

              <div className="mt-6 grid gap-5 border-t border-[#E9E4DC] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#716B70]">
                    Traveller
                  </p>
                  <p className="mt-1 font-semibold text-[#302B31]">
                    {booking.booking?.traveller?.name || traveller.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#716B70]">
                    Total trip cost
                  </p>
                  <p className="mt-1 font-bold text-[#302B31]">
                    {formatCurrency(booking.booking?.totalCost)}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#B85C46] px-7 py-3.5 font-semibold text-white transition hover:bg-[#984833] focus:outline-none focus:ring-2 focus:ring-[#B85C46] focus:ring-offset-2"
            >
              Back to homepage
              <ArrowRight size={18} />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="relative ml-0 box-border min-h-screen w-full min-w-0 max-w-none overflow-x-hidden bg-[#F7F5F0] px-4 pb-12 pt-36 sm:px-8 sm:pt-40 lg:px-12 xl:px-16">
      <div className="mx-auto w-full max-w-[1440px]">

        {/* Page heading */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#B85C46]">
              <Compass size={16} />
              RWANDA EXPLORER TRIPS
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#302B31] sm:text-4xl lg:text-5xl">
              Complete your booking
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#716B70] sm:text-base">
              One more step before your Rwanda adventure begins.
            </p>
          </div>

          <Link
            to="/itinerary"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#B85C46] hover:underline"
          >
            <ArrowLeft size={17} />
            Back to itinerary
          </Link>
        </div>

        {/* Empty itinerary */}
        {isEmpty ? (
          <section className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl border border-[#E9E4DC] bg-white px-6 py-12 text-center shadow-sm sm:min-h-[400px]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F5F0]">
              <MapPin size={32} className="text-[#B85C46]" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-[#302B31]">
              Your itinerary is empty
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#716B70]">
              You haven't added any destinations yet.
              Explore Rwanda and add places to your itinerary before booking.
            </p>

            <Link
              to="/destinations"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#B85C46] px-7 py-3.5 font-semibold text-white transition hover:bg-[#984833]"
            >
              Explore destinations
              <ArrowRight size={18} />
            </Link>
          </section>
        ) : (
          <>
            {/* Progress steps */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:gap-5">
              <div
                className={`rounded-2xl border p-4 sm:p-5 ${
                  step === 1
                    ? "border-[#B85C46] bg-white shadow-sm"
                    : "border-[#E9E4DC] bg-[#F0EDE6]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                      step === 1
                        ? "bg-[#B85C46] text-white"
                        : "bg-[#E4DED4] text-[#716B70]"
                    }`}
                  >
                    01
                  </div>

                  <div>
                    <p className="text-xs text-[#716B70]">STEP ONE</p>
                    <p className="mt-1 text-sm font-bold text-[#302B31]">
                      Traveller details
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-2xl border p-4 sm:p-5 ${
                  step === 2
                    ? "border-[#B85C46] bg-white shadow-sm"
                    : "border-[#E9E4DC] bg-[#F0EDE6]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                      step === 2
                        ? "bg-[#B85C46] text-white"
                        : "bg-[#E4DED4] text-[#716B70]"
                    }`}
                  >
                    02
                  </div>

                  <div>
                    <p className="text-xs text-[#716B70]">STEP TWO</p>
                    <p className="mt-1 text-sm font-bold text-[#302B31]">
                      Review and confirm
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Checkout content */}
            <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.85fr)]">

              {/* Traveller details and review */}
              <section className="min-w-0 rounded-3xl border border-[#E9E4DC] bg-white p-5 shadow-sm sm:p-8">
                {step === 1 ? (
                  <form onSubmit={handleContinue}>
                    <div className="mb-8 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F5F0]">
                        <UserRound size={23} className="text-[#B85C46]" />
                      </div>

                      <div>
                        <h2 className="text-xl font-bold text-[#302B31]">
                          Traveller information
                        </h2>
                        <p className="mt-1 text-sm text-[#716B70]">
                          Enter the details of the main traveller.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-semibold text-[#302B31]"
                        >
                          Full name
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={traveller.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          className="w-full rounded-xl border border-[#E9E4DC] bg-[#FDFCFA] px-4 py-3.5 text-sm outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-semibold text-[#302B31]"
                        >
                          Email address
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={traveller.email}
                          onChange={handleChange}
                          placeholder="example@email.com"
                          required
                          className="w-full rounded-xl border border-[#E9E4DC] bg-[#FDFCFA] px-4 py-3.5 text-sm outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-semibold text-[#302B31]"
                        >
                          Phone number
                        </label>

                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={traveller.phone}
                          onChange={handleChange}
                          placeholder="+250 7XX XXX XXX"
                          required
                          className="w-full rounded-xl border border-[#E9E4DC] bg-[#FDFCFA] px-4 py-3.5 text-sm outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/10"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p className="mt-4 text-sm text-red-600" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="mt-9 flex justify-end border-t border-[#E9E4DC] pt-6">
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#B85C46] px-7 py-3.5 font-semibold text-white transition hover:bg-[#984833] focus:outline-none focus:ring-2 focus:ring-[#B85C46] focus:ring-offset-2 sm:w-auto"
                      >
                        Continue to review
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </form>
                ) : (
                  <div>
                    <div className="mb-7 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F5F0]">
                        <ShieldCheck size={23} className="text-[#B85C46]" />
                      </div>

                      <div>
                        <h2 className="text-xl font-bold text-[#302B31]">
                          Review your booking
                        </h2>
                        <p className="mt-1 text-sm text-[#716B70]">
                          Make sure your information is correct.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#F7F5F0] p-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-bold text-[#302B31]">
                          Traveller details
                        </h3>

                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-sm font-semibold text-[#B85C46] hover:underline"
                        >
                          Edit
                        </button>
                      </div>

                      <p className="mt-4 text-sm font-semibold text-[#302B31]">
                        {traveller.name}
                      </p>
                      <p className="mt-1 text-sm text-[#716B70]">
                        {traveller.email}
                      </p>
                      <p className="mt-1 text-sm text-[#716B70]">
                        {traveller.phone}
                      </p>
                    </div>

                    <div className="mt-7">
                      <h3 className="font-bold text-[#302B31]">
                        Selected activities
                      </h3>

                      <div className="mt-4 space-y-3">
                        {activities.map((activity) => (
                          <div
                            key={activity.id}
                            className="flex items-center justify-between gap-4 border-b border-[#E9E4DC] pb-3"
                          >
                            <p className="min-w-0 text-sm font-medium text-[#302B31]">
                              {activity.name}
                            </p>

                            <p className="shrink-0 text-sm font-semibold text-[#302B31]">
                              {formatCurrency(activity.cost)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {bookingStatus === "failed" && (
                      <div
                        className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                        role="alert"
                        aria-live="polite"
                      >
                        <AlertCircle size={20} className="shrink-0" />
                        <p>
                          {bookingError || "Booking failed. Please try again."}
                        </p>
                      </div>
                    )}

                    <div className="mt-8 flex flex-col gap-3 border-t border-[#E9E4DC] pt-6 sm:flex-row">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => setStep(1)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E9E4DC] px-5 py-3.5 font-semibold text-[#302B31] transition hover:bg-[#F7F5F0] disabled:opacity-50"
                      >
                        <ArrowLeft size={18} />
                        Back
                      </button>

                      <button
                        type="button"
                        onClick={handleConfirmBooking}
                        disabled={isSubmitting}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B85C46] px-5 py-3.5 font-semibold text-white transition hover:bg-[#984833] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <LoaderCircle size={18} className="animate-spin" />
                            Confirming...
                          </>
                        ) : (
                          <>
                            Confirm booking
                            <CheckCircle2 size={18} />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-7 flex items-center gap-2 border-t border-[#E9E4DC] pt-5 text-xs text-[#716B70]">
                  <ShieldCheck size={16} className="text-[#B85C46]" />
                  Your booking is processed securely in demo mode.
                </div>
              </section>

              {/* Trip summary */}
              <aside className="min-w-0 rounded-3xl border border-[#E9E4DC] bg-white p-5 shadow-sm sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-[#302B31]">
                    Your trip summary
                  </h2>

                  <span className="rounded-full bg-[#F7F5F0] px-3 py-1 text-xs font-semibold text-[#B85C46]">
                    {activities.length} activities
                  </span>
                </div>

                <div className="mt-7 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5F0]">
                      <MapPin size={21} className="text-[#B85C46]" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#302B31]">
                        Selected destinations
                      </p>
                      <p className="mt-1 text-xs text-[#716B70]">
                        Places in your itinerary
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5F0]">
                      <CalendarDays size={21} className="text-[#B85C46]" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#302B31]">
                        Planned itinerary
                      </p>
                      <p className="mt-1 text-xs text-[#716B70]">
                        {days.length} itinerary days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="my-7 border-t border-[#E9E4DC]" />

                <div className="space-y-3">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-[#716B70]">Activities</span>
                    <span className="font-semibold text-[#302B31]">
                      {activities.length}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-[#716B70]">Estimated cost</span>
                    <span className="font-semibold text-[#302B31]">
                      {formatCurrency(totalSpent)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-[#F7F5F0] p-5">
                  <p className="text-sm text-[#716B70]">
                    Total estimated trip cost
                  </p>

                  <p className="mt-2 break-words text-2xl font-bold text-[#B85C46] sm:text-3xl">
                    {formatCurrency(totalSpent)}
                  </p>
                </div>

                <Link
                  to="/itinerary"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B85C46] hover:underline"
                >
                  Review my itinerary
                  <ArrowRight size={16} />
                </Link>
              </aside>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
