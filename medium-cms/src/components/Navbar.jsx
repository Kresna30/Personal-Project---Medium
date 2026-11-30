// import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav
      aria-label="Navigasi utama"
      className="sticky top-0 z-30 flex min-h-14 flex-wrap items-center gap-x-6 gap-y-2 border-b border-gray-100 bg-white px-4 py-2 shadow-sm sm:px-6"
    >
      <a
        href="/"
        className="shrink-0 font-serif text-xl font-bold tracking-wider text-gray-900 transition-colors hover:text-gray-700"
      >
        MEDIUM
      </a>

      <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-gray-600 md:order-none md:w-auto">
        <a href="/cms" className="hover:text-gray-900">
          All Articles
        </a>
        <a href="/listofcategories" className="hover:text-gray-900">
          Categories
        </a>
        <a href="/users/add" className="hover:text-gray-900">
          Add User
        </a>
      </div>

      <div className="ml-auto flex items-center gap-4 text-sm font-medium text-gray-600">
        <a href="/login" onClick={() => localStorage.removeItem("token")} className="hover:text-red-600">
          Logout
        </a>
      </div>
    </nav>
  );
}
