import { NavLink } from "react-router-dom";

const baseLink =
  "rounded-md px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2";

const getLinkClassName = ({ isActive }) =>
  [
    baseLink,
    isActive
      ? "bg-blue-600 text-white shadow-sm"
      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
  ].join(" ");

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <NavLink
          to="/"
          className="text-base font-semibold tracking-tight text-gray-900"
        >
          RealEstate
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/" className={getLinkClassName} end>
            List
          </NavLink>
          <NavLink to="/create" className={getLinkClassName}>
            Add Property
          </NavLink>
          <NavLink to="/recent-deleted" className={getLinkClassName}>
            Recent Deleted
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
