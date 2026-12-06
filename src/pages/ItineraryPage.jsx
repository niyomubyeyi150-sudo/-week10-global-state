
import { useDispatch, useSelector } from "react-redux";
import {
  CalendarDays,
  Plus,
  MapPin,
  Trash2,
  ArrowUp,
  ArrowDown,
  ClipboardList,
  MoveRight,
  NotebookPen,
  ArrowRight,
} from "lucide-react";

import {
  activityRemoved,
  activityMoved,
  activityReordered,
  activityNotesUpdated,
  dayAdded,
  selectAllDays,
  selectActivitiesForDay,
  selectActivityCount,
} from "../features/itinerary/itinerarySlice";

import { Link } from "react-router-dom";

function formatRWF(amount) {
  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export default function ItineraryPage() {
  const dispatch = useDispatch();

  const days = useSelector(selectAllDays);
  const activityCount = useSelector(selectActivityCount);

  return (
    <main className="min-h-screen bg-[#F7F5F0] px-4 pb-16 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#302B31] sm:text-4xl">
              My itinerary
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#777078] sm:text-base">
              Organise your Rwanda adventure, manage your activities,
              and plan each day of your journey.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(dayAdded())}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B85C46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#984834] focus:outline-none focus:ring-2 focus:ring-[#B85C46] focus:ring-offset-2"
          >
            <Plus size={18} />
            Add another day
          </button>
        </section>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            icon={<CalendarDays size={22} />}
            label="Trip duration"
            value={days.length}
            suffix="days planned"
          />

          <StatCard
            icon={<ClipboardList size={22} />}
            label="Your activities"
            value={activityCount}
            suffix="places and experiences"
          />
        </section>

        {/* Empty itinerary */}
        {activityCount === 0 && (
          <section className="mb-8 rounded-2xl border border-[#E9E4DC] bg-white p-7 sm:p-10">
            <div className="mx-auto flex max-w-xl flex-col items-center text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7F0E9] text-[#B85C46]">
                <MapPin size={30} />
              </div>

              <h2 className="text-xl font-bold text-[#302B31]">
                Your adventure starts here
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#777078]">
                You haven't added any destinations yet. Explore Rwanda's
                beautiful places and start building your personal itinerary.
              </p>

              <Link
                to="/destinations"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B85C46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984834]"
              >
                Explore destinations
                <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        )}

        {/* Itinerary heading */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#B85C46]">
              Your travel schedule
            </p>

            <h2 className="mt-1 text-2xl font-bold text-[#302B31]">
              Day-by-day plan
            </h2>
          </div>

          <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#777078]">
            {days.length} {days.length === 1 ? "day" : "days"}
          </span>
        </div>

        {/* Day cards */}
        <div className="space-y-5">
          {days.map((day) => (
            <DayCard key={day.id} day={day} days={days} />
          ))}
        </div>

        {/* Bottom action */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E9E4DC] bg-[#F1EAE1] p-5 sm:flex-row sm:px-7">
          <div>
            <h3 className="font-bold text-[#302B31]">
              Want to discover somewhere new?
            </h3>

            <p className="mt-1 text-sm text-[#777078]">
              Find more destinations to add to your journey.
            </p>
          </div>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#B85C46] transition hover:bg-[#FAF4EE]"
          >
            Browse destinations
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </main>
  );
}

function StatCard({ icon, label, value, suffix }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#E9E4DC] bg-white p-5 sm:p-6">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F0E9] text-[#B85C46]">
        {icon}
      </div>

      <div>
        <p className="text-sm text-[#777078]">{label}</p>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-[#302B31]">
            {value}
          </span>

          <span className="text-xs text-[#898187]">{suffix}</span>
        </div>
      </div>
    </div>
  );
}

function DayCard({ day, days }) {
  const dispatch = useDispatch();

  const activities = useSelector((state) =>
    selectActivitiesForDay(state, day.id)
  );

  return (
    <section className="overflow-hidden rounded-2xl border border-[#E9E4DC] bg-white">

      {/* Day header */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F0ECE6] bg-[#FCFAF7] px-5 py-5 sm:px-7">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F0E9] text-[#B85C46]">
            <CalendarDays size={23} />
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#302B31]">
              {day.title}
            </h3>

            <p className="mt-1 text-xs text-[#898187]">
              {activities.length}{" "}
              {activities.length === 1 ? "activity" : "activities"} planned
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#F1EAE1] px-4 py-2 text-xs font-bold tracking-wide text-[#B85C46]">
          DAY {day.order + 1}
        </span>
      </div>

      {/* Day body */}
      <div className="p-5 sm:p-7">
        {activities.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-[#DDD4CA] bg-[#FCFAF7] px-5 py-8 text-center">
            <MapPin size={25} className="mb-3 text-[#B85C46]" />

            <p className="font-semibold text-[#302B31]">
              Nothing planned for this day
            </p>

            <p className="mt-2 text-sm text-[#898187]">
              Add a destination to make this day memorable.
            </p>

            <Link
              to="/destinations"
              className="mt-4 text-sm font-semibold text-[#B85C46] hover:underline"
            >
              Explore destinations
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#F0ECE6]">
            {activities.map((activity, index) => (
              <div key={activity.id} className="py-5 first:pt-0 last:pb-0">

                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F0E9] text-sm font-bold text-[#B85C46]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <h4 className="break-words font-semibold text-[#302B31]">
                        {activity.name}
                      </h4>

                      <p className="mt-1 text-sm font-medium text-[#B85C46]">
                        {formatRWF(activity.cost)}
                      </p>
                    </div>
                  </div>

                  {/* Activity controls */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Move ${activity.name} up`}
                      title="Move up"
                      disabled={index === 0}
                      onClick={() =>
                        dispatch(
                          activityReordered({
                            activityId: activity.id,
                            direction: "up",
                          })
                        )
                      }
                      className="rounded-lg border border-[#E9E4DC] p-2.5 text-[#625B60] transition hover:bg-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-[#B85C46]"
                    >
                      <ArrowUp size={16} />
                    </button>

                    <button
                      type="button"
                      aria-label={`Move ${activity.name} down`}
                      title="Move down"
                      disabled={index === activities.length - 1}
                      onClick={() =>
                        dispatch(
                          activityReordered({
                            activityId: activity.id,
                            direction: "down",
                          })
                        )
                      }
                      className="rounded-lg border border-[#E9E4DC] p-2.5 text-[#625B60] transition hover:bg-[#F7F5F0] disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus:ring-2 focus:ring-[#B85C46]"
                    >
                      <ArrowDown size={16} />
                    </button>

                    <div className="flex items-center gap-2 rounded-lg border border-[#E9E4DC] px-2">
                      <MoveRight size={15} className="text-[#898187]" />

                      <select
                        aria-label={`Move ${activity.name} to another day`}
                        value={day.id}
                        onChange={(event) =>
                          dispatch(
                            activityMoved({
                              activityId: activity.id,
                              targetDayId: event.target.value,
                            })
                          )
                        }
                        className="max-w-28 bg-transparent py-2.5 text-xs text-[#625B60] outline-none"
                      >
                        {days.map((targetDay) => (
                          <option key={targetDay.id} value={targetDay.id}>
                            {targetDay.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${activity.name}`}
                      title="Remove activity"
                      onClick={() => dispatch(activityRemoved(activity.id))}
                      className="rounded-lg border border-[#F1DAD6] p-2.5 text-[#B85C46] transition hover:bg-[#FBF0ED] focus:outline-none focus:ring-2 focus:ring-[#B85C46]"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Notes */}
                <div className="ml-0 mt-5 sm:ml-[60px]">
                  <label
                    htmlFor={`notes-${activity.id}`}
                    className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#777078]"
                  >
                    <NotebookPen size={14} />
                    Activity notes
                  </label>

                  <textarea
                    id={`notes-${activity.id}`}
                    value={activity.notes || ""}
                    onChange={(event) =>
                      dispatch(
                        activityNotesUpdated({
                          activityId: activity.id,
                          notes: event.target.value,
                        })
                      )
                    }
                    placeholder="Add your reminders or travel details..."
                    rows={2}
                    className="w-full resize-y rounded-xl border border-[#E9E4DC] bg-[#FCFAF7] px-4 py-3 text-sm text-[#302B31] outline-none transition placeholder:text-[#AAA2A5] focus:border-[#B85C46] focus:ring-1 focus:ring-[#B85C46]"
                  />
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
