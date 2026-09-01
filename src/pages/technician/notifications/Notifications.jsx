import { useCallback, useEffect, useMemo, useState } from "react";

import {
  FiBell,
  FiClipboard,
  FiCheckCircle,
  FiInfo,
  FiRefreshCw,
  FiClock,
  FiEye,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

export default function Notifications() {
  const navigate = useNavigate();

  // =========================================================
  // STATE
  // =========================================================

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [readNotifications, setReadNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "technician_read_notifications"
      );

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error(
        "Unable to load read notifications:",
        error
      );

      return [];
    }
  });

  // =========================================================
  // FETCH ASSIGNMENTS
  //
  // IMPORTANT:
  // We DO NOT call:
  // /api/technician/notifications
  //
  // Notifications are generated from assignments API.
  // =========================================================

  const fetchAssignments = useCallback(
    async (showRefreshLoader = false) => {
      try {
        if (showRefreshLoader) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const token = localStorage.getItem(
          "technician_token"
        );

        if (!token) {
          setError(
            "Technician authentication token not found."
          );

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
          throw new Error(
            data.message ||
              "Unable to load technician assignments."
          );
        }

        const assignmentData = Array.isArray(
          data.assignments
        )
          ? data.assignments
          : [];

        setAssignments(assignmentData);
      } catch (err) {
        console.error(
          "Unable to fetch assignments for notifications:",
          err
        );

        setError(
          err.message ||
            "Unable to load notifications."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    fetchAssignments(false);
  }, [fetchAssignments]);

  // =========================================================
  // HELPERS
  // =========================================================

  const getOrderNumber = (assignment) => {
    return (
      assignment?.order_number ||
      assignment?.order_no ||
      assignment?.orderNumber ||
      assignment?.number ||
      `Order #${assignment?.id || ""}`
    );
  };

  const getCustomerName = (assignment) => {
    return (
      assignment?.customer?.name ||
      assignment?.customer?.full_name ||
      assignment?.customer?.fullName ||
      assignment?.customer_name ||
      assignment?.name ||
      "Customer"
    );
  };

  const getStatus = (assignment) => {
    return (
      assignment?.order_status ||
      assignment?.status ||
      ""
    )
      .toString()
      .toLowerCase();
  };

  const getActivityDate = (assignment) => {
    return (
      assignment?.updated_at ||
      assignment?.assigned_at ||
      assignment?.created_at ||
      assignment?.createdAt ||
      assignment?.date ||
      null
    );
  };

  const getDateObject = (date) => {
    if (!date) {
      return null;
    }

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return null;
    }

    return parsed;
  };

  // =========================================================
  // DATE FORMAT
  // =========================================================

  const formatDate = (date) => {
    const parsedDate = getDateObject(date);

    if (!parsedDate) {
      return "Date not available";
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // =========================================================
  // TIME AGO
  // =========================================================

  const getTimeAgo = (date) => {
    const parsedDate = getDateObject(date);

    if (!parsedDate) {
      return "Recently";
    }

    const now = new Date();

    const difference =
      now.getTime() - parsedDate.getTime();

    const seconds = Math.floor(
      difference / 1000
    );

    if (seconds < 0) {
      return "Just now";
    }

    if (seconds < 60) {
      return `${Math.max(seconds, 1)} seconds ago`;
    }

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60) {
      return `${minutes} ${
        minutes === 1 ? "minute" : "minutes"
      } ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return `${hours} ${
        hours === 1 ? "hour" : "hours"
      } ago`;
    }

    const days = Math.floor(hours / 24);

    if (days < 7) {
      return `${days} ${
        days === 1 ? "day" : "days"
      } ago`;
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // =========================================================
  // NOTIFICATION TYPE
  // =========================================================

  const getNotificationType = (assignment) => {
    const status = getStatus(assignment);

    if (status === "completed") {
      return "completed";
    }

    if (
      status === "assigned" ||
      status === "pending"
    ) {
      return "assignment";
    }

    if (
      status === "confirmed" ||
      status === "processing"
    ) {
      return "info";
    }

    return "assignment";
  };

  // =========================================================
  // NOTIFICATION TITLE
  // =========================================================

  const getNotificationTitle = (assignment) => {
    const type = getNotificationType(assignment);

    if (type === "completed") {
      return "Service Completed";
    }

    if (type === "assignment") {
      return "New Service Assignment";
    }

    return "Service Update";
  };

  // =========================================================
  // NOTIFICATION MESSAGE
  // =========================================================

  const getNotificationMessage = (assignment) => {
    const type = getNotificationType(assignment);

    const orderNumber =
      getOrderNumber(assignment);

    const customerName =
      getCustomerName(assignment);

    if (type === "completed") {
      return `Your service job ${orderNumber} for ${customerName} has been marked as completed.`;
    }

    if (type === "assignment") {
      return `You have been assigned ${orderNumber} for ${customerName}. Please check the assignment details.`;
    }

    return `There is an update for service job ${orderNumber} for ${customerName}.`;
  };

  // =========================================================
  // UNIQUE NOTIFICATION ID
  // =========================================================

  const getNotificationId = (assignment) => {
    const type = getNotificationType(assignment);

    return `assignment-${assignment?.id}-${type}`;
  };

  // =========================================================
  // BUILD NOTIFICATIONS FROM ASSIGNMENTS
  // =========================================================

  const notifications = useMemo(() => {
    if (!Array.isArray(assignments)) {
      return [];
    }

    const generatedNotifications = assignments.map(
      (assignment) => {
        const id = getNotificationId(assignment);

        const createdDate =
          getActivityDate(assignment);

        return {
          id,

          assignmentId: assignment.id,

          type: getNotificationType(
            assignment
          ),

          title:
            getNotificationTitle(
              assignment
            ),

          message:
            getNotificationMessage(
              assignment
            ),

          date: createdDate,

          time: getTimeAgo(createdDate),

          formattedDate:
            formatDate(createdDate),

          unread:
            !readNotifications.includes(id),

          assignment,
        };
      }
    );

    // =======================================================
    // NEWEST / LATEST ACTIVITY FIRST
    // =======================================================

    generatedNotifications.sort((a, b) => {
      const dateA = getDateObject(a.date);
      const dateB = getDateObject(b.date);

      const timeA = dateA
        ? dateA.getTime()
        : 0;

      const timeB = dateB
        ? dateB.getTime()
        : 0;

      return timeB - timeA;
    });

    return generatedNotifications;
  }, [assignments, readNotifications]);

  // =========================================================
  // COUNTS
  // =========================================================

  const totalNotifications =
    notifications.length;

  const unreadNotifications =
    notifications.filter(
      (notification) =>
        notification.unread
    ).length;

  // =========================================================
  // SAVE READ NOTIFICATIONS
  // =========================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        "technician_read_notifications",
        JSON.stringify(readNotifications)
      );
    } catch (error) {
      console.error(
        "Unable to save notification read state:",
        error
      );
    }
  }, [readNotifications]);

  // =========================================================
  // ICON
  // =========================================================

  const getIcon = (type) => {
    if (type === "assignment") {
      return <FiClipboard size={19} />;
    }

    if (type === "completed") {
      return <FiCheckCircle size={19} />;
    }

    return <FiInfo size={19} />;
  };

  // =========================================================
  // ICON STYLE
  // =========================================================

  const getIconStyle = (notification) => {
    if (notification.unread) {
      return {
        backgroundColor: "#eff6ff",
        color: "#2563eb",
      };
    }

    return {
      backgroundColor: "#f1f5f9",
      color: "#64748b",
    };
  };

  // =========================================================
  // CLICK NOTIFICATION
  //
  // First mark as read.
  // Then open assignment details page.
  // =========================================================

  const handleNotificationClick = (
    notification
  ) => {
    const notificationId =
      notification.id;

    setReadNotifications((previous) => {
      if (
        previous.includes(
          notificationId
        )
      ) {
        return previous;
      }

      return [
        ...previous,
        notificationId,
      ];
    });

    if (notification.assignmentId) {
      navigate(
        `/technician/assignments/view/${notification.assignmentId}`
      );
    }
  };

  // =========================================================
  // MARK ALL AS READ
  // =========================================================

  const handleMarkAllAsRead = () => {
    const allIds = notifications.map(
      (notification) =>
        notification.id
    );

    setReadNotifications((previous) => {
      return Array.from(
        new Set([
          ...previous,
          ...allIds,
        ])
      );
    });
  };

  // =========================================================
  // REFRESH
  // =========================================================

  const handleRefresh = () => {
    fetchAssignments(true);
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <>
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div
        style={{
          marginBottom: "28px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent:
            "space-between",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Notifications
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              fontSize: "14px",
              color: "#64748b",
            }}
          >
            Stay updated with your
            assignments and service
            activities.
          </p>
        </div>

        {/* ACTION BUTTONS */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {/* Refresh */}

          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              border:
                "1px solid #bfdbfe",
              backgroundColor: "#ffffff",
              color: "#2563eb",
              padding: "10px 14px",
              borderRadius: "9px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: refreshing
                ? "not-allowed"
                : "pointer",
              opacity: refreshing
                ? 0.65
                : 1,
            }}
          >
            <FiRefreshCw
              size={15}
              style={{
                animation: refreshing
                  ? "spin 1s linear infinite"
                  : "none",
              }}
            />

            {refreshing
              ? "Refreshing..."
              : "Refresh"}
          </button>

          {/* Mark All */}

          <button
            type="button"
            onClick={
              handleMarkAllAsRead
            }
            disabled={
              unreadNotifications === 0
            }
            style={{
              border: "none",
              backgroundColor:
                unreadNotifications > 0
                  ? "#eff6ff"
                  : "#f1f5f9",
              color:
                unreadNotifications > 0
                  ? "#2563eb"
                  : "#94a3b8",
              padding: "10px 14px",
              borderRadius: "9px",
              fontSize: "12px",
              fontWeight: 700,
              cursor:
                unreadNotifications > 0
                  ? "pointer"
                  : "not-allowed",
            }}
          >
            Mark All as Read
          </button>
        </div>
      </div>

      {/* =====================================================
          ERROR
      ===================================================== */}

      {error && (
        <div
          style={{
            padding: "14px 16px",
            marginBottom: "20px",
            borderRadius: "10px",
            backgroundColor: "#fef2f2",
            border:
              "1px solid #fecaca",
            color: "#b91c1c",
            fontSize: "13px",
            fontWeight: 600,
          }}
        >
          {error}
        </div>
      )}

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* TOTAL */}

        <div
          style={{
            backgroundColor:
              "#ffffff",
            border:
              "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems:
                "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor:
                  "#eff6ff",
                color: "#2563eb",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
              }}
            >
              <FiBell size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Total Notifications
            </span>
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            {loading
              ? "..."
              : totalNotifications}
          </div>
        </div>

        {/* UNREAD */}

        <div
          style={{
            backgroundColor:
              "#ffffff",
            border:
              "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems:
                "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor:
                  "#fef2f2",
                color: "#ef4444",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
              }}
            >
              <FiBell size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Unread Notifications
            </span>
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#ef4444",
            }}
          >
            {loading
              ? "..."
              : unreadNotifications}
          </div>
        </div>
      </div>

      {/* =====================================================
          NOTIFICATION LIST
      ===================================================== */}

      <div
        style={{
          backgroundColor:
            "#ffffff",
          border:
            "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            marginBottom: "22px",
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
            Recent Notifications
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            Your latest service and
            assignment updates.
          </p>
        </div>

        {/* =================================================
            LOADING
        ================================================= */}

        {loading && (
          <div
            style={{
              minHeight: "220px",
              display: "flex",
              alignItems:
                "center",
              justifyContent:
                "center",
              flexDirection:
                "column",
              gap: "12px",
              color: "#64748b",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            <FiBell
              size={28}
              color="#2563eb"
            />

            Loading notifications...
          </div>
        )}

        {/* =================================================
            EMPTY
        ================================================= */}

        {!loading &&
          !error &&
          notifications.length ===
            0 && (
            <div
              style={{
                minHeight:
                  "220px",
                border:
                  "1px dashed #cbd5e1",
                borderRadius: "14px",
                backgroundColor:
                  "#f8fafc",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                textAlign: "center",
                padding: "30px",
              }}
            >
              <div>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius:
                      "12px",
                    backgroundColor:
                      "#eff6ff",
                    color:
                      "#2563eb",
                    display:
                      "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "center",
                    margin:
                      "0 auto 12px",
                  }}
                >
                  <FiBell
                    size={22}
                  />
                </div>

                <div
                  style={{
                    fontSize:
                      "16px",
                    fontWeight:
                      700,
                    color:
                      "#475569",
                    marginBottom:
                      "7px",
                  }}
                >
                  No notifications yet
                </div>

                <div
                  style={{
                    fontSize:
                      "13px",
                    color:
                      "#94a3b8",
                  }}
                >
                  New assignments
                  and service
                  updates will
                  appear here.
                </div>
              </div>
            </div>
          )}

        {/* =================================================
            NOTIFICATIONS
        ================================================= */}

        {!loading &&
          !error &&
          notifications.length >
            0 && (
            <div
              style={{
                display: "flex",
                flexDirection:
                  "column",
                gap: "12px",
              }}
            >
              {notifications.map(
                (
                  notification
                ) => {
                  const iconStyle =
                    getIconStyle(
                      notification
                    );

                  return (
                    <button
                      type="button"
                      key={
                        notification.id
                      }
                      onClick={() =>
                        handleNotificationClick(
                          notification
                        )
                      }
                      style={{
                        width: "100%",
                        display:
                          "flex",
                        alignItems:
                          "flex-start",
                        gap: "14px",
                        padding:
                          "18px",
                        border:
                          "1px solid #e2e8f0",
                        borderRadius:
                          "14px",
                        backgroundColor:
                          notification.unread
                            ? "#f8fbff"
                            : "#ffffff",
                        textAlign:
                          "left",
                        cursor:
                          "pointer",
                        transition:
                          "all 0.2s ease",
                        boxSizing:
                          "border-box",
                      }}
                      onMouseEnter={(
                        event
                      ) => {
                        event.currentTarget.style.borderColor =
                          "#93c5fd";

                        event.currentTarget.style.backgroundColor =
                          "#f8fbff";
                      }}
                      onMouseLeave={(
                        event
                      ) => {
                        event.currentTarget.style.borderColor =
                          "#e2e8f0";

                        event.currentTarget.style.backgroundColor =
                          notification.unread
                            ? "#f8fbff"
                            : "#ffffff";
                      }}
                    >
                      {/* ICON */}

                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius:
                            "10px",
                          backgroundColor:
                            iconStyle.backgroundColor,
                          color:
                            iconStyle.color,
                          display:
                            "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",
                          flexShrink: 0,
                        }}
                      >
                        {getIcon(
                          notification.type
                        )}
                      </div>

                      {/* CONTENT */}

                      <div
                        style={{
                          flex: 1,
                          minWidth: 0,
                        }}
                      >
                        {/* TITLE */}

                        <div
                          style={{
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "space-between",
                            gap: "10px",
                          }}
                        >
                          <h3
                            style={{
                              margin: 0,
                              fontSize:
                                "14px",
                              fontWeight:
                                800,
                              color:
                                "#1e293b",
                            }}
                          >
                            {
                              notification.title
                            }
                          </h3>

                          {notification.unread && (
                            <span
                              style={{
                                width:
                                  "8px",
                                height:
                                  "8px",
                                borderRadius:
                                  "50%",
                                backgroundColor:
                                  "#2563eb",
                                flexShrink:
                                  0,
                              }}
                            />
                          )}
                        </div>

                        {/* MESSAGE */}

                        <p
                          style={{
                            margin:
                              "6px 0 0",
                            fontSize:
                              "13px",
                            lineHeight:
                              1.5,
                            color:
                              "#64748b",
                          }}
                        >
                          {
                            notification.message
                          }
                        </p>

                        {/* TIME */}

                        <div
                          style={{
                            marginTop:
                              "9px",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            gap:
                              "7px",
                            flexWrap:
                              "wrap",
                            fontSize:
                              "11px",
                            color:
                              "#94a3b8",
                          }}
                        >
                          <span
                            style={{
                              display:
                                "inline-flex",
                              alignItems:
                                "center",
                              gap:
                                "4px",
                            }}
                          >
                            <FiClock
                              size={
                                12
                              }
                            />

                            {
                              notification.time
                            }
                          </span>

                          <span>
                            •
                          </span>

                          <span>
                            {
                              notification.formattedDate
                            }
                          </span>
                        </div>
                      </div>

                      {/* VIEW ICON */}

                      <div
                        style={{
                          display:
                            "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",
                          width: "34px",
                          height:
                            "34px",
                          borderRadius:
                            "8px",
                          backgroundColor:
                            "#eff6ff",
                          color:
                            "#2563eb",
                          flexShrink: 0,
                          marginTop:
                            "3px",
                        }}
                        title="View Details"
                      >
                        <FiEye
                          size={16}
                        />
                      </div>
                    </button>
                  );
                }
              )}
            </div>
          )}
      </div>

      {/* =====================================================
          SPIN ANIMATION
      ===================================================== */}

      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }

            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </>
  );
}