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
        const storedCart = localStorage.getItem("molla_cart");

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
          (total, item) => total + Number(item.quantity || 0),
          0
        );

        setCartCount(count);
      } catch (error) {
        console.error("Cart count error:", error);
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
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
      <div className="pw-nav-outer">
        <header className="pw-nav-header">
          {/* ================================================= */}
          {/* MAIN NAVBAR */}
          {/* ================================================= */}

          <div className="pw-nav-bar">
            {/* ================================================= */}
            {/* LOGO */}
            {/* ================================================= */}

            <NavLink to="/" className="pw-nav-logo">
              <div className="pw-nav-logo-icon">
                <HiLightningBolt size={22} />
              </div>

              <div>
                <h1 className="pw-nav-logo-title">Molla IPS</h1>
                <p className="pw-nav-logo-subtitle">&amp; Solar House</p>
              </div>
            </NavLink>

            {/* ================================================= */}
            {/* DESKTOP NAVIGATION */}
            {/* ================================================= */}

            <nav className="pw-nav-links">
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    "pw-nav-link" + (isActive ? " pw-nav-link-active" : "")
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* ================================================= */}
            {/* DESKTOP RIGHT SIDE */}
            {/* ================================================= */}

            <div className="pw-nav-right">
              {/* SEARCH */}

              <div className="pw-search-group">
                <div
                  className={
                    "pw-search-box" + (searchOpen ? " pw-search-box-open" : "")
                  }
                >
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="pw-search-input"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSearchOpen((prev) => !prev)}
                  className={
                    "pw-icon-btn" + (searchOpen ? " pw-icon-btn-active" : "")
                  }
                >
                  {searchOpen ? <FiX size={19} /> : <FiSearch size={19} />}
                </button>
              </div>

              {/* CART */}

              <button
                type="button"
                onClick={handleCartClick}
                className="pw-icon-btn pw-icon-btn-relative"
                aria-label="Shopping Cart"
              >
                <FiShoppingCart size={21} />

                {cartCount > 0 && (
                  <span className="pw-badge">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* NOTIFICATION */}

              <button
                type="button"
                className="pw-icon-btn pw-icon-btn-relative"
                aria-label="Notifications"
              >
                <FiBell size={21} />
                <span className="pw-dot"></span>
              </button>

              {/* DIVIDER */}

              <div className="pw-divider"></div>

              {/* ================================================= */}
              {/* MY ORDERS */}
              {/* ================================================= */}

              <button
                type="button"
                onClick={handleMyOrdersClick}
                className="pw-orders-btn"
              >
                <span className="pw-orders-icon">
                  <FiPackage size={16} />
                </span>
                <span>My Orders</span>
              </button>

              {/* ================================================= */}
              {/* USER / LOGIN */}
              {/* ================================================= */}

              {user ? (
                <>
                  <span className="pw-user-name">Hi, {user.name}</span>

                  <button
                    type="button"
                    onClick={() => setShowLogoutModal(true)}
                    className="pw-logout-btn"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className="pw-login-link">
                    <FiLogIn size={17} />
                    Login
                  </NavLink>

                  <NavLink to="/register" className="pw-register-btn">
                    <FiUserPlus size={17} />
                    Register
                  </NavLink>
                </>
              )}
            </div>

            {/* ================================================= */}
            {/* MOBILE MENU BUTTON */}
            {/* ================================================= */}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="pw-mobile-toggle"
              aria-label="Open Menu"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* ================================================= */}
          {/* MOBILE MENU */}
          {/* ================================================= */}

          {menuOpen && (
            <div className="pw-mobile-menu">
              <div className="pw-mobile-menu-inner">
                {/* MOBILE SEARCH */}

                <div className="pw-mobile-search">
                  <FiSearch size={18} className="pw-mobile-search-icon" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="pw-mobile-search-input"
                  />
                </div>

                {/* NAV LINKS */}

                {navLinks.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      "pw-mobile-link" +
                      (isActive ? " pw-mobile-link-active" : "")
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}

                <hr className="pw-mobile-hr" />

                {/* MOBILE CART */}

                <button
                  type="button"
                  onClick={handleCartClick}
                  className="pw-mobile-cart-btn"
                >
                  <FiShoppingCart size={18} />
                  Shopping Cart
                  {cartCount > 0 && (
                    <span className="pw-badge pw-badge-inline">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </button>

                {/* MOBILE MY ORDERS */}

                <button
                  type="button"
                  onClick={handleMyOrdersClick}
                  className="pw-mobile-orders-btn"
                >
                  <span className="pw-orders-icon pw-orders-icon-lg">
                    <FiPackage size={18} />
                  </span>
                  <span>My Orders</span>
                </button>

                {/* MOBILE LOGIN */}

                {!user && (
                  <>
                    <NavLink
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="pw-mobile-login-btn"
                    >
                      <FiLogIn size={17} />
                      Login
                    </NavLink>

                    <NavLink
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="pw-mobile-register-btn"
                    >
                      <FiUserPlus size={17} />
                      Register
                    </NavLink>
                  </>
                )}

                {/* MOBILE LOGGED USER */}

                {user && (
                  <>
                    <div className="pw-mobile-user">Hi, {user.name}</div>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setShowLogoutModal(true);
                      }}
                      className="pw-mobile-logout-btn"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Spacer so page content doesn't sit under the fixed navbar */}
      <div className="pw-nav-spacer"></div>

      {/* =====================================================
          LOGOUT CONFIRM MODAL
      ====================================================== */}

      <ConfirmModal
        open={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
      />

      {/* =========================================================
         RAW CSS (scoped with pw- prefix)
      ========================================================= */}
      <style>{`
        .pw-nav-outer {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          background: #ffffff;
          border-bottom: 1px solid #eef1f5;
          padding: 14px 22px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          box-sizing: border-box;
        }
        .pw-nav-outer *, .pw-nav-outer *::before, .pw-nav-outer *::after {
          box-sizing: border-box;
        }

        .pw-nav-header {
          width: 100%;
        }

        .pw-nav-spacer {
          height: 82px;
        }

        .pw-nav-bar {
          max-width: 1680px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          background: #ffffff;
        }

        /* ---------- LOGO ---------- */
        .pw-nav-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .pw-nav-logo-icon {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #2563eb;
          color: #ffffff;
          box-shadow: 0 6px 14px rgba(37, 99, 235, 0.4);
        }
        .pw-nav-logo-title {
          margin: 0;
          font-size: 17px;
          font-weight: 800;
          line-height: 1;
          color: #0f172a;
          white-space: nowrap;
        }
        .pw-nav-logo-subtitle {
          margin: 4px 0 0;
          font-size: 11px;
          color: #64748b;
          white-space: nowrap;
        }

        /* ---------- NAV LINKS ---------- */
        .pw-nav-links {
          display: none;
          align-items: center;
          gap: 36px;
        }
        .pw-nav-link {
          font-size: 15px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          padding-bottom: 4px;
          border-bottom: 2px solid transparent;
          transition: color 0.2s ease, border-color 0.2s ease;
          white-space: nowrap;
        }
        .pw-nav-link:hover {
          color: #2563eb;
        }
        .pw-nav-link-active {
          color: #2563eb;
          border-bottom-color: #2563eb;
        }

        /* ---------- RIGHT SIDE ---------- */
        .pw-nav-right {
          display: none;
          align-items: center;
          gap: 18px;
        }

        .pw-search-group {
          display: flex;
          align-items: center;
        }
        .pw-search-box {
          display: flex;
          align-items: center;
          overflow: hidden;
          border-radius: 999px;
          border: 1px solid transparent;
          width: 0;
          transition: width 0.3s ease, border-color 0.3s ease, background 0.3s ease, padding 0.3s ease;
        }
        .pw-search-box-open {
          width: 220px;
          border-color: #e5e7eb;
          background: #f9fafb;
          padding: 0 16px;
        }
        .pw-search-input {
          height: 40px;
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          font-size: 14px;
          color: #374151;
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .pw-search-box-open .pw-search-input {
          opacity: 1;
        }
        .pw-search-input::placeholder {
          color: #9ca3af;
        }

        .pw-icon-btn {
          position: relative;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          border: none;
          background: transparent;
          color: #4b5563;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .pw-icon-btn:hover {
          background: #f3f4f6;
          color: #2563eb;
        }
        .pw-icon-btn-active {
          background: #2563eb;
          color: #ffffff;
        }
        .pw-icon-btn-active:hover {
          background: #2563eb;
          color: #ffffff;
        }

        .pw-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          display: flex;
          height: 20px;
          min-width: 20px;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: #1d4ed8;
          padding: 0 4px;
          font-size: 10px;
          font-weight: 700;
          color: #ffffff;
        }
        .pw-dot {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: #ef4444;
          box-shadow: 0 0 0 2px #ffffff;
        }

        .pw-divider {
          width: 1px;
          height: 24px;
          background: #d1d5db;
        }

        .pw-orders-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          border-radius: 12px;
          border: 1px solid #bfdbfe;
          background: linear-gradient(to right, #eff6ff, #eef2ff);
          padding: 10px 16px;
          font-size: 14px;
          font-weight: 700;
          color: #1d4ed8;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
          transition: all 0.2s ease;
        }
        .pw-orders-btn:hover {
          border-color: #93c5fd;
          background: linear-gradient(to right, #dbeafe, #e0e7ff);
          box-shadow: 0 6px 14px rgba(37, 99, 235, 0.15);
          transform: translateY(-1px);
        }
        .pw-orders-icon {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: #2563eb;
          color: #ffffff;
          transition: background 0.2s ease;
        }
        .pw-orders-btn:hover .pw-orders-icon {
          background: #4f46e5;
        }

        .pw-user-name {
          font-size: 15px;
          font-weight: 600;
          color: #374151;
          white-space: nowrap;
        }
        .pw-logout-btn {
          cursor: pointer;
          border: none;
          border-radius: 12px;
          background: #ef4444;
          padding: 10px 24px;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          transition: background 0.2s ease;
        }
        .pw-logout-btn:hover {
          background: #dc2626;
        }

        .pw-login-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 600;
          color: #374151;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease;
        }
        .pw-login-link:hover {
          color: #2563eb;
        }
        .pw-register-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 12px;
          background: linear-gradient(to right, #2563eb, #4f46e5);
          padding: 10px 24px;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 8px 18px rgba(59, 130, 246, 0.25);
          transition: background 0.2s ease;
        }
        .pw-register-btn:hover {
          background: linear-gradient(to right, #1d4ed8, #4338ca);
        }

        /* ---------- MOBILE TOGGLE ---------- */
        .pw-mobile-toggle {
          display: flex;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: #374151;
          font-size: 22px;
          cursor: pointer;
        }
        .pw-mobile-toggle:hover {
          background: #f3f4f6;
        }

        /* ---------- MOBILE MENU ---------- */
        .pw-mobile-menu {
          margin-top: 10px;
          max-width: 1680px;
          margin-left: auto;
          margin-right: auto;
          border-radius: 0;
          background: #ffffff;
          border-top: 1px solid #eef1f5;
          overflow: hidden;
        }
        .pw-mobile-menu-inner {
          display: flex;
          flex-direction: column;
          padding: 20px;
        }
        .pw-mobile-search {
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          background: #f9fafb;
          padding: 12px 16px;
        }
        .pw-mobile-search-icon {
          color: #9ca3af;
          flex-shrink: 0;
        }
        .pw-mobile-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          font-size: 14px;
          color: #374151;
        }
        .pw-mobile-search-input::placeholder {
          color: #9ca3af;
        }
        .pw-mobile-link {
          border-radius: 10px;
          padding: 12px 16px;
          font-size: 15px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
        }
        .pw-mobile-link:hover {
          background: #f3f4f6;
        }
        .pw-mobile-link-active {
          background: #eff6ff;
          color: #2563eb;
        }
        .pw-mobile-hr {
          margin: 16px 0;
          border: none;
          border-top: 1px solid #e5e7eb;
        }
        .pw-mobile-cart-btn {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          background: #ffffff;
          padding: 12px 16px;
          font-size: 15px;
          font-weight: 600;
          color: #374151;
        }
        .pw-mobile-cart-btn:hover {
          background: #eff6ff;
          color: #2563eb;
        }
        .pw-badge-inline {
          position: static;
        }
        .pw-mobile-orders-btn {
          margin-top: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: pointer;
          border-radius: 12px;
          border: 1px solid #bfdbfe;
          background: linear-gradient(to right, #eff6ff, #eef2ff);
          padding: 12px 16px;
          font-size: 15px;
          font-weight: 700;
          color: #1d4ed8;
        }
        .pw-mobile-orders-btn:hover {
          border-color: #93c5fd;
          background: linear-gradient(to right, #dbeafe, #e0e7ff);
        }
        .pw-orders-icon-lg {
          width: 32px;
          height: 32px;
        }
        .pw-mobile-login-btn {
          margin-top: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          padding: 12px 16px;
          font-size: 15px;
          font-weight: 600;
          color: #374151;
          text-decoration: none;
        }
        .pw-mobile-login-btn:hover {
          background: #f3f4f6;
        }
        .pw-mobile-register-btn {
          margin-top: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 12px;
          background: linear-gradient(to right, #2563eb, #4f46e5);
          padding: 12px 16px;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          text-decoration: none;
        }
        .pw-mobile-user {
          margin-top: 16px;
          border-radius: 12px;
          background: #f9fafb;
          padding: 12px 16px;
          text-align: center;
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }
        .pw-mobile-logout-btn {
          margin-top: 12px;
          cursor: pointer;
          border: none;
          border-radius: 12px;
          background: #ef4444;
          padding: 12px 16px;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
        }
        .pw-mobile-logout-btn:hover {
          background: #dc2626;
        }

        /* ---------- RESPONSIVE ---------- */
        @media (min-width: 1024px) {
          .pw-nav-links { display: flex; }
          .pw-nav-right { display: flex; }
          .pw-mobile-toggle { display: none; }
          .pw-mobile-menu { display: none; }
        }
      `}</style>
    </>
  );
}