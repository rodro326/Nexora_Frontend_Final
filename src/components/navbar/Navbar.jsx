
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ConfirmModal from "../common/ConfirmModal";

import {
  FiShoppingCart,
  FiMenu,
  FiX,
  FiLogIn,
  FiUserPlus,
  FiPackage,
  FiBell,
} from "react-icons/fi";

import { HiLightningBolt } from "react-icons/hi";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  // Load logged-in user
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

  // Cart count
  useEffect(() => {
    const updateCartCount = () => {
      try {
        const storedCart = localStorage.getItem("nexora_cart");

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

  // Fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setNotifications([]);
        setUnreadCount(0);
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/notifications",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch notifications");
        }

        const data = await response.json();

        setNotifications(data.notifications || []);
        setUnreadCount(data.unread_count || 0);
      } catch (error) {
        console.error("Notification fetch error:", error);
        setNotifications([]);
        setUnreadCount(0);
      }
    };

    fetchNotifications();
  }, [user]);

  // Logout
  // Logout and clear the previous user's cart
const handleLogout = () => {
  // Clear authentication data
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("authToken");

  // Clear cart data
  localStorage.removeItem("nexora_cart");

  // Reset Navbar state
  setUser(null);
  setCartCount(0);
  setNotifications([]);
  setUnreadCount(0);
  setShowNotifications(false);
  setShowLogoutModal(false);
  setMenuOpen(false);

  // Notify other components
  window.dispatchEvent(new Event("cartUpdated"));
  window.dispatchEvent(new Event("logout"));

  // Redirect to homepage
  navigate("/", { replace: true });
};

  // Cart
  const handleCartClick = () => {
    setMenuOpen(false);
    navigate("/cart");
  };

  // My orders
  const handleMyOrdersClick = () => {
    setMenuOpen(false);

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: { from: "/my-orders" },
      });

      return;
    }

    navigate("/my-orders");
  };

  // Mark notification as read
  const handleNotificationClick = async (notification) => {
    if (!notification.is_read) {
      const token = localStorage.getItem("token");

      try {
        const response = await fetch(
          `http://127.0.0.1:8000/api/notifications/${notification.id}/read`,
          {
            method: "PATCH",
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          setNotifications((prev) =>
            prev.map((item) =>
              item.id === notification.id
                ? { ...item, is_read: true }
                : item
            )
          );

          setUnreadCount((prev) => (prev > 0 ? prev - 1 : 0));
        }
      } catch (error) {
        console.error("Mark notification error:", error);
      }
    }
  };

  // Notification list
  const renderNotifications = () => (
    <>
      {notifications.length === 0 ? (
        <div className="nx-empty-notification">
          No notifications yet
        </div>
      ) : (
        notifications.map((notification) => (
          <button
            key={notification.id}
            type="button"
            onClick={() => handleNotificationClick(notification)}
            className={
              "nx-notification-item" +
              (!notification.is_read ? " nx-unread" : "")
            }
          >
            <div className="nx-notification-title">
              {notification.title}
            </div>

            <div className="nx-notification-message">
              {notification.message}
            </div>

            {notification.created_at && (
              <div className="nx-notification-date">
                {new Date(notification.created_at).toLocaleString()}
              </div>
            )}
          </button>
        ))
      )}
    </>
  );

  return (
    <>
      <div className="nx-nav-outer">
        <header className="nx-nav-header">
          <div className="nx-nav-bar">

            {/* LOGO */}
            <NavLink to="/" className="nx-logo">
              <div className="nx-logo-icon">
                <HiLightningBolt size={25} />
              </div>

              <div className="nx-logo-text">
                <h1>Nexora</h1>
                <p>Technology Marketplace</p>
              </div>
            </NavLink>

            {/* DESKTOP NAVIGATION */}
            <nav className="nx-nav-links">
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    "nx-nav-link" + (isActive ? " active" : "")
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* DESKTOP ACTIONS */}
            <div className="nx-nav-actions">

              {/* CART */}
              <button
                type="button"
                onClick={handleCartClick}
                className="nx-icon-btn"
                aria-label="Shopping Cart"
              >
                <FiShoppingCart size={21} />

                {cartCount > 0 && (
                  <span className="nx-badge">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              {/* NOTIFICATIONS */}
              {user && (
                <div className="nx-notification-wrapper">
                  <button
                    type="button"
                    onClick={() =>
                      setShowNotifications((prev) => !prev)
                    }
                    className="nx-icon-btn"
                    aria-label="Notifications"
                  >
                    <FiBell size={21} />

                    {unreadCount > 0 && (
                      <span className="nx-badge">
                        {unreadCount > 99 ? "99+" : unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="nx-notification-dropdown">
                      <div className="nx-notification-header">
                        <strong>Notifications</strong>

                        {unreadCount > 0 && (
                          <span>{unreadCount} unread</span>
                        )}
                      </div>

                      <div className="nx-notification-list">
                        {renderNotifications()}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="nx-divider" />

              {/* MY ORDERS */}
              <button
                type="button"
                onClick={handleMyOrdersClick}
                className="nx-orders-btn"
              >
                <span className="nx-orders-icon">
                  <FiPackage size={17} />
                </span>
                My Orders
              </button>

              {/* USER / LOGIN */}
              {user ? (
                <>
                  <span className="nx-user-name">
                    Hi, {user.name}
                  </span>

                  <button
                    type="button"
                    onClick={() => setShowLogoutModal(true)}
                    className="nx-logout-btn"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" className="nx-login-btn">
                    <FiLogIn size={17} />
                    Login
                  </NavLink>

                  <NavLink to="/register" className="nx-register-btn">
                    <FiUserPlus size={17} />
                    Register
                  </NavLink>
                </>
              )}
            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="nx-mobile-toggle"
              aria-label="Toggle Menu"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* MOBILE MENU */}
          {menuOpen && (
            <div className="nx-mobile-menu">
              <div className="nx-mobile-inner">

                {navLinks.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      "nx-mobile-link" +
                      (isActive ? " active" : "")
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}

                <hr />

                {/* MOBILE CART */}
                <button
                  type="button"
                  onClick={handleCartClick}
                  className="nx-mobile-action"
                >
                  <FiShoppingCart size={18} />
                  Shopping Cart

                  {cartCount > 0 && (
                    <span className="nx-badge-inline">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </button>

                {/* MOBILE NOTIFICATIONS */}
                {user && (
                  <div className="nx-mobile-notifications">
                    <button
                      type="button"
                      onClick={() =>
                        setShowNotifications((prev) => !prev)
                      }
                      className="nx-mobile-action"
                    >
                      <FiBell size={18} />
                      Notifications

                      {unreadCount > 0 && (
                        <span className="nx-badge-inline">
                          {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                      )}
                    </button>

                    {showNotifications && (
                      <div className="nx-mobile-notification-list">
                        {renderNotifications()}
                      </div>
                    )}
                  </div>
                )}

                {/* MOBILE ORDERS */}
                <button
                  type="button"
                  onClick={handleMyOrdersClick}
                  className="nx-mobile-orders"
                >
                  <FiPackage size={19} />
                  My Orders
                </button>

                {/* MOBILE LOGIN */}
                {!user && (
                  <>
                    <NavLink
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="nx-mobile-login"
                    >
                      <FiLogIn size={17} />
                      Login
                    </NavLink>

                    <NavLink
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="nx-mobile-register"
                    >
                      <FiUserPlus size={17} />
                      Register
                    </NavLink>
                  </>
                )}

                {/* MOBILE LOGGED USER */}
                {user && (
                  <>
                    <div className="nx-mobile-user">
                      Hi, {user.name}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setShowLogoutModal(true);
                      }}
                      className="nx-mobile-logout"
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

      <div className="nx-nav-spacer" />

      <ConfirmModal
        open={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
      />

      {/* NAVBAR STYLES */}
      <style>{`

        /* MAIN NAVBAR */
        .nx-nav-outer {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 12px 24px;
          background: rgba(255,255,255,0.96);
          border-bottom: 1px solid #e0e7ff;
          box-shadow: 0 4px 22px rgba(30,41,59,0.05);
          backdrop-filter: blur(14px);
          font-family: -apple-system, BlinkMacSystemFont,
            "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          box-sizing: border-box;
        }

        .nx-nav-outer *,
        .nx-nav-outer *::before,
        .nx-nav-outer *::after {
          box-sizing: border-box;
        }

        .nx-nav-header {
          width: 100%;
        }

        .nx-nav-spacer {
          height: 76px;
        }

        .nx-nav-bar {
          max-width: 1680px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        /* LOGO */
        .nx-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .nx-logo-icon {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          color: white;
          background: linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed);
          box-shadow: 0 7px 18px rgba(79,70,229,0.28);
        }

        .nx-logo-text h1 {
          margin: 0;
          font-size: 20px;
          font-weight: 850;
          letter-spacing: -0.7px;
          color: #111827;
          line-height: 1.2;
        }

        .nx-logo-text p {
          margin: 3px 0 0;
          font-size: 11px;
          font-weight: 500;
          color: #64748b;
          white-space: nowrap;
        }

        /* DESKTOP LINKS */
        .nx-nav-links {
          display: none;
          align-items: center;
          gap: 34px;
        }

        .nx-nav-link {
          position: relative;
          padding: 10px 0;
          color: #475569;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          transition: color 0.2s ease;
        }

        .nx-nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 3px;
          width: 0;
          height: 2px;
          border-radius: 5px;
          background: linear-gradient(90deg,#2563eb,#7c3aed);
          transition: width 0.25s ease;
        }

        .nx-nav-link:hover,
        .nx-nav-link.active {
          color: #4f46e5;
        }

        .nx-nav-link:hover::after,
        .nx-nav-link.active::after {
          width: 100%;
        }

        /* RIGHT ACTIONS */
        .nx-nav-actions {
          display: none;
          align-items: center;
          gap: 14px;
        }

        .nx-icon-btn {
          position: relative;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 12px;
          background: transparent;
          color: #475569;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nx-icon-btn:hover {
          background: #eef2ff;
          color: #4f46e5;
        }

        .nx-badge {
          position: absolute;
          top: -3px;
          right: -3px;
          min-width: 19px;
          height: 19px;
          padding: 0 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: linear-gradient(135deg,#4f46e5,#7c3aed);
          color: white;
          font-size: 10px;
          font-weight: 800;
        }

        .nx-divider {
          width: 1px;
          height: 25px;
          background: #e2e8f0;
          margin: 0 2px;
        }

        /* NOTIFICATIONS */
        .nx-notification-wrapper {
          position: relative;
        }

        .nx-notification-dropdown {
          position: absolute;
          top: 52px;
          right: -70px;
          width: 350px;
          max-height: 420px;
          overflow-y: auto;
          border: 1px solid #e0e7ff;
          border-radius: 16px;
          background: white;
          box-shadow: 0 15px 40px rgba(15,23,42,0.14);
          z-index: 200;
        }

        .nx-notification-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 1px solid #eef2ff;
          color: #111827;
        }

        .nx-notification-header span {
          color: #4f46e5;
          font-size: 12px;
          font-weight: 700;
        }

        .nx-notification-list,
        .nx-mobile-notification-list {
          display: flex;
          flex-direction: column;
        }

        .nx-notification-item {
          width: 100%;
          padding: 14px 16px;
          border: none;
          border-bottom: 1px solid #f1f5f9;
          background: white;
          text-align: left;
          cursor: pointer;
        }

        .nx-notification-item:hover {
          background: #f8faff;
        }

        .nx-notification-item.nx-unread {
          border-left: 3px solid #6366f1;
          background: #eef2ff;
        }

        .nx-notification-title {
          color: #1e293b;
          font-size: 14px;
          font-weight: 700;
        }

        .nx-notification-message {
          margin-top: 5px;
          color: #64748b;
          font-size: 13px;
          line-height: 1.5;
        }

        .nx-notification-date {
          margin-top: 8px;
          color: #94a3b8;
          font-size: 11px;
        }

        .nx-empty-notification {
          padding: 28px 16px;
          color: #64748b;
          text-align: center;
          font-size: 13px;
        }

        /* MY ORDERS */
        .nx-orders-btn {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 9px 14px;
          border: 1px solid #c7d2fe;
          border-radius: 12px;
          background: linear-gradient(135deg,#eef2ff,#f5f3ff);
          color: #4338ca;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nx-orders-btn:hover {
          transform: translateY(-2px);
          border-color: #a5b4fc;
          box-shadow: 0 6px 16px rgba(79,70,229,0.12);
        }

        .nx-orders-icon {
          width: 27px;
          height: 27px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: linear-gradient(135deg,#4f46e5,#7c3aed);
          color: white;
        }

        /* LOGIN */
        .nx-login-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 18px;
          border: 1px solid #c7d2fe;
          border-radius: 12px;
          background: white;
          color: #4f46e5;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          transition: all 0.2s ease;
        }

        .nx-login-btn:hover {
          background: #eef2ff;
          border-color: #a5b4fc;
        }

        /* REGISTER */
        .nx-register-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 11px 20px;
          border-radius: 12px;
          background: linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed);
          color: white;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 7px 18px rgba(79,70,229,0.22);
          transition: all 0.2s ease;
        }

        .nx-register-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(79,70,229,0.3);
        }

        /* USER */
        .nx-user-name {
          color: #334155;
          font-size: 14px;
          font-weight: 650;
          white-space: nowrap;
        }

        .nx-logout-btn,
        .nx-mobile-logout {
          padding: 10px 18px;
          border: none;
          border-radius: 10px;
          background: #ef4444;
          color: white;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
        }

        .nx-logout-btn:hover,
        .nx-mobile-logout:hover {
          background: #dc2626;
        }

        /* MOBILE TOGGLE */
        .nx-mobile-toggle {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #e0e7ff;
          border-radius: 12px;
          background: #f8faff;
          color: #4f46e5;
          font-size: 22px;
          cursor: pointer;
        }

        .nx-mobile-toggle:hover {
          background: #eef2ff;
        }

        /* MOBILE MENU */
        .nx-mobile-menu {
          max-width: 1680px;
          margin: 12px auto 0;
          border-top: 1px solid #e0e7ff;
          background: white;
        }

        .nx-mobile-inner {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 18px 4px 12px;
        }

        .nx-mobile-link {
          padding: 12px 15px;
          border-radius: 10px;
          color: #475569;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
        }

        .nx-mobile-link:hover,
        .nx-mobile-link.active {
          background: #eef2ff;
          color: #4f46e5;
        }

        .nx-mobile-inner hr {
          width: 100%;
          margin: 10px 0;
          border: none;
          border-top: 1px solid #e2e8f0;
        }

        .nx-mobile-action {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 13px 15px;
          border: 1px solid #e0e7ff;
          border-radius: 12px;
          background: white;
          color: #334155;
          font-size: 14px;
          font-weight: 650;
          cursor: pointer;
        }

        .nx-mobile-action:hover {
          background: #eef2ff;
          color: #4f46e5;
        }

        .nx-badge-inline {
          min-width: 20px;
          height: 20px;
          padding: 0 5px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: #4f46e5;
          color: white;
          font-size: 10px;
          font-weight: 800;
        }

        .nx-mobile-notifications {
          margin-top: 4px;
        }

        .nx-mobile-notification-list {
          max-height: 300px;
          margin-top: 8px;
          overflow-y: auto;
          border: 1px solid #e0e7ff;
          border-radius: 12px;
        }

        .nx-mobile-orders {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 4px;
          padding: 13px;
          border: 1px solid #c7d2fe;
          border-radius: 12px;
          background: linear-gradient(135deg,#eef2ff,#f5f3ff);
          color: #4338ca;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .nx-mobile-login,
        .nx-mobile-register {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 4px;
          padding: 13px;
          border-radius: 12px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
        }

        .nx-mobile-login {
          border: 1px solid #c7d2fe;
          background: white;
          color: #4f46e5;
        }

        .nx-mobile-register {
          background: linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed);
          color: white;
        }

        .nx-mobile-user {
          margin-top: 8px;
          padding: 13px;
          border-radius: 12px;
          background: #f1f5f9;
          color: #334155;
          text-align: center;
          font-size: 14px;
          font-weight: 700;
        }

        .nx-mobile-logout {
          margin-top: 4px;
        }

        /* RESPONSIVE */
        @media (min-width: 1024px) {
          .nx-nav-links {
            display: flex;
          }

          .nx-nav-actions {
            display: flex;
          }

          .nx-mobile-toggle,
          .nx-mobile-menu {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .nx-nav-outer {
            padding: 10px 15px;
          }

          .nx-nav-spacer {
            height: 66px;
          }

          .nx-logo-icon {
            width: 41px;
            height: 41px;
          }

          .nx-logo-text h1 {
            font-size: 18px;
          }

          .nx-logo-text p {
            font-size: 10px;
          }

          .nx-nav-bar {
            gap: 10px;
          }
        }

        /* NEXORA GREEN THEME */
        .nx-logo-icon {
          background: linear-gradient(135deg, #059669, #10b981, #34d399);
          box-shadow: 0 7px 18px rgba(16, 185, 129, 0.25);
        }

        .nx-nav-link::after {
          background: linear-gradient(90deg, #059669, #34d399);
        }

        .nx-nav-link:hover,
        .nx-nav-link.active {
          color: #059669;
        }

        .nx-icon-btn:hover {
          background: #ecfdf5;
          color: #059669;
        }

        .nx-badge,
        .nx-badge-inline {
          background: linear-gradient(135deg, #059669, #10b981);
        }

        .nx-orders-btn {
          border-color: #a7f3d0;
          background: linear-gradient(135deg, #ecfdf5, #d1fae5);
          color: #047857;
        }

        .nx-orders-btn:hover {
          border-color: #6ee7b7;
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.15);
        }

        .nx-orders-icon {
          background: linear-gradient(135deg, #059669, #10b981);
        }

        .nx-login-btn {
          border-color: #a7f3d0;
          color: #047857;
        }

        .nx-login-btn:hover {
          background: #ecfdf5;
          border-color: #6ee7b7;
        }

        .nx-register-btn {
          background: linear-gradient(135deg, #059669, #10b981, #34d399);
          box-shadow: 0 7px 18px rgba(16, 185, 129, 0.22);
        }

        .nx-mobile-toggle {
          border-color: #a7f3d0;
          background: #ecfdf5;
          color: #059669;
        }

        .nx-mobile-toggle:hover {
          background: #d1fae5;
        }

        .nx-mobile-link:hover,
        .nx-mobile-link.active {
          background: #ecfdf5;
          color: #059669;
        }

        .nx-mobile-action:hover {
          background: #ecfdf5;
          color: #059669;
        }

        .nx-mobile-orders {
          border-color: #a7f3d0;
          background: linear-gradient(135deg, #ecfdf5, #d1fae5);
          color: #047857;
        }

        .nx-mobile-login {
          border-color: #a7f3d0;
          color: #047857;
        }

        .nx-mobile-register {
          background: linear-gradient(135deg, #059669, #10b981, #34d399);
        }

        .nx-notification-header span {
          color: #059669;
        }

        .nx-notification-item.nx-unread {
          border-left-color: #10b981;
          background: #ecfdf5;
        }

      `}</style>
    </>
  );
}
