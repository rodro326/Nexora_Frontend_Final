import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  LogOut,
  Eye,
  CheckCheck,
  RefreshCw,
} from "lucide-react";
import api from "../../services/api";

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
    const adminUser = localStorage.getItem("admin_user");

    if (adminUser) {
      return JSON.parse(adminUser);
    }
  } catch (error) {
    console.error("Failed to read admin user:", error);
  }

  return null;
}

function getNotificationList(response) {
  const data = response?.data;

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.notifications)) {
    return data.notifications;
  }

  if (Array.isArray(data?.data)) {
    return data.data;
  }

  return [];
}

function formatNotificationTime(date) {
  if (!date) {
    return "";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  const now = new Date();
  const diff = now.getTime() - parsedDate.getTime();

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes} min ago`;
  }

  if (hours < 24) {
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  }

  if (days < 7) {
    return `${days} day${days > 1 ? "s" : ""} ago`;
  }

  return parsedDate.toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getNotificationTitle(notification) {
  return (
    notification?.title ||
    notification?.subject ||
    notification?.type_label ||
    "Notification"
  );
}

function getNotificationMessage(notification) {
  return (
    notification?.message ||
    notification?.description ||
    notification?.body ||
    "You have a new notification."
  );
}

function isNotificationUnread(notification) {
  if (notification?.read_at) {
    return false;
  }

  if (
    notification?.is_read === true ||
    notification?.read === true ||
    notification?.status === "read"
  ) {
    return false;
  }

  return true;
}

export default function AdminTopbar({
  pageTitle = "Dashboard Overview",
  pageSubtitle,
}) {
  const navigate = useNavigate();

  const notificationRef = useRef(null);

  const [notificationOpen, setNotificationOpen] =
    useState(false);

  const [notifications, setNotifications] = useState([]);

  const [notificationLoading, setNotificationLoading] =
    useState(false);

  const [notificationActionLoading, setNotificationActionLoading] =
    useState(false);

  const [notificationError, setNotificationError] =
    useState("");

  const adminUser = getAdminUser();

  // Admin information
  const adminName =
    adminUser?.name ||
    adminUser?.username ||
    adminUser?.full_name ||
    adminUser?.fullName ||
    "Admin User";

  const adminEmail =
    adminUser?.email ||
    adminUser?.mail ||
    "";

  const avatarLetter = (
    adminName !== "Admin User"
      ? adminName
      : adminEmail || "A"
  )
    .charAt(0)
    .toUpperCase();

  const subtitle =
    pageSubtitle || getFormattedToday();

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      setNotificationLoading(true);
      setNotificationError("");

      const response = await api.get(
        "/admin/notifications"
      );

      const list = getNotificationList(response);

      setNotifications(list);
    } catch (error) {
      console.error(
        "Failed to fetch admin notifications:",
        error
      );

      setNotificationError(
        error?.response?.data?.message ||
          "Failed to load notifications."
      );
    } finally {
      setNotificationLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchNotifications();
  }, []);

  // Auto refresh
  useEffect(() => {
    const interval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Close dropdown
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(
          event.target
        )
      ) {
        setNotificationOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // Unread count
  const unreadNotifications =
    notifications.filter(
      isNotificationUnread
    );

  const unreadCount =
    unreadNotifications.length;

  // Open notification page
  const handleNotificationToggle = () => {
    setNotificationOpen(false);
    navigate("/admin/notifications");
  };

  // Open notification page
  const handleOpenNotificationPage = () => {
    setNotificationOpen(false);
    navigate("/admin/notifications");
  };

  // Mark single notification as read
  const handleMarkAsRead = async (notification) => {
    const notificationId =
      notification?.id ||
      notification?.notification_id;

    if (!notificationId) {
      return;
    }

    if (!isNotificationUnread(notification)) {
      return;
    }

    try {
      await api.patch(
        `/admin/notifications/${notificationId}/read`
      );

      setNotifications((prev) =>
        prev.map((item) => {
          const itemId =
            item?.id ||
            item?.notification_id;

          if (
            String(itemId) !==
            String(notificationId)
          ) {
            return item;
          }

          return {
            ...item,
            is_read: true,
            read: true,
            read_at:
              item.read_at ||
              new Date().toISOString(),
          };
        })
      );
    } catch (error) {
      console.error(
        "Failed to mark notification as read:",
        error
      );
    }
  };

  // Mark all notifications as read
  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) {
      return;
    }

    try {
      setNotificationActionLoading(true);

      await api.patch(
        "/admin/notifications/read-all"
      );

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          is_read: true,
          read: true,
          read_at:
            notification.read_at ||
            new Date().toISOString(),
        }))
      );
    } catch (error) {
      console.error(
        "Failed to mark all notifications as read:",
        error
      );
    } finally {
      setNotificationActionLoading(false);
    }
  };

  // Click notification
  const handleNotificationClick = async (
    notification
  ) => {
    await handleMarkAsRead(notification);

    const targetUrl =
      notification?.url ||
      notification?.link ||
      notification?.redirect_url;

    setNotificationOpen(false);

    if (targetUrl) {
      navigate(targetUrl);
      return;
    }

    navigate("/admin/notifications");
  };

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

  const styles = {
    wrapper: {
      width: "100%",
      fontFamily: "inherit",
      backgroundColor: "#ffffff",
    },

    topRow: {
      minHeight: "64px",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e2e8f0",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      padding: "0 22px",
      boxSizing: "border-box",
      flexShrink: 0,
    },

    rightSide: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },

    notificationWrapper: {
      position: "relative",
    },

    notificationButton: {
      position: "relative",
      width: "38px",
      height: "38px",
      borderRadius: "9px",
      border: "1px solid transparent",
      backgroundColor: "transparent",
      color: "#64748b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition:
        "background-color 150ms ease, color 150ms ease",
    },

    notificationBadge: {
      position: "absolute",
      top: "3px",
      right: "3px",
      minWidth: "16px",
      height: "16px",
      padding: "0 4px",
      borderRadius: "999px",
      backgroundColor: "#ef4444",
      color: "#ffffff",
      border: "2px solid #ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "8px",
      lineHeight: 1,
      fontWeight: 800,
      boxSizing: "border-box",
    },

    dropdown: {
      position: "absolute",
      top: "48px",
      right: 0,
      width: "390px",
      maxWidth: "calc(100vw - 30px)",
      backgroundColor: "#ffffff",
      border: "1px solid #e2e8f0",
      borderRadius: "14px",
      boxShadow:
        "0 18px 45px rgba(15, 23, 42, 0.14)",
      overflow: "hidden",
      zIndex: 9999,
    },

    dropdownHeader: {
      padding: "15px 16px",
      borderBottom: "1px solid #e2e8f0",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px",
    },

    dropdownTitle: {
      margin: 0,
      fontSize: "14px",
      fontWeight: 800,
      color: "#0f172a",
    },

    unreadText: {
      margin: "3px 0 0",
      fontSize: "11px",
      color: "#64748b",
    },

    markAllButton: {
      border: "none",
      backgroundColor: "transparent",
      color: "#2563eb",
      fontSize: "11px",
      fontWeight: 700,
      cursor: "pointer",
      padding: "5px",
      whiteSpace: "nowrap",
    },

    notificationList: {
      maxHeight: "390px",
      overflowY: "auto",
    },

    notificationItem: {
      width: "100%",
      padding: "13px 15px",
      border: "none",
      borderBottom: "1px solid #f1f5f9",
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "flex-start",
      gap: "11px",
      textAlign: "left",
      cursor: "pointer",
      boxSizing: "border-box",
      transition: "background-color 150ms ease",
    },

    notificationUnread: {
      backgroundColor: "#f8fbff",
    },

    notificationIcon: {
      width: "34px",
      height: "34px",
      borderRadius: "9px",
      backgroundColor: "#eff6ff",
      color: "#2563eb",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },

    notificationContent: {
      flex: 1,
      minWidth: 0,
    },

    notificationTitle: {
      margin: 0,
      fontSize: "12px",
      fontWeight: 700,
      color: "#1e293b",
      lineHeight: 1.4,
    },

    notificationMessage: {
      margin: "3px 0 0",
      fontSize: "11px",
      color: "#64748b",
      lineHeight: 1.5,
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },

    notificationTime: {
      margin: "5px 0 0",
      fontSize: "10px",
      color: "#94a3b8",
    },

    unreadDot: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      backgroundColor: "#2563eb",
      flexShrink: 0,
      marginTop: "6px",
    },

    emptyNotification: {
      padding: "38px 20px",
      textAlign: "center",
    },

    emptyIcon: {
      width: "42px",
      height: "42px",
      borderRadius: "12px",
      backgroundColor: "#f8fafc",
      color: "#94a3b8",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 10px",
    },

    emptyTitle: {
      margin: 0,
      fontSize: "13px",
      fontWeight: 700,
      color: "#334155",
    },

    emptyText: {
      margin: "4px 0 0",
      fontSize: "11px",
      color: "#94a3b8",
    },

    errorBox: {
      padding: "12px 15px",
      backgroundColor: "#fef2f2",
      color: "#dc2626",
      fontSize: "11px",
      borderBottom: "1px solid #fecaca",
    },

    dropdownFooter: {
      padding: "11px 15px",
      borderTop: "1px solid #e2e8f0",
      backgroundColor: "#ffffff",
    },

    viewAllButton: {
      width: "100%",
      border: "1px solid #dbeafe",
      backgroundColor: "#eff6ff",
      color: "#2563eb",
      borderRadius: "8px",
      padding: "9px 12px",
      fontSize: "11px",
      fontWeight: 700,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "6px",
    },

    divider: {
      width: "1px",
      height: "28px",
      backgroundColor: "#e2e8f0",
      margin: "0 5px",
    },

    websiteButton: {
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
    },

    profile: {
      display: "flex",
      alignItems: "center",
      gap: "9px",
      paddingLeft: "8px",
      marginLeft: "2px",
    },

    avatar: {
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
    },

    profileInfo: {
      whiteSpace: "nowrap",
      maxWidth: "180px",
      overflow: "hidden",
    },

    profileName: {
      fontSize: "12px",
      fontWeight: 700,
      color: "#1e293b",
      overflow: "hidden",
      textOverflow: "ellMobileis",
    },

    profileEmail: {
      fontSize: "10px",
      color: "#94a3b8",
      marginTop: "1px",
      overflow: "hidden",
      textOverflow: "ellMobileis",
    },

    logoutButton: {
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
    },

    pageHeader: {
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e2e8f0",
      padding: "14px 24px",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      minHeight: "72px",
    },

    pageTitle: {
      fontSize: "17px",
      fontWeight: 700,
      color: "#0f172a",
      letterSpacing: "-0.01em",
    },

    pageSubtitle: {
      fontSize: "12px",
      color: "#64748b",
      marginTop: "3px",
    },
  };

  return (
    <div style={styles.wrapper}>
      <style>
        {`
          .admin-topbar-notification:hover {
            background-color: #f8fafc !important;
            color: #334155 !important;
          }

          .admin-topbar-notification:active {
            background-color: #f1f5f9 !important;
          }

          .admin-notification-item:hover {
            background-color: #f8fafc !important;
          }

          .admin-notification-unread:hover {
            background-color: #f1f7ff !important;
          }

          .admin-mark-all:hover {
            background-color: #eff6ff !important;
          }

          .admin-view-all:hover {
            background-color: #dbeafe !important;
          }

          .admin-website-btn:hover {
            background-color: #1d4ed8 !important;
            transform: translateY(-1px);
          }

          .admin-logout-btn:hover {
            background-color: #fef2f2 !important;
            border-color: #fecaca !important;
            color: #dc2626 !important;
          }

          @media (max-width: 900px) {
            .admin-profile-info {
              display: none !important;
            }

            .admin-website-button {
              display: none !important;
            }

            .admin-topbar-row {
              padding: 0 14px !important;
            }

            .admin-page-header {
              padding: 12px 16px !important;
            }
          }

          @media (max-width: 600px) {
            .admin-topbar-row {
              min-height: 58px !important;
            }

            .admin-profile {
              padding-left: 2px !important;
            }

            .admin-logout {
              padding: 7px !important;
              width: 34px !important;
              height: 34px !important;
            }

            .admin-logout-text {
              display: none !important;
            }

            .admin-notification-dropdown {
              position: fixed !important;
              top: 62px !important;
              right: 10px !important;
              left: 10px !important;
              width: auto !important;
              max-width: none !important;
            }

            .admin-page-title {
              font-size: 16px !important;
            }
          }
        `}
      </style>

      {/* Top row */}
      <div
        className="admin-topbar-row"
        style={styles.topRow}
      >
        <div style={styles.rightSide}>

          {/* Notification */}
          <div
            ref={notificationRef}
            style={styles.notificationWrapper}
          >
            <button
              type="button"
              className="admin-topbar-notification"
              title="Notifications"
              onClick={handleNotificationToggle}
              style={styles.notificationButton}
            >
              <Bell
                size={18}
                strokeWidth={2}
              />

              {unreadCount > 0 && (
                <span
                  style={styles.notificationBadge}
                >
                  {unreadCount > 99
                    ? "99+"
                    : unreadCount}
                </span>
              )}
            </button>

            {notificationOpen && (
              <div
                className="admin-notification-dropdown"
                style={styles.dropdown}
              >
                <div style={styles.dropdownHeader}>
                  <div>
                    <p style={styles.dropdownTitle}>
                      Notifications
                    </p>

                    <p style={styles.unreadText}>
                      {unreadCount > 0
                        ? `${unreadCount} unread notification${
                            unreadCount > 1
                              ? "s"
                              : ""
                          }`
                        : "You're all caught up"}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="admin-mark-all"
                    onClick={handleMarkAllAsRead}
                    disabled={
                      unreadCount === 0 ||
                      notificationActionLoading
                    }
                    style={{
                      ...styles.markAllButton,
                      opacity:
                        unreadCount === 0 ||
                        notificationActionLoading
                          ? 0.45
                          : 1,
                      cursor:
                        unreadCount === 0 ||
                        notificationActionLoading
                          ? "not-allowed"
                          : "pointer",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <CheckCheck size={13} />

                      {notificationActionLoading
                        ? "Marking..."
                        : "Mark all as read"}
                    </span>
                  </button>
                </div>

                {notificationError && (
                  <div style={styles.errorBox}>
                    {notificationError}
                  </div>
                )}

                <div style={styles.notificationList}>
                  {notificationLoading ? (
                    <div
                      style={{
                        padding: "35px 20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        color: "#64748b",
                        fontSize: "12px",
                      }}
                    >
                      <RefreshCw
                        size={15}
                        style={{
                          animation:
                            "adminNotificationSpin 0.8s linear infinite",
                        }}
                      />

                      Loading notifications...
                    </div>
                  ) : notifications.length === 0 ? (
                    <div
                      style={
                        styles.emptyNotification
                      }
                    >
                      <div style={styles.emptyIcon}>
                        <Bell size={19} />
                      </div>

                      <p style={styles.emptyTitle}>
                        No notifications
                      </p>

                      <p style={styles.emptyText}>
                        New updates will appear here.
                      </p>
                    </div>
                  ) : (
                    notifications
                      .slice(0, 10)
                      .map((notification, index) => {
                        const unread =
                          isNotificationUnread(
                            notification
                          );

                        const notificationId =
                          notification?.id ||
                          notification?.notification_id ||
                          index;

                        return (
                          <button
                            key={notificationId}
                            type="button"
                            className={`admin-notification-item ${
                              unread
                                ? "admin-notification-unread"
                                : ""
                            }`}
                            onClick={() =>
                              handleNotificationClick(
                                notification
                              )
                            }
                            style={{
                              ...styles.notificationItem,
                              ...(unread
                                ? styles.notificationUnread
                                : {}),
                            }}
                          >
                            <div
                              style={
                                styles.notificationIcon
                              }
                            >
                              <Bell size={15} />
                            </div>

                            <div
                              style={
                                styles.notificationContent
                              }
                            >
                              <p
                                style={
                                  styles.notificationTitle
                                }
                              >
                                {getNotificationTitle(
                                  notification
                                )}
                              </p>

                              <p
                                style={
                                  styles.notificationMessage
                                }
                              >
                                {getNotificationMessage(
                                  notification
                                )}
                              </p>

                              <p
                                style={
                                  styles.notificationTime
                                }
                              >
                                {formatNotificationTime(
                                  notification?.created_at ||
                                    notification?.createdAt ||
                                    notification?.date
                                )}
                              </p>
                            </div>

                            {unread && (
                              <span
                                style={
                                  styles.unreadDot
                                }
                              />
                            )}
                          </button>
                        );
                      })
                  )}
                </div>

                <div
                  style={styles.dropdownFooter}
                >
                  <button
                    type="button"
                    className="admin-view-all"
                    onClick={
                      handleOpenNotificationPage
                    }
                    style={styles.viewAllButton}
                  >
                    <Eye size={14} />
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={styles.divider} />

          {/* Website */}
          <button
            type="button"
            onClick={handleViewWebsite}
            className="admin-website-btn admin-website-button"
            style={styles.websiteButton}
          >
            View Website
          </button>

          {/* Profile */}
          <div
            className="admin-profile"
            style={styles.profile}
          >
            <div style={styles.avatar}>
              {avatarLetter}
            </div>

            <div
              className="admin-profile-info"
              style={styles.profileInfo}
            >
              <div style={styles.profileName}>
                {adminName}
              </div>

              <div style={styles.profileEmail}>
                {adminEmail || "Super Admin"}
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="admin-logout-btn admin-logout"
            title="Logout"
            style={styles.logoutButton}
          >
            <LogOut
              size={14}
              strokeWidth={2}
            />

            <span className="admin-logout-text">
              Logout
            </span>
          </button>
        </div>
      </div>

      {/* Page header */}
      <div
        className="admin-page-header"
        style={styles.pageHeader}
      >
        <div>
          <div
            className="admin-page-title"
            style={styles.pageTitle}
          >
            {pageTitle}
          </div>

          <div style={styles.pageSubtitle}>
            {subtitle}
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes adminNotificationSpin {
            from {
              transform: rotate(0deg);
            }

            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}