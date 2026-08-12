import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Bell,
  LogOut,
} from "lucide-react";

function getFormattedToday() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function AdminTopbar({
  pageTitle = "Dashboard Overview",
  pageSubtitle,
}) {
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);

  const subtitle = pageSubtitle || getFormattedToday();

  // =========================
  // ADMIN LOGOUT
  // =========================
  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) {
      return;
    }

    // Remove all possible authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");

    // Remove session storage data too
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("admin_token");
    sessionStorage.removeItem("admin_user");

    // Go to public website homepage after logout
    navigate("/", { replace: true });
  };

  // =========================
  // VIEW PUBLIC WEBSITE
  // =========================
  const handleViewWebsite = () => {
    // IMPORTANT:
    // Do NOT remove admin login here.
    // Admin should remain logged in to admin panel.
    navigate("/");
  };

  return (
    <div
      style={{
        width: "100%",
        fontFamily: "inherit",
      }}
    >
      <style>
        {`
          .topbar-icon-btn:hover {
            background-color: #f1f5f9;
          }

          .topbar-website-btn:hover {
            background-color: #1d4ed8 !important;
          }

          .topbar-logout-btn:hover {
            background-color: #fef2f2 !important;
            color: #dc2626 !important;
          }
        `}
      </style>

      {/* =========================
          TOP ROW
      ========================= */}
      <div
        style={{
          height: "64px",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "0 24px",
          boxSizing: "border-box",
          flexShrink: 0,
        }}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="topbar-icon-btn"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          style={{
            padding: "6px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          {collapsed ? (
            <ChevronRight
              style={{
                width: "16px",
                height: "16px",
                color: "#94a3b8",
              }}
            />
          ) : (
            <ChevronLeft
              style={{
                width: "16px",
                height: "16px",
                color: "#94a3b8",
              }}
            />
          )}
        </button>

        {/* Right side group */}
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {/* Notification */}
          <button
            className="topbar-icon-btn"
            title="Notifications"
            style={{
              position: "relative",
              padding: "8px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Bell
              style={{
                width: "17px",
                height: "17px",
                color: "#64748b",
              }}
            />

            <span
              style={{
                position: "absolute",
                top: "4px",
                right: "4px",
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#ef4444",
              }}
            />
          </button>

          {/* Divider */}
          <div
            style={{
              width: "1px",
              height: "28px",
              backgroundColor: "#e2e8f0",
              margin: "0 4px",
            }}
          />

          {/* =========================
              VIEW WEBSITE
          ========================= */}
          <button
            onClick={handleViewWebsite}
            className="topbar-website-btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "9px",
              padding: "9px 14px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "background-color 0.15s ease",
            }}
          >
            View Website
          </button>

          {/* Avatar + info */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              paddingLeft: "12px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              A
            </div>

            <div style={{ whiteSpace: "nowrap" }}>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#1e293b",
                }}
              >
                Admin User
              </div>

              <div
                style={{
                  fontSize: "10px",
                  color: "#94a3b8",
                }}
              >
                Super Admin
              </div>
            </div>
          </div>

          {/* =========================
              LOGOUT BUTTON
          ========================= */}
          <button
            onClick={handleLogout}
            className="topbar-logout-btn"
            title="Logout"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              padding: "8px 10px",
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              backgroundColor: "#ffffff",
              color: "#64748b",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 600,
              transition: "all 0.15s ease",
              marginLeft: "4px",
            }}
          >
            <LogOut
              style={{
                width: "15px",
                height: "15px",
              }}
            />

            Logout
          </button>
        </div>
      </div>

      {/* =========================
          PAGE TITLE BAR
      ========================= */}
      <div
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          padding: "16px 24px",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "#0f172a",
            }}
          >
            {pageTitle}
          </div>

          <div
            style={{
              fontSize: "14px",
              color: "#64748b",
              marginTop: "2px",
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          {/* Actions slot */}
        </div>
      </div>
    </div>
  );
}