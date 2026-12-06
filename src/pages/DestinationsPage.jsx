
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  MapPin,
  CalendarDays,
  ArrowRight,
  RefreshCw,
  Compass,
  SlidersHorizontal,
  Check,
  Plus,
} from "lucide-react";

import { useDestinations } from "../hooks/useDestinations";
import { activityAdded } from "../features/itinerary/itinerarySlice";

const formatRWF = (amount) =>
  new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(amount);

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useDispatch();

  const activities = useSelector(
    (state) => state.itinerary.activities
  );

  const {
    data: destinations = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useDestinations();

  // Filters stored in the URL
  const selectedRegion = searchParams.get("region") || "";
  const selectedType = searchParams.get("type") || "";

  function updateUrlFilter(key, value) {
    const updatedParams = new URLSearchParams(searchParams);

    if (value) {
      updatedParams.set(key, value);
    } else {
      updatedParams.delete(key);
    }

    setSearchParams(updatedParams, { replace: true });
  }

  // Search and filtering
  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesSearch =
        destination.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        destination.description
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesRegion =
        !selectedRegion || destination.region === selectedRegion;

      const matchesType =
        !selectedType || destination.type === selectedType;

      return matchesSearch && matchesRegion && matchesType;
    });
  }, [destinations, searchTerm, selectedRegion, selectedType]);

  const regions = useMemo(
    () => [...new Set(destinations.map((item) => item.region))],
    [destinations]
  );

  const types = useMemo(
    () => [...new Set(destinations.map((item) => item.type))],
    [destinations]
  );

  function handleAddToItinerary(destination) {
    dispatch(
      activityAdded({
        destinationId: destination.id,
        name: destination.name,
        dayId: "day-1",
        cost: destination.estimatedCost,
      })
    );
  }

  function isAlreadyAdded(destinationId) {
    return activities.some(
      (activity) => activity.destinationId === destinationId
    );
  }

  function resetFilters() {
    setSearchTerm("");
    setSearchParams({}, { replace: true });
  }

  return (
    <main className="min-h-screen bg-[#F7F5F0] pb-20 pt-28">
      {/* PAGE INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[#B85C46]">
              <Compass size={18} />
              EXPLORE RWANDA
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-[#302B31] md:text-6xl">
              Find a place that inspires your next journey.
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#716B70] md:text-base">
              Discover Rwanda's remarkable destinations, from vibrant
              city experiences to peaceful lakes, forests, and wildlife.
              Choose the places you want to experience and add them to
              your itinerary.
            </p>
          </div>

          <div className="border-l-2 border-[#B85C46] pl-5">
            <p className="text-3xl font-semibold text-[#302B31]">
              {destinations.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-1 text-xs tracking-wide text-[#716B70]">
              DESTINATIONS TO EXPLORE
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH AND FILTERS */}
      <section className="mx-auto mt-14 max-w-7xl px-6 md:px-12">
        <div className="border border-[#E9E4DC] bg-white p-5 md:p-7">
          <div className="mb-5 flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-[#B85C46]" />
            <h2 className="text-sm font-semibold text-[#302B31]">
              Find your destination
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr_auto]">
            {/* Search */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A9296]"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search destinations..."
                aria-label="Search destinations"
                className="w-full border border-[#E9E4DC] bg-[#FAF9F6] py-3.5 pl-11 pr-4 text-sm text-[#302B31] outline-none transition focus:border-[#B85C46]"
              />
            </div>

            {/* Region filter */}
            <select
              value={selectedRegion}
              onChange={(event) =>
                updateUrlFilter("region", event.target.value)
              }
              aria-label="Filter by region"
              className="w-full border border-[#E9E4DC] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#514A50] outline-none focus:border-[#B85C46]"
            >
              <option value="">All regions</option>
              {regions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>

            {/* Type filter */}
            <select
              value={selectedType}
              onChange={(event) =>
                updateUrlFilter("type", event.target.value)
              }
              aria-label="Filter by destination type"
              className="w-full border border-[#E9E4DC] bg-[#FAF9F6] px-4 py-3.5 text-sm text-[#514A50] outline-none focus:border-[#B85C46]"
            >
              <option value="">All experiences</option>
              {types.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="border border-[#E9E4DC] px-5 py-3.5 text-sm font-semibold text-[#716B70] transition hover:border-[#B85C46] hover:text-[#B85C46]"
            >
              Clear filters
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECE6] pt-5">
            <p className="text-xs text-[#8A8388]">
              Showing{" "}
              <span className="font-semibold text-[#302B31]">
                {filteredDestinations.length}
              </span>{" "}
              of {destinations.length} destinations
            </p>

            {isFetching && !isLoading && (
              <span className="text-xs text-[#B85C46]">
                Updating results...
              </span>
            )}
          </div>
        </div>
      </section>

      {/* LOADING STATE */}
      {isLoading && (
        <section
          className="mx-auto mt-10 grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 md:px-12"
          aria-label="Loading destinations"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden border border-[#E9E4DC] bg-white"
            >
              <div className="h-56 bg-[#E9E4DC]" />
              <div className="space-y-4 p-6">
                <div className="h-3 w-1/3 bg-[#E9E4DC]" />
                <div className="h-6 w-3/4 bg-[#E9E4DC]" />
                <div className="h-3 w-full bg-[#E9E4DC]" />
                <div className="h-3 w-2/3 bg-[#E9E4DC]" />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ERROR STATE */}
      {isError && !isLoading && (
        <section className="mx-auto mt-12 max-w-2xl px-6 text-center">
          <div className="border border-[#E9E4DC] bg-white px-7 py-12">
            <RefreshCw size={30} className="mx-auto text-[#B85C46]" />

            <h2 className="mt-5 text-xl font-semibold text-[#302B31]">
              We couldn't load the destinations.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#716B70]">
              {error?.message || "Something went wrong. Please try again."}
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-7 inline-flex items-center gap-2 bg-[#B85C46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#984833]"
            >
              <RefreshCw size={16} />
              Try again
            </button>
          </div>
        </section>
      )}

      {/* DESTINATION CARDS */}
      {!isLoading && !isError && (
        <section className="mx-auto mt-10 max-w-7xl px-6 md:px-12">
          {filteredDestinations.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredDestinations.map((destination) => {
                const added = isAlreadyAdded(destination.id);

                return (
                  <article
                    key={destination.id}
                    className="group overflow-hidden border border-[#E9E4DC] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-60 overflow-hidden bg-[#E9E4DC]">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      <span className="absolute left-4 top-4 bg-[#302B31]/85 px-4 py-2 text-xs font-semibold text-white">
                        {destination.type}
                      </span>

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-medium text-white">
                        <MapPin size={15} />
                        {destination.region}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-xl font-semibold leading-snug text-[#302B31]">
                          {destination.name}
                        </h2>

                        <ArrowRight
                          size={19}
                          className="mt-1 shrink-0 text-[#B85C46] transition group-hover:translate-x-1"
                        />
                      </div>

                      <p className="mt-4 min-h-20 text-sm leading-7 text-[#716B70]">
                        {destination.description}
                      </p>

                      <div className="mt-6 space-y-4 border-t border-[#F0ECE6] pt-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-xs text-[#8A8388]">
                            <WalletIcon />
                            Estimated cost
                          </div>

                          <span className="text-sm font-semibold text-[#302B31]">
                            {formatRWF(destination.estimatedCost)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-xs text-[#8A8388]">
                            <CalendarDays size={15} />
                            Best time
                          </div>

                          <span className="text-xs font-medium text-[#514A50]">
                            {destination.bestTime}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToItinerary(destination)}
                        disabled={added}
                        className={`mt-6 flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold transition ${
                          added
                            ? "cursor-not-allowed bg-[#EFE5DD] text-[#805F53]"
                            : "bg-[#B85C46] text-white hover:bg-[#984833]"
                        }`}
                      >
                        {added ? (
                          <>
                            <Check size={17} />
                            Added to Day 1
                          </>
                        ) : (
                          <>
                            <Plus size={17} />
                            Add to itinerary
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border border-[#E9E4DC] bg-white px-6 py-16 text-center">
              <Search size={30} className="mx-auto text-[#B85C46]" />

              <h2 className="mt-5 text-xl font-semibold text-[#302B31]">
                No destinations found
              </h2>

              <p className="mt-3 text-sm text-[#716B70]">
                Try another search or change your filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 text-sm font-semibold text-[#B85C46] hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

function WalletIcon() {
  return <span aria-hidden="true" className="text-sm">RWF</span>;
}
