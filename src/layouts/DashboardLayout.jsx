import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

import ConfirmModal from "../components/common/ConfirmModal";
import Sidebar from "../components/admin/Sidebar";
import Topbar from "../components/admin/Topbar";

function DashboardLayout() {
  const navigate = useNavigate();

  const [showLogout, setShowLogout] = useState(false);

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    console.log("Logout clicked");

    // Admin authentication
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");

    // Customer authentication
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Technician authentication
    localStorage.removeItem("technician_token");
    localStorage.removeItem("technician_user");

    // Session storage
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("admin_token");
    sessionStorage.removeItem("admin_user");
    sessionStorage.removeItem("technician_token");
    sessionStorage.removeItem("technician_user");

    setShowLogout(false);

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        minHeight: "100vh",

        display: "flex",

        backgroundColor: "#f8fafc",

        overflow: "hidden",
      }}
    >
      {/* =================================================
          SIDEBAR
      ================================================== */}

      <aside
        style={{
          height: "100vh",

          flexShrink: 0,

          overflow: "hidden",

          position: "relative",

          zIndex: 30,
        }}
      >
        <Sidebar
          onLogout={() => setShowLogout(true)}
        />
      </aside>

      {/* =================================================
          MAIN ADMIN AREA
      ================================================== */}

      <section
        style={{
          flex: 1,

          minWidth: 0,

          height: "100vh",

          display: "flex",

          flexDirection: "column",

          overflow: "hidden",
        }}
      >
        {/* =================================================
            TOPBAR
        ================================================== */}

        <header
          style={{
            flexShrink: 0,

            width: "100%",

            backgroundColor: "#ffffff",

            position: "relative",

            zIndex: 20,
          }}
        >
          <Topbar />
        </header>

        {/* =================================================
            MODULE CONTENT
            ONLY THIS AREA SCROLLS
        ================================================== */}

        <main
          className="admin-module-scroll"
          style={{
            flex: 1,

            minHeight: 0,

            minWidth: 0,

            width: "100%",

            overflowY: "auto",

            overflowX: "auto",

            backgroundColor: "#f8fafc",

            boxSizing: "border-box",

            padding: "32px",
          }}
        >
          {/* =================================================
              CONTENT WRAPPER

              Prevents module from getting squeezed/cut.
          ================================================== */}

          <div
            style={{
              width: "100%",

              minWidth: 0,

              boxSizing: "border-box",
            }}
          >
            <Outlet />
          </div>
        </main>
      </section>

      {/* =================================================
          LOGOUT MODAL
      ================================================== */}

      {showLogout && (
        <ConfirmModal
          title="Logout"
          message="Are you sure you want to logout?"
          confirmText="Logout"
          cancelText="Cancel"
          onConfirm={handleLogout}
          onCancel={() => setShowLogout(false)}
        />
      )}

      {/* =================================================
          SCROLLBAR
      ================================================== */}

      <style>
        {`
          .admin-module-scroll {
            scrollbar-width: thin;
            scrollbar-color: #cbd5e1 transparent;
          }

          .admin-module-scroll::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }

          .admin-module-scroll::-webkit-scrollbar-track {
            background: transparent;
          }

          .admin-module-scroll::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 10px;
          }

          .admin-module-scroll::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }

          .admin-module-scroll::-webkit-scrollbar-corner {
            background: transparent;
          }
        `}
      </style>
    </div>
  );
}

export default DashboardLayout;