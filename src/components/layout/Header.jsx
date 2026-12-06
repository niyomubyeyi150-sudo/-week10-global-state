
import { Compass, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navClass = (path) => {
    const isActive = location.pathname === path;

    if (isHome) {
      return isActive
        ? "text-white"
        : "text-white/75 hover:text-white";
    }

    return isActive
      ? "font-semibold text-[#B85C46]"
      : "text-[#514A50] hover:text-[#B85C46]";
  };

  return (
    <header
      className={`absolute left-0 right-0 top-0 z-30 ${
        isHome
          ? "bg-transparent"
          : "border-b border-[#E9E4DC] bg-[#F7F5F0]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <Link to="/" className="flex items-center gap-3">
          <Compass
            size={27}
            className={isHome ? "text-[#E4A88D]" : "text-[#B85C46]"}
          />

          <span
            className={`text-sm font-bold tracking-wide md:text-base ${
              isHome ? "text-white" : "text-[#302B31]"
            }`}
          >
            Rwanda Explorer Trips
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          <Link to="/destinations" className={navClass("/destinations")}>
            Destinations
          </Link>

          <Link to="/itinerary" className={navClass("/itinerary")}>
            My itinerary
          </Link>

          <Link to="/budget" className={navClass("/budget")}>
            Budget
          </Link>

          <Link
            to="/#about"
            className={
              isHome
                ? "text-white/75 hover:text-white"
                : "text-[#514A50] hover:text-[#B85C46]"
            }
          >
            About
          </Link>
        </nav>

        <Link
          to="/checkout"
          className="flex items-center gap-2 bg-[#B85C46] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#984833] sm:px-5"
        >
          Checkout
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
