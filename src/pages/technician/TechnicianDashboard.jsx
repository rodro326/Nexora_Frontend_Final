import { useEffect, useMemo, useState } from "react";

import {
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FiHome,
  FiClipboard,
  FiTool,
  FiBell,
  FiUser,
  FiLogOut,
  FiZap,
} from "react-icons/fi";

import MyAssignments from "./assignments/MyAssignments";
import ServiceRequests from "./ServiceRequests";
import MySchedule from "./schedule/MySchedule";
import ServiceHistory from "./service-history/ServiceHistory";
import Notifications from "./notifications/Notifications";
import Profile from "./profile/Profile";

// =====================================================
// TECHNICIAN NAVIGATION
// =====================================================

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
    name: "Service Requests",
    path: "/technician/service-requests",
    icon: FiTool,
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

// =====================================================
// HELPERS
// =====================================================

const normalizeStatus = (status) => {
  if (status === null || status === undefined) {
    return "";
  }

  return String(status)
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
};

const getLoggedInTechnician = () => {
  try {
    const storedUser = localStorage.getItem(
      "technician_user"
    );

    if (!storedUser) {
      return null;
    }

    return JSON.parse(storedUser);
  } catch (error) {
    console.error(
      "Failed to read technician user:",
      error
    );

    return null;
  }
};

const getNestedValue = (object, paths) => {
  if (!object || typeof object !== "object") {
    return null;
  }

  for (const path of paths) {
    const keys = path.split(".");

    let value = object;

    for (const key of keys) {
      if (
        value === null ||
        value === undefined ||
        typeof value !== "object"
      ) {
        value = undefined;
        break;
      }

      value = value[key];
    }

    if (
      value !== null &&
      value !== undefined &&
      value !== ""
    ) {
      return value;
    }
  }

  return null;
};

const findValueByKeyContains = (
  object,
  words,
  maxDepth = 8
) => {
  if (
    object === null ||
    object === undefined ||
    maxDepth < 0 ||
    typeof object !== "object"
  ) {
    return null;
  }

  const normalizedWords = words.map((word) =>
    String(word).toLowerCase()
  );

  for (const key of Object.keys(object)) {
    const normalizedKey = key.toLowerCase();

    const matches = normalizedWords.some((word) =>
      normalizedKey.includes(word)
    );

    if (matches) {
      const value = object[key];

      if (
        value !== null &&
        value !== undefined &&
        value !== "" &&
        typeof value !== "object"
      ) {
        return value;
      }
    }
  }

  for (const key of Object.keys(object)) {
    const value = object[key];

    if (
      value &&
      typeof value === "object"
    ) {
      const found = findValueByKeyContains(
        value,
        words,
        maxDepth - 1
      );

      if (
        found !== null &&
        found !== undefined &&
        found !== ""
      ) {
        return found;
      }
    }
  }

  return null;
};

const getAssignmentStatus = (assignment) => {
  const status = getNestedValue(assignment, [
    "status",
    "assignment_status",
    "assignmentStatus",
    "job_status",
    "jobStatus",
    "task_status",
    "taskStatus",
    "service_status",
    "serviceStatus",
    "work_status",
    "workStatus",
    "booking_status",
    "bookingStatus",

    "assignment.status",
    "assignment.assignment_status",
    "assignment.assignmentStatus",

    "job.status",
    "job.job_status",
    "job.jobStatus",

    "task.status",
    "task.task_status",
    "task.taskStatus",

    "order.status",
    "order.job_status",
    "order.jobStatus",

    "booking.status",
    "booking.booking_status",
    "booking.job_status",
    "booking.jobStatus",
  ]);

  if (
    status !== null &&
    status !== undefined &&
    status !== ""
  ) {
    return status;
  }

  return (
    findValueByKeyContains(
      assignment,
      ["status"],
      8
    ) || ""
  );
};

const isPendingStatus = (status) => {
  const normalized = normalizeStatus(status);

  return [
    "pending",
    "assigned",
    "new",
    "accepted",
    "scheduled",
    "waiting",
    "awaiting",
    "open",
  ].includes(normalized);
};

