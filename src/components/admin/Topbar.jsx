import { useNavigate } from "react-router-dom";
import {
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

function getAdminUser() {
  try {
    const adminUser =
      localStorage.getItem("admin_user");

    if (adminUser) {
      return JSON.parse(adminUser);
    }
  } catch (error) {
    console.error(
      "Failed to read admin user:",
      error
    );
  }

  return null;
}

export default function AdminTopbar({
  pageTitle = "Dashboard Overview",
  pageSubtitle,
}) {
  const navigate = useNavigate();

  const adminUser = getAdminUser();

  // Admin name
  const adminName =
    adminUser?.name ||
    adminUser?.username ||
    adminUser?.full_name ||
    adminUser?.fullName ||
    "Admin User";

  // Admin email
  const adminEmail =
    adminUser?.email ||
    adminUser?.mail ||
    "";

  // Avatar letter
  const avatarLetter = (
    adminName !== "Admin User"
      ? adminName
      : adminEmail || "A"
  )
    .charAt(0)
    .toUpperCase();

  const subtitle =
    pageSubtitle || getFormattedToday();

  // Logout
  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) {
      return;
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("admin_token");
    sessionStorage.removeItem("admin_user");

    navigate("/", {
      replace: true,
    });
  };

  // View website
  const handleViewWebsite = () => {
    navigate("/");
  };

  return (
    <div
      style={{
        width: "100%",
        fontFamily: "inherit",
        backgroundColor: "#ffffff",
      }}
    >
      <style>
        {`
          .topbar-icon-btn {
            transition:
              background-color 150ms ease,
              color 150ms ease;
          }

          .topbar-icon-btn:hover {
            background-color: #f8fafc;
            color: #334155;
          }

          .topbar-website-btn:hover {
            background-color: #1d4ed8 !important;
            transform: translateY(-1px);
          }

          .topbar-logout-btn:hover {
            background-color: #fef2f2 !important;
            border-color: #fecaca !important;
            color: #dc2626 !important;
          }
        `}
      </style>

      {/* =================================================
          TOP ROW
      ================================================== */}

      <div
        style={{
          height: "64px",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          padding: "0 22px",
          boxSizing: "border-box",
          flexShrink: 0,
        }}
      >
        {/* Right side */}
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
            type="button"
            className="topbar-icon-btn"
            title="Notifications"
            style={{
              position: "relative",
              width: "34px",
              height: "34px",
              borderRadius: "9px",
              border: "1px solid transparent",
              backgroundColor: "transparent",
              color: "#64748b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Bell
              size={17}
              strokeWidth={2}
            />

            {/* Notification dot */}
            <span
              style={{
                position: "absolute",
                top: "7px",
                right: "7px",
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                backgroundColor: "#ef4444",
                border: "2px solid #ffffff",
                boxSizing: "content-box",
              }}
            />
          </button>

          {/* Divider */}
          <div
            style={{
              width: "1px",
              height: "28px",
              backgroundColor: "#e2e8f0",
              margin: "0 5px",
            }}
          />

          {/* View Website */}
          <button
            type="button"
            onClick={handleViewWebsite}
            className="topbar-website-btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              padding: "8px 13px",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              transition:
                "background-color 150ms ease, transform 150ms ease",
            }}
          >
            View Website
          </button>

          {/* Admin profile */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              paddingLeft: "8px",
              marginLeft: "2px",
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "9px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {avatarLetter}
            </div>

            {/* Name and email */}
            <div
              style={{
                whiteSpace: "nowrap",
                maxWidth: "180px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#1e293b",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {adminName}
              </div>

              <div
                style={{
                  fontSize: "10px",
                  color: "#94a3b8",
                  marginTop: "1px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {adminEmail || "Super Admin"}
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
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
              transition: "all 150ms ease",
              marginLeft: "3px",
            }}
          >
            <LogOut
              size={14}
              strokeWidth={2}
            />

            Logout
          </button>
        </div>
      </div>

      {/* =================================================
          PAGE HEADER
      ================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
          padding: "14px 24px",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          minHeight: "72px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "17px",
              fontWeight: 700,
              color: "#0f172a",
              letterSpacing: "-0.01em",
            }}
          >
            {pageTitle}
          </div>

          <div
            style={{
              fontSize: "12px",
              color: "#64748b",
              marginTop: "3px",
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  );
}