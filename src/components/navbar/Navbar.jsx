import { useState,useEffect } from "react";
import { NavLink } from "react-router-dom";
import ConfirmModal from "../common/ConfirmModal";

import {
  FiSearch,
  FiShoppingCart,
  FiBell,
  FiMenu,
  FiX,
  FiLogIn,
  FiUserPlus,
} from "react-icons/fi";
import { HiLightningBolt } from "react-icons/hi";


const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // purely visual toggle for the search bar's expand/collapse animation
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {

    const loadUser = () => {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(null);
      }
    };


  loadUser();


  window.addEventListener("login", loadUser);


  return () => {
    window.removeEventListener("login", loadUser);
  };

}, []);
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setUser(null);
};

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-350 items-center justify-between px-8">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-md">
            <HiLightningBolt className="text-2xl text-white" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-none">
              Molla IPS
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              &amp; Solar House
            </p>
          </div>

        </NavLink>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-10 lg:flex">

          {navLinks.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-[15px] font-medium transition ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`
              }
            >
              {item.name}
            </NavLink>

          ))}

        </nav>        {/* Right Side */}

        <div className="hidden items-center gap-5 lg:flex">

          {/* Search */}

          <div className="flex items-center">
            <div
              className={`flex items-center overflow-hidden rounded-full border transition-all duration-300 ease-out ${
                searchOpen
                  ? "w-56 border-gray-200 bg-gray-50 px-4"
                  : "w-0 border-transparent"
              }`}
            >
              <input
                type="text"
                placeholder="Search products..."
                className={`h-10 w-full bg-transparent text-sm text-gray-700 placeholder:text-gray-400 outline-none transition-opacity duration-200 ${
                  searchOpen ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition ${
                searchOpen
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`}
              aria-label={searchOpen ? "Close search" : "Open search"}
            >
              {searchOpen ? <FiX size={19} /> : <FiSearch size={19} />}
            </button>
          </div>

          {/* Cart */}

          <button className="relative text-gray-600 transition hover:text-blue-600">
            <FiShoppingCart size={21} />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-700 text-[11px] font-semibold text-white">
              3
            </span>
          </button>

          {/* Notification */}

          <button className="relative text-gray-600 transition hover:text-blue-600">
            <FiBell size={21} />

            <span className="absolute right-0 top-0 h-2.5 w-2.5 p-3 rounded-full bg-red-500"></span>
          </button>

          <div className="h-6 w-px bg-gray-300"></div>

          {/* Login */}

        {user ? (
  <>
    <span className="text-[15px] font-medium text-gray-700">
      Hi, {user.name}
    </span>

    <button
      onClick={handleLogout}
      className="rounded-xl bg-red-500 px-6 py-2.5 text-[15px] font-semibold text-white hover:bg-red-600 cursor-pointer"
    >
      Logout
    </button>
  </>
) : (
  <>
    <NavLink
      to="/login"
      className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-[15px] font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
    >
      <FiLogIn size={17} />
      Login
    </NavLink>


    <NavLink
      to="/register"
      className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-[15px] font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-blue-500/30"
    >
      <FiUserPlus size={17} />
      Register
    </NavLink>
  </>
)}

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-700 lg:hidden"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>      {/* Mobile Menu */}

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white lg:hidden">
          <div className="flex flex-col px-6 py-5">

            {/* Mobile search */}
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
              <FiSearch size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent text-sm text-gray-700 placeholder:text-gray-400 outline-none"
              />
            </div>

            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-[15px] font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <hr className="my-4" />

            <NavLink
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-[15px] font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
            >
              <FiLogIn size={17} />
              Login
            </NavLink>

            <NavLink
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-center text-[15px] font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700"
            >
              <FiUserPlus size={17} />
              Register
            </NavLink>

          </div>
        </div>
      )}
    </header>
  );
}