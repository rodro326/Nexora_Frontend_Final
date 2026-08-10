import { NavLink, useLocation } from "react-router-dom";

import {
  FiHome,
  FiClipboard,
  FiCalendar,
  FiTool,
  FiBell,
  FiUser,
  FiLogOut,
  FiZap,
} from "react-icons/fi";

import MyAssignments from "./assignments/MyAssignments";
import MySchedule from "./schedule/MySchedule";
import ServiceHistory from "./service-history/ServiceHistory";
import Notifications from "./notifications/Notifications";
import Profile from "./profile/Profile";

const technicianLinks = [
  {
    name: "Dashboard",
    path: "/technician/dashboard",
    icon: FiHome,
  },
  {
    name: "My Assignments",
    path: "/technician/assignments",
    icon: FiClipboard,
  },
  {
    name: "My Schedule",
    path: "/technician/schedule",
    icon: FiCalendar,
  },
  {
    name: "Service History",
    path: "/technician/service-history",
    icon: FiTool,
  },
  {
    name: "Notifications",
    path: "/technician/notifications",
    icon: FiBell,
  },
  {
    name: "Profile",
    path: "/technician/profile",
    icon: FiUser,
  },
];

export default function TechnicianDashboard() {
  const location = useLocation();

  const isAssignments =
    location.pathname === "/technician/assignments";

  const isSchedule =
    location.pathname === "/technician/schedule";
    const isServiceHistory =
  location.pathname === "/technician/service-history";
  const isNotifications =
  location.pathname === "/technician/notifications";
const isProfile =
  location.pathname === "/technician/profile";
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        backgroundColor: "#f8fafc",
        fontFamily: "inherit",
        zIndex: 99999,
        overflow: "hidden",
      }}
    >
      {/* =====================================================
          TECHNICIAN SIDEBAR
      ====================================================== */}

      <aside
        style={{
          width: "250px",
          height: "100vh",
          backgroundColor: "#ffffff",
          borderRight: "1px solid #e2e8f0",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}
      >
        {/* Logo */}

        <div
          style={{
            height: "72px",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderBottom: "1px solid #e2e8f0",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              backgroundColor: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              flexShrink: 0,
            }}
          >
            <FiZap size={21} />
          </div>

          <div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 800,
                color: "#0f172a",
                lineHeight: 1.2,
              }}
            >
              Molla IPS
            </div>

            <div
              style={{
                marginTop: "3px",
                fontSize: "11px",
                color: "#94a3b8",
              }}
            >
              Technician Panel
            </div>
          </div>
        </div>

        {/* Sidebar Menu */}

        <div
          style={{
            flex: 1,
            padding: "24px 14px",
            boxSizing: "border-box",
            overflowY: "auto",
          }}
        >
          <div
            style={{
              padding: "0 10px",
              marginBottom: "12px",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#94a3b8",
            }}
          >
            MENU
          </div>

          <nav
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            {technicianLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  style={({ isActive }) => ({
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "11px 12px",
                    borderRadius: "10px",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "#2563eb" : "#475569",
                    backgroundColor: isActive
                      ? "#eff6ff"
                      : "transparent",
                    transition: "all 0.2s ease",
                  })}
                >
                  <Icon size={18} />

                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Technician Account */}

        <div
          style={{
            borderTop: "1px solid #e2e8f0",
            padding: "18px 16px",
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "14px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              T
            </div>

            <div
              style={{
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#1e293b",
                }}
              >
                Technician
              </div>

              <div
                style={{
                  marginTop: "2px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                technician@molla.com
              </div>
            </div>
          </div>

          <button
            type="button"
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "transparent",
              color: "#ef4444",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <FiLogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* =====================================================
          MAIN AREA
      ====================================================== */}

      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* =====================================================
            TOPBAR
        ====================================================== */}

        <header
          style={{
            height: "64px",
            minHeight: "64px",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            boxSizing: "border-box",
            flexShrink: 0,
          }}
        >
          <div>
            <div
              style={{
                fontSize: "17px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Technician Panel
            </div>

            <div
              style={{
                marginTop: "2px",
                fontSize: "12px",
                color: "#94a3b8",
              }}
            >
              Manage your service activities
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
            }}
          >
            <button
              type="button"
              style={{
                position: "relative",
                width: "36px",
                height: "36px",
                border: "none",
                borderRadius: "10px",
                backgroundColor: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#64748b",
                cursor: "pointer",
              }}
            >
              <FiBell size={18} />

              <span
                style={{
                  position: "absolute",
                  top: "7px",
                  right: "7px",
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor: "#ef4444",
                }}
              />
            </button>

            <div
              style={{
                width: "1px",
                height: "28px",
                backgroundColor: "#e2e8f0",
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
              }}
            >
              <div
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "9px",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                  fontWeight: 800,
                }}
              >
                T
              </div>

              <div>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#1e293b",
                  }}
                >
                  Technician
                </div>

                <div
                  style={{
                    fontSize: "10px",
                    color: "#94a3b8",
                  }}
                >
                  Service Technician
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* =====================================================
            CONTENT AREA
        ====================================================== */}

        <main
          style={{
            flex: 1,
            minWidth: 0,
            padding: "32px",
            boxSizing: "border-box",
            overflowY: "auto",
            backgroundColor: "#f8fafc",
          }}
        >
          {/* MY ASSIGNMENTS */}

          {isAssignments ? (
            <MyAssignments />

          ) : isSchedule ? (
            <MySchedule />
            ) : isServiceHistory ? (
  <ServiceHistory />
) : isNotifications ? (
  <Notifications />

) : isProfile ? (
  <Profile />
          ) : (
            <>
              {/* =====================================================
                  DASHBOARD CONTENT
              ====================================================== */}

              <div
                style={{
                  marginBottom: "28px",
                }}
              >
                <h1
                  style={{
                    margin: 0,
                    fontSize: "28px",
                    fontWeight: 800,
                    color: "#0f172a",
                  }}
                >
                  Technician Dashboard
                </h1>

                <p
                  style={{
                    margin: "8px 0 0",
                    fontSize: "14px",
                    color: "#64748b",
                  }}
                >
                  Manage your assigned jobs and service activities.
                </p>
              </div>

              {/* Dashboard Cards */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "20px",
                  marginBottom: "30px",
                }}
              >
                {/* Total Assigned Jobs */}

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    padding: "22px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#64748b",
                    }}
                  >
                    Total Assigned Jobs
                  </div>

                  <div
                    style={{
                      marginTop: "10px",
                      fontSize: "30px",
                      fontWeight: 800,
                      color: "#0f172a",
                    }}
                  >
                    0
                  </div>
                </div>

                {/* Pending Jobs */}

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    padding: "22px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#64748b",
                    }}
                  >
                    Pending Jobs
                  </div>

                  <div
                    style={{
                      marginTop: "10px",
                      fontSize: "30px",
                      fontWeight: 800,
                      color: "#f59e0b",
                    }}
                  >
                    0
                  </div>
                </div>

                {/* In Progress */}

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    padding: "22px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#64748b",
                    }}
                  >
                    In Progress
                  </div>

                  <div
                    style={{
                      marginTop: "10px",
                      fontSize: "30px",
                      fontWeight: 800,
                      color: "#2563eb",
                    }}
                  >
                    0
                  </div>
                </div>

                {/* Completed Jobs */}

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "16px",
                    padding: "22px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#64748b",
                    }}
                  >
                    Completed Jobs
                  </div>

                  <div
                    style={{
                      marginTop: "10px",
                      fontSize: "30px",
                      fontWeight: 800,
                      color: "#16a34a",
                    }}
                  >
                    0
                  </div>
                </div>
              </div>

              {/* Today's Jobs */}

              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "18px",
                  padding: "24px",
                }}
              >
                <div
                  style={{
                    marginBottom: "20px",
                  }}
                >
                  <h2
                    style={{
                      margin: 0,
                      fontSize: "19px",
                      fontWeight: 800,
                      color: "#0f172a",
                    }}
                  >
                    Today's Jobs
                  </h2>

                  <p
                    style={{
                      margin: "5px 0 0",
                      fontSize: "13px",
                      color: "#64748b",
                    }}
                  >
                    Your scheduled service activities for today.
                  </p>
                </div>

                <div
                  style={{
                    minHeight: "180px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    border: "1px dashed #cbd5e1",
                    borderRadius: "14px",
                    backgroundColor: "#f8fafc",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#475569",
                      }}
                    >
                      No jobs assigned yet
                    </div>

                    <div
                      style={{
                        marginTop: "6px",
                        fontSize: "13px",
                        color: "#94a3b8",
                      }}
                    >
                      Your assigned service jobs will appear here.
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}