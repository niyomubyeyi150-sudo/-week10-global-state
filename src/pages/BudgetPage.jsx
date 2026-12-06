
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  AlertTriangle,
  Receipt,
  ArrowRight,
  MapPin,
} from "lucide-react";

import {
  budgetLimitUpdated,
  selectTotalBudget,
  selectTotalSpent,
  selectRemainingBudget,
  selectBudgetProgress,
  selectIsOverBudget,
  selectActivityCosts,
} from "../features/budget/budgetSlice";

const formatRWF = (amount) =>
  new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount);

export default function BudgetPage() {
  const dispatch = useDispatch();

  const totalBudget = useSelector(selectTotalBudget);
  const totalSpent = useSelector(selectTotalSpent);
  const remainingBudget = useSelector(selectRemainingBudget);
  const progress = useSelector(selectBudgetProgress);
  const isOverBudget = useSelector(selectIsOverBudget);
  const activityCosts = useSelector(selectActivityCosts);

  const [budgetInput, setBudgetInput] = useState(String(totalBudget));
  const [error, setError] = useState("");

  const handleBudgetUpdate = (event) => {
    event.preventDefault();

    const amount = Number(budgetInput);

    if (
      budgetInput.trim() === "" ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      setError("Please enter a valid budget amount.");
      return;
    }

    dispatch(budgetLimitUpdated(amount));
    setError("");
  };

  const summaryCards = [
    {
      label: "Total budget",
      amount: formatRWF(totalBudget),
      description: "Your planned travel budget",
      icon: Wallet,
    },
    {
      label: "Total spent",
      amount: formatRWF(totalSpent),
      description: "Costs of planned activities",
      icon: TrendingUp,
    },
    {
      label: "Remaining balance",
      amount: formatRWF(remainingBudget),
      description: "Your available balance",
      icon: PiggyBank,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-4 pb-16 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#B85C46]">
            Trip finances
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#302B31] sm:text-4xl">
            Your travel budget
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77716D] sm:text-base">
            Estimate your travel costs and keep track of your spending
            as you plan your Rwanda adventure.
          </p>
        </div>

        {/* Summary cards */}
        <section
          aria-label="Budget summary"
          className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.label}
                className="rounded-2xl border border-[#E9E4DC] bg-white p-5 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#77716D]">
                    {card.label}
                  </span>

                  <div className="rounded-xl bg-[#F7F5F0] p-3 text-[#B85C46]">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                </div>

                <p className="break-words text-2xl font-bold text-[#302B31]">
                  {card.amount}
                </p>

                <p className="mt-2 text-xs text-[#918A84]">
                  {card.description}
                </p>
              </article>
            );
          })}
        </section>

        {/* Budget settings and progress */}
        <section className="mb-8 grid gap-6 lg:grid-cols-2">

          {/* Set budget */}
          <div className="rounded-2xl border border-[#E9E4DC] bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#F7F5F0] p-3 text-[#B85C46]">
                <Wallet size={22} aria-hidden="true" />
              </div>

              <div>
                <h2 className="font-bold text-[#302B31]">
                  Set your budget
                </h2>

                <p className="text-sm text-[#918A84]">
                  Define how much you want to spend
                </p>
              </div>
            </div>

            <form onSubmit={handleBudgetUpdate}>
              <label
                htmlFor="budgetAmount"
                className="mb-2 block text-sm font-semibold text-[#302B31]"
              >
                Total budget (RWF)
              </label>

              <input
                id="budgetAmount"
                type="number"
                min="0"
                step="1000"
                value={budgetInput}
                onChange={(event) => {
                  setBudgetInput(event.target.value);
                  setError("");
                }}
                placeholder="Enter your budget"
                className="w-full rounded-xl border border-[#E9E4DC] bg-[#F7F5F0] px-4 py-3 text-[#302B31] outline-none transition focus:border-[#B85C46] focus:ring-2 focus:ring-[#B85C46]/20"
              />

              {error && (
                <p role="alert" className="mt-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-[#B85C46] px-5 py-3 font-semibold text-white transition hover:bg-[#984936] focus:outline-none focus:ring-2 focus:ring-[#B85C46] focus:ring-offset-2"
              >
                Update budget
              </button>
            </form>
          </div>

          {/* Progress */}
          <div className="rounded-2xl border border-[#E9E4DC] bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-[#302B31]">
                  Budget overview
                </h2>

                <p className="mt-1 text-sm text-[#918A84]">
                  Monitor your travel expenses
                </p>
              </div>

              <div className="rounded-xl bg-[#F7F5F0] p-3 text-[#B85C46]">
                <Receipt size={22} aria-hidden="true" />
              </div>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <span className="text-3xl font-bold text-[#302B31]">
                {progress.toFixed(1)}%
              </span>

              <span className="text-sm text-[#77716D]">
                Budget used
              </span>
            </div>

            <div
              className="h-3 overflow-hidden rounded-full bg-[#EEEAE3]"
              role="progressbar"
              aria-label="Budget used"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isOverBudget ? "bg-red-500" : "bg-[#B85C46]"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-5 flex flex-wrap justify-between gap-2 text-sm">
              <span className="text-[#77716D]">
                Spent: {formatRWF(totalSpent)}
              </span>

              <span className="font-semibold text-[#302B31]">
                Budget: {formatRWF(totalBudget)}
              </span>
            </div>

            {isOverBudget ? (
              <div
                role="alert"
                className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
              >
                <AlertTriangle
                  size={21}
                  className="shrink-0"
                  aria-hidden="true"
                />

                <div>
                  <p className="font-semibold">
                    Budget exceeded!
                  </p>

                  <p className="mt-1 text-sm">
                    You have exceeded your budget by{" "}
                    {formatRWF(Math.abs(remainingBudget))}.
                    Consider adjusting your itinerary.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-[#F7F5F0] p-4 text-sm text-[#6E655F]">
                You are currently within your planned budget.
              </div>
            )}
          </div>
        </section>

        {/* Activity expenses */}
        <section className="overflow-hidden rounded-2xl border border-[#E9E4DC] bg-white">
          <div className="border-b border-[#E9E4DC] px-6 py-5">
            <h2 className="font-bold text-[#302B31]">
              Activity expenses
            </h2>

            <p className="mt-1 text-sm text-[#918A84]">
              Costs of destinations and activities in your itinerary
            </p>
          </div>

          {activityCosts.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F5F0] text-[#B85C46]">
                <Receipt size={25} aria-hidden="true" />
              </div>

              <h3 className="font-semibold text-[#302B31]">
                No expenses yet
              </h3>

              <p className="mt-2 text-sm text-[#918A84]">
                Add destinations and activities to your itinerary
                to see their costs here.
              </p>

              <Link
                to="/destinations"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B85C46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#984936] focus:outline-none focus:ring-2 focus:ring-[#B85C46] focus:ring-offset-2"
              >
                Explore destinations
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#E9E4DC]">
              {activityCosts.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-lg bg-[#F7F5F0] p-2 text-[#B85C46]">
                      <MapPin size={18} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-medium text-[#302B31]">
                        {activity.name}
                      </p>

                      <p className="mt-1 text-xs text-[#918A84]">
                        Planned activity
                      </p>
                    </div>
                  </div>

                  <p className="shrink-0 font-semibold text-[#302B31]">
                    {formatRWF(activity.cost)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-[#E9E4DC] bg-[#F7F5F0] px-6 py-5">
            <span className="font-semibold text-[#302B31]">
              Total expenses
            </span>

            <span className="text-lg font-bold text-[#B85C46]">
              {formatRWF(totalSpent)}
            </span>
          </div>
        </section>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="text-sm font-medium text-[#B85C46] hover:underline"
          >
            Back to homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