const isInProgressStatus = (status) => {
  const normalized = normalizeStatus(status);

  return [
    "in_progress",
    "inprogress",
    "processing",
    "started",
    "ongoing",
    "working",
    "active",
    "on_the_way",
  ].includes(normalized);
};

const isCompletedStatus = (status) => {
  const normalized = normalizeStatus(status);

  return [
    "completed",
    "complete",
    "done",
    "finished",
    "resolved",
    "closed",
  ].includes(normalized);
};

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function TechnicianDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // =====================================================
  // TECHNICIAN
  // =====================================================

  const [technicianUser, setTechnicianUser] =
    useState(() => getLoggedInTechnician());

  const technicianEmail =
    technicianUser?.email ||
    technicianUser?.user?.email ||
    technicianUser?.technician?.email ||
    "";

  const technicianName =
    technicianUser?.name ||
    technicianUser?.full_name ||
    technicianUser?.fullName ||
    technicianUser?.user?.name ||
    technicianUser?.technician?.name ||
    "Technician";

  // =====================================================
  // TECHNICIAN PROFILE PICTURE
  // =====================================================

  const technicianPicture =
    technicianUser?.picture || "";

  const technicianPictureUrl =
    technicianPicture
      ? technicianPicture.startsWith("http://") ||
        technicianPicture.startsWith("https://")
        ? technicianPicture
        : `http://127.0.0.1:8003/storage/${technicianPicture}`
      : null;

  // =====================================================
  // PROFILE UPDATE SYNC
  // =====================================================

  useEffect(() => {
    const handleProfileUpdate = () => {
      const updatedTechnician =
        getLoggedInTechnician();

      setTechnicianUser(updatedTechnician);
    };

    window.addEventListener(
      "technician-profile-updated",
      handleProfileUpdate
    );

    return () => {
      window.removeEventListener(
        "technician-profile-updated",
        handleProfileUpdate
      );
    };
  }, []);

  // =====================================================
  // LOGOUT
  // =====================================================

  const [
    showLogoutConfirm,
    setShowLogoutConfirm,
  ] = useState(false);

  // =====================================================
  // ASSIGNMENTS
  // =====================================================

  const [assignments, setAssignments] =
    useState([]);

  const [
    loadingAssignments,
    setLoadingAssignments,
  ] = useState(true);

  const [
    assignmentError,
    setAssignmentError,
  ] = useState("");

  // =====================================================
  // ROUTES
  // =====================================================

  const isDashboard =
    location.pathname ===
      "/technician/dashboard" ||
    location.pathname === "/technician";

  const isAssignments =
    location.pathname ===
    "/technician/assignments";

  const isSchedule =
    location.pathname ===
    "/technician/schedule";

  const isServiceRequests =
    location.pathname ===
    "/technician/service-requests";

  const isServiceHistory =
    location.pathname ===
    "/technician/service-history";

  const isNotifications =
    location.pathname ===
    "/technician/notifications";

  const isProfile =
    location.pathname ===
    "/technician/profile";

  // =====================================================
  // FETCH TECHNICIAN ASSIGNMENTS
  // =====================================================

  useEffect(() => {
    if (!isDashboard) {
      return;
    }

    let isMounted = true;

    const fetchAssignments = async () => {
      try {
        setLoadingAssignments(true);
        setAssignmentError("");

        const token =
          localStorage.getItem(
            "technician_token"
          ) ||
          localStorage.getItem("token");

        if (!token) {
          if (!isMounted) return;

          setAssignmentError(
            "Technician authentication token not found."
          );

          setAssignments([]);

          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8000/api/technician/assignments",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error(
            "Technician Assignments API Error:",
            data
          );

          if (!isMounted) return;

          setAssignmentError(
            data?.message ||
              "Unable to load technician assignments."
          );

          setAssignments([]);

          return;
        }

        const fetchedAssignments =
          Array.isArray(data?.assignments)
            ? data.assignments
            : Array.isArray(data?.data)
            ? data.data
            : Array.isArray(data?.results)
            ? data.results
            : Array.isArray(data?.tasks)
            ? data.tasks
            : Array.isArray(data?.jobs)
            ? data.jobs
            : Array.isArray(data)
            ? data
            : [];

        if (!isMounted) return;

        setAssignments(
          fetchedAssignments
        );
      } catch (error) {
        console.error(
          "Failed to fetch technician assignments:",
          error
        );

        if (!isMounted) return;

        setAssignmentError(
          "Unable to load technician assignments."
        );

        setAssignments([]);
      } finally {
        if (isMounted) {
          setLoadingAssignments(false);
        }
      }
    };

    fetchAssignments();

    const refreshInterval =
      setInterval(
        fetchAssignments,
        30000
      );

    return () => {
      isMounted = false;
      clearInterval(refreshInterval);
    };
  }, [isDashboard]);

  // =====================================================
  // STATS
  // =====================================================

  const totalAssignments =
    assignments.length;

  const pendingAssignments =
    useMemo(() => {
      return assignments.filter(
        (item) =>
          isPendingStatus(
            getAssignmentStatus(item)
          )
      ).length;
    }, [assignments]);

  const inProgressAssignments =
    useMemo(() => {
      return assignments.filter(
        (item) =>
          isInProgressStatus(
            getAssignmentStatus(item)
          )
      ).length;
    }, [assignments]);

  const completedAssignments =
    useMemo(() => {
      return assignments.filter(
        (item) =>
          isCompletedStatus(
            getAssignmentStatus(item)
          )
      ).length;
    }, [assignments]);

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem(
      "technician_token"
    );

    localStorage.removeItem(
      "technician_user"
    );

    window.dispatchEvent(
      new Event("technician-logout")
    );

    setShowLogoutConfirm(false);

    navigate("/login", {
      replace: true,
    });
  };

  // =====================================================
  // PAGE CONTENT
  // =====================================================

  const renderPageContent = () => {
    // =================================================
    // MY ASSIGNMENTS
    // =================================================

    if (isAssignments) {
      return <MyAssignments />;
    }

    // =================================================
    // SCHEDULE
    // =================================================

    if (isSchedule) {
      return <MySchedule />;
    }

    // =================================================
    // SERVICE REQUESTS
    // =================================================

    if (isServiceRequests) {
      return <ServiceRequests />;
    }

    // =================================================
    // SERVICE HISTORY
    // =================================================

    if (isServiceHistory) {
      return <ServiceHistory />;
    }

    // =================================================
    // NOTIFICATIONS
    // =================================================

    if (isNotifications) {
      return <Notifications />;
    }

    // =================================================
    // PROFILE
    // =================================================

    if (isProfile) {
      return <Profile />;
    }

    // =================================================
    // DASHBOARD
    // =================================================

    return (
      <>
        {/* HEADER */}

        <div
          style={{
            marginBottom: "30px",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "30px",
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.25,
            }}
          >
            Technician Dashboard
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              fontSize: "15px",
              color: "#64748b",
            }}
          >
            Manage your assigned jobs and
            service activities.
          </p>
        </div>

        {/* STATS */}

        <div
          className="technician-stat-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4, minmax(0, 1fr))",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          <StatCard
            title="Total Assigned Jobs"
            value={
              loadingAssignments
                ? "..."
                : totalAssignments
            }
            color="#0f172a"
          />

          <StatCard
            title="Pending Jobs"
            value={
              loadingAssignments
                ? "..."
                : pendingAssignments
            }
            color="#f59e0b"
          />

          <StatCard
            title="In Progress"
            value={
              loadingAssignments
                ? "..."
                : inProgressAssignments
            }
            color="#2563eb"
          />

          <StatCard
            title="Completed Jobs"
            value={
              loadingAssignments
                ? "..."
                : completedAssignments
            }
            color="#16a34a"
          />
        </div>

        {/* ERROR */}

        {assignmentError && (
          <div
            style={{
              marginBottom: "24px",
              border:
                "1px solid #fecaca",
              backgroundColor:
                "#fef2f2",
              color: "#dc2626",
              borderRadius: "12px",
              padding: "14px 16px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {assignmentError}
          </div>
        )}
      </>
    );
  };

  // =====================================================
  // RENDER
  // =====================================================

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
      {/* SIDEBAR */}

      <aside
        style={{
          width: "250px",
          height: "100vh",
          backgroundColor: "#ffffff",
          borderRight:
            "1px solid #e2e8f0",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
        }}
      >
        {/* LOGO */}

        <div
          style={{
            height: "72px",
            padding: "0 20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderBottom:
              "1px solid #e2e8f0",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              backgroundColor:
                "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent:
                "center",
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
              nexora Mobile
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

        {/* MENU */}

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
              letterSpacing:
                "0.08em",
              color: "#94a3b8",
            }}
          >
            MENU
          </div>

          <nav
            style={{
              display: "flex",
              flexDirection:
                "column",
              gap: "5px",
            }}
          >
            {technicianLinks.map(
              (item) => {
                const Icon =
                  item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    style={({
                      isActive,
                    }) => ({
                      display:
                        "flex",
                      alignItems:
                        "center",
                      gap: "12px",
                      padding:
                        "11px 12px",
                      borderRadius:
                        "10px",
                      textDecoration:
                        "none",
                      fontSize:
                        "14px",
                      fontWeight:
                        isActive
                          ? 700
                          : 500,
                      color:
                        isActive
                          ? "#2563eb"
                          : "#475569",
                      backgroundColor:
                        isActive
                          ? "#eff6ff"
                          : "transparent",
                      transition:
                        "all 0.2s ease",
                    })}
                  >
                    <Icon size={18} />

                    <span>
                      {item.name}
                    </span>
                  </NavLink>
                );
              }
            )}
          </nav>
        </div>

        {/* ACCOUNT */}

        <div
          style={{
            borderTop:
              "1px solid #e2e8f0",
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
            {/* SIDEBAR PROFILE IMAGE */}

            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor:
                  "#2563eb",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                fontSize: "15px",
                fontWeight: 800,
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              {technicianPictureUrl ? (
                <img
                  src={technicianPictureUrl}
                  alt={technicianName}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display =
                      "none";
                  }}
                />
              ) : (
                technicianName
                  .charAt(0)
                  .toUpperCase()
              )}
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
                {technicianName}
              </div>

              <div
                style={{
                  marginTop: "2px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  overflow: "hidden",
                  textOverflow:
                    "ellMobileis",
                  whiteSpace:
                    "nowrap",
                }}
              >
                {technicianEmail ||
                  "Technician"}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setShowLogoutConfirm(
                true
              )
            }
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              border: "none",
              borderRadius: "10px",
              backgroundColor:
                "transparent",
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

      {/* MAIN AREA */}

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
        {/* TOPBAR */}

        <header
          style={{
            height: "64px",
            minHeight: "64px",
            backgroundColor: "#ffffff",
            borderBottom:
              "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent:
              "space-between",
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
              Manage your service
              activities
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <button
              type="button"
              onClick={() =>
                navigate(
                  "/technician/notifications"
                )
              }
              style={{
                position: "relative",
                width: "40px",
                height: "40px",
                border: "none",
                backgroundColor:
                  "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                cursor: "pointer",
                color: "#64748b",
              }}
            >
              <FiBell size={20} />

              <span
                style={{
                  position: "absolute",
                  top: "7px",
                  right: "7px",
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  backgroundColor:
                    "#ef4444",
                  border:
                    "2px solid #ffffff",
                }}
              />
            </button>

            <div
              style={{
                width: "1px",
                height: "30px",
                backgroundColor:
                  "#e2e8f0",
              }}
            />

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/technician/profile"
                )
              }
              style={{
                border: "none",
                backgroundColor:
                  "transparent",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {/* TOPBAR PROFILE IMAGE */}

              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor:
                    "#2563eb",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    "center",
                  fontSize: "14px",
                  fontWeight: 800,
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                {technicianPictureUrl ? (
                  <img
                    src={technicianPictureUrl}
                    alt={technicianName}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display =
                        "none";
                    }}
                  />
                ) : (
                  technicianName
                    .charAt(0)
                    .toUpperCase()
                )}
              </div>

              <div
                style={{
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#1e293b",
                  }}
                >
                  {technicianName}
                </div>

                <div
                  style={{
                    marginTop: "2px",
                    fontSize: "10px",
                    color: "#94a3b8",
                  }}
                >
                  Service Technician
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* PAGE */}

        <main
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "40px 32px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "1400px",
              margin: "0 auto",
            }}
          >
            {renderPageContent()}
          </div>
        </main>
      </div>

      {/* LOGOUT MODAL */}

      {showLogoutConfirm && (
        <div
          onClick={() =>
            setShowLogoutConfirm(
              false
            )
          }
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999999,
            backgroundColor:
              "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent:
              "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) =>
              e.stopPropagation()
            }
            style={{
              width: "100%",
              maxWidth: "420px",
              backgroundColor:
                "#ffffff",
              borderRadius: "20px",
              padding: "30px",
              boxShadow:
                "0 25px 60px rgba(15, 23, 42, 0.25)",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "15px",
                backgroundColor:
                  "#fef2f2",
                color: "#ef4444",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                marginBottom: "18px",
              }}
            >
              <FiLogOut size={24} />
            </div>

            <h2
              style={{
                margin: "0 0 8px",
                fontSize: "22px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Are you sure?
            </h2>

            <p
              style={{
                margin: "0 0 26px",
                fontSize: "14px",
                lineHeight: 1.6,
                color: "#64748b",
              }}
            >
              Are you sure you want to
              logout from your
              technician account?
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent:
                  "flex-end",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setShowLogoutConfirm(
                    false
                  )
                }
                style={{
                  flex: 1,
                  border:
                    "1px solid #e2e8f0",
                  borderRadius: "10px",
                  backgroundColor:
                    "#ffffff",
                  color: "#475569",
                  fontSize: "14px",
                  fontWeight: 700,
                  padding:
                    "12px 18px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                style={{
                  flex: 1,
                  border: "none",
                  borderRadius: "10px",
                  backgroundColor:
                    "#ef4444",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 700,
                  padding:
                    "12px 18px",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESPONSIVE */}

      <style>
        {`
          @media (max-width: 1100px) {
            .technician-stat-grid {
              grid-template-columns: repeat(
                2,
                minmax(0, 1fr)
              ) !important;
            }
          }

          @media (max-width: 800px) {
            aside {
              width: 220px !important;
            }

            main {
              padding: 28px 20px !important;
            }
          }

          @media (max-width: 650px) {
            aside {
              width: 72px !important;
            }

            aside > div:first-child {
              justify-content: center !important;
              padding: 0 !important;
            }

            aside > div:first-child > div:last-child {
              display: none !important;
            }

            aside nav span {
              display: none !important;
            }

            aside nav a {
              justify-content: center !important;
            }

            aside > div:nth-child(2) > div:first-child {
              display: none !important;
            }

            aside > div:last-child {
              padding: 14px 8px !important;
            }

            aside > div:last-child > div:last-child {
              display: none !important;
            }

            aside > div:last-child > div:first-child {
              justify-content: center !important;
            }

            aside button {
              justify-content: center !important;
            }

            aside button {
              font-size: 0 !important;
            }

            aside button svg {
              font-size: initial !important;
            }

            header {
              padding: 0 16px !important;
            }

            header > div:first-child {
              display: none;
            }

            main {
              padding: 24px 16px !important;
            }

            .technician-stat-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 600px) {
            .technician-stat-grid {
              gap: 12px !important;
            }
          }
        `}
      </style>
    </div>
  );
}

// =====================================================
// STAT CARD
// =====================================================

function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border:
          "1px solid #e2e8f0",
        borderRadius: "16px",
        padding: "24px",
        minHeight: "124px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontSize: "14px",
          fontWeight: 700,
          color: "#64748b",
          marginBottom: "18px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "32px",
          lineHeight: 1,
          fontWeight: 800,
          color,
        }}
      >
        {value}
      </div>
    </div>
  );
}