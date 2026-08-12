import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ConfirmModal from "../common/ConfirmModal";

import {
  FiSearch,
  FiShoppingCart,
  FiBell,
  FiMenu,
  FiX,
  FiLogIn,
  FiUserPlus,
  FiPackage,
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
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // =====================================================
  // LOAD USER
  // =====================================================

  useEffect(() => {
    const loadUser = () => {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (error) {
          console.error("Invalid user data:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("login", loadUser);
    window.addEventListener("logout", loadUser);

    return () => {
      window.removeEventListener("login", loadUser);
      window.removeEventListener("logout", loadUser);
    };
  }, []);

  // =====================================================
  // CART COUNT
  // =====================================================

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const storedCart =
          localStorage.getItem("molla_cart");

        if (!storedCart) {
          setCartCount(0);
          return;
        }

        const parsedCart = JSON.parse(storedCart);

        if (!Array.isArray(parsedCart)) {
          setCartCount(0);
          return;
        }

        const count = parsedCart.reduce(
          (total, item) =>
            total + Number(item.quantity || 0),
          0
        );

        setCartCount(count);
      } catch (error) {
        console.error("Cart count error:", error);
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener(
      "cartUpdated",
      updateCartCount
    );

    window.addEventListener(
      "storage",
      updateCartCount
    );

    return () => {
      window.removeEventListener(
        "cartUpdated",
        updateCartCount
      );

      window.removeEventListener(
        "storage",
        updateCartCount
      );
    };
  }, []);

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");

    setUser(null);

    setShowLogoutModal(false);
    setMenuOpen(false);
    setSearchOpen(false);

    window.dispatchEvent(new Event("logout"));

    navigate("/", {
      replace: true,
    });
  };

  // =====================================================
  // CART
  // =====================================================

  const handleCartClick = () => {
    setMenuOpen(false);
    navigate("/cart");
  };

  // =====================================================
  // MY ORDERS
  // =====================================================

  const handleMyOrdersClick = () => {
    setMenuOpen(false);

    const token = localStorage.getItem("token");

    // User is NOT logged in
    if (!token) {
      navigate("/login", {
        state: {
          from: "/my-orders",
        },
      });

      return;
    }

    // User is logged in
    navigate("/my-orders");
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">

        {/* =================================================
            MAIN NAVBAR
        ================================================== */}

        <div className="mx-auto flex h-[84px] w-full items-center justify-between px-5 sm:px-8 lg:px-12">

          {/* =================================================
              LOGO
          ================================================== */}

          <NavLink
            to="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 shadow-md">
              <HiLightningBolt className="text-2xl text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold leading-none text-gray-900">
                Molla IPS
              </h1>

              <p className="mt-1 text-xs text-gray-500">
                &amp; Solar House
              </p>
            </div>
          </NavLink>


          {/* =================================================
              DESKTOP NAVIGATION
          ================================================== */}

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

          </nav>


          {/* =================================================
              DESKTOP RIGHT SIDE
          ================================================== */}

          <div className="hidden items-center gap-5 lg:flex">

            {/* SEARCH */}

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
                  className={`h-10 w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400 ${
                    searchOpen
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setSearchOpen((prev) => !prev)
                }
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition ${
                  searchOpen
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                }`}
              >
                {searchOpen ? (
                  <FiX size={19} />
                ) : (
                  <FiSearch size={19} />
                )}
              </button>

            </div>


            {/* CART */}

            <button
              type="button"
              onClick={handleCartClick}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
              aria-label="Shopping Cart"
            >
              <FiShoppingCart size={21} />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-700 px-1 text-[10px] font-bold text-white">
                  {cartCount > 99
                    ? "99+"
                    : cartCount}
                </span>
              )}
            </button>


            {/* NOTIFICATION */}

            <button
              type="button"
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100 hover:text-blue-600"
              aria-label="Notifications"
            >
              <FiBell size={21} />

              <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>


            {/* DIVIDER */}

            <div className="h-6 w-px bg-gray-300"></div>


            {/* =================================================
                MY ORDERS
            ================================================== */}

            <button
              type="button"
              onClick={handleMyOrdersClick}
              className="group flex cursor-pointer items-center gap-2 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-2.5 text-[14px] font-bold text-blue-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:from-blue-100 hover:to-indigo-100 hover:shadow-md"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm transition group-hover:bg-indigo-600">
                <FiPackage size={16} />
              </span>

              <span>
                My Orders
              </span>
            </button>


            {/* =================================================
                USER / LOGIN
            ================================================== */}

            {user ? (
              <>
                <span className="text-[15px] font-semibold text-gray-700">
                  Hi, {user.name}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setShowLogoutModal(true)
                  }
                  className="cursor-pointer rounded-xl bg-red-500 px-6 py-2.5 text-[15px] font-semibold text-white transition hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="flex items-center gap-2 text-[15px] font-semibold text-gray-700 transition hover:text-blue-600"
                >
                  <FiLogIn size={17} />
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-[15px] font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-700 hover:to-indigo-700"
                >
                  <FiUserPlus size={17} />
                  Register
                </NavLink>
              </>
            )}

          </div>


          {/* =================================================
              MOBILE MENU BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() =>
              setMenuOpen((prev) => !prev)
            }
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-2xl text-gray-700 hover:bg-gray-100 lg:hidden"
            aria-label="Open Menu"
          >
            {menuOpen ? (
              <FiX />
            ) : (
              <FiMenu />
            )}
          </button>

        </div>


        {/* =================================================
            MOBILE MENU
        ================================================== */}

        {menuOpen && (
          <div className="border-t border-gray-200 bg-white lg:hidden">

            <div className="flex flex-col px-5 py-5">

              {/* MOBILE SEARCH */}

              <div className="mb-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">

                <FiSearch
                  size={18}
                  className="text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />

              </div>


              {/* NAV LINKS */}

              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-[15px] font-medium ${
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


              {/* MOBILE CART */}

              <button
                type="button"
                onClick={handleCartClick}
                className="relative flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-[15px] font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                <FiShoppingCart size={18} />

                Shopping Cart

                {cartCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-700 px-1 text-[10px] font-bold text-white">
                    {cartCount > 99
                      ? "99+"
                      : cartCount}
                  </span>
                )}
              </button>


              {/* =================================================
                  MOBILE MY ORDERS
              ================================================== */}

              <button
                type="button"
                onClick={handleMyOrdersClick}
                className="group mt-3 flex cursor-pointer items-center justify-center gap-3 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 text-[15px] font-bold text-blue-700 shadow-sm transition-all duration-200 hover:border-blue-300 hover:from-blue-100 hover:to-indigo-100 hover:shadow-md"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm transition group-hover:bg-indigo-600">
                  <FiPackage size={18} />
                </span>

                <span>
                  My Orders
                </span>
              </button>


              {/* MOBILE LOGIN */}

              {!user && (
                <>
                  <NavLink
                    to="/login"
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-[15px] font-semibold text-gray-700 hover:bg-gray-100"
                  >
                    <FiLogIn size={17} />
                    Login
                  </NavLink>

                  <NavLink
                    to="/register"
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-[15px] font-semibold text-white"
                  >
                    <FiUserPlus size={17} />
                    Register
                  </NavLink>
                </>
              )}


              {/* MOBILE LOGGED USER */}

              {user && (
                <>
                  <div className="mt-4 rounded-xl bg-gray-50 px-4 py-3 text-center text-sm font-semibold text-gray-700">
                    Hi, {user.name}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setShowLogoutModal(true);
                    }}
                    className="mt-3 cursor-pointer rounded-xl bg-red-500 px-4 py-3 text-[15px] font-semibold text-white hover:bg-red-600"
                  >
                    Logout
                  </button>
                </>
              )}

            </div>

          </div>
        )}

      </header>


      {/* =====================================================
          LOGOUT CONFIRM MODAL
      ====================================================== */}

      <ConfirmModal
        open={showLogoutModal}
        onClose={() =>
          setShowLogoutModal(false)
        }
        onConfirm={handleLogout}
      />

    </>
  );
}