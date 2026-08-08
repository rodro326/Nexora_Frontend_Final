import { useState } from "react";
import { ChevronLeft, ChevronRight, Search, Bell } from "lucide-react";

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
  const [collapsed, setCollapsed] = useState(false);
  const subtitle = pageSubtitle || getFormattedToday();

  return (
    <div style={{ width: "100%", fontFamily: "inherit" }}>
      <style>{`
        .topbar-icon-btn:hover {
          background-color: #f1f5f9;
        }
        .topbar-search-input {
          transition: box-shadow 120ms ease, border-color 120ms ease;
        }
        .topbar-search-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
        }
      `}</style>

      {/* Top row: search / bell / avatar */}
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
            <ChevronRight style={{ width: "16px", height: "16px", color: "#94a3b8" }} />
          ) : (
            <ChevronLeft style={{ width: "16px", height: "16px", color: "#94a3b8" }} />
          )}
        </button>

        {/* Search bar */}
        <div style={{ position: "relative", flex: "1 1 auto", maxWidth: "384px" }}>
          <Search
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "15px",
              height: "15px",
              color: "#94a3b8",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            placeholder="Search anything..."
            className="topbar-search-input"
            style={{
              width: "100%",
              boxSizing: "border-box",
              backgroundColor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              padding: "8px 16px 8px 36px",
              fontSize: "14px",
              color: "#334155",
            }}
          />
        </div>

        {/* Right side group */}
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {/* Notification bell */}
          <button
            className="topbar-icon-btn"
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
            <Bell style={{ width: "17px", height: "17px", color: "#64748b" }} />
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
          <div style={{ width: "1px", height: "28px", backgroundColor: "#e2e8f0" }} />

          {/* Avatar + info */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              paddingLeft: "12px",
              cursor: "pointer",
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
              <div style={{ fontSize: "12px", fontWeight: 600, color: "#1e293b" }}>
                Admin User
              </div>
              <div style={{ fontSize: "10px", color: "#94a3b8" }}>Super Admin</div>
            </div>
          </div>
        </div>
      </div>

      {/* Page title bar */}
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
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>
            {pageTitle}
          </div>
          <div style={{ fontSize: "14px", color: "#64748b", marginTop: "2px" }}>
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* Actions slot — pass buttons via props/children if needed */}
        </div>
      </div>
    </div>
  );
}