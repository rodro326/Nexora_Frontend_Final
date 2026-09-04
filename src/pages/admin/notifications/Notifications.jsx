import React, { useEffect, useState } from "react";
import {
  Bell,
  RefreshCw,
  CheckCheck,
  Eye,
  Clock3,
  ShoppingBag,
  CreditCard,
  RotateCcw,
  Wrench,
  UserCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import api from "../../../services/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      setError("");

      const response = await api.get("/admin/notifications");

      setNotifications(response.data.notifications || []);
      setUnreadCount(response.data.unread_count || 0);
    } catch (err) {
      console.error("Failed to load notifications:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to load notifications."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchNotifications();
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) return;

    try {
      await api.patch("/admin/notifications/read-all");

      setNotifications((prev) =>
        prev.map((notification) => ({
          ...notification,
          is_read: true,
          read_at: new Date().toISOString(),
        }))
      );

      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all notifications as read:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to mark all notifications as read."
      );
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.patch(`/admin/notifications/${id}/read`);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === id
            ? {
                ...notification,
                is_read: true,
                read_at: new Date().toISOString(),
              }
            : notification
        )
      );

      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark notification as read:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to update notification."
      );
    }
  };

  const getNotificationIcon = (type) => {
    const normalizedType = String(type || "").toLowerCase();

    if (
      normalizedType.includes("order") ||
      normalizedType.includes("purchase")
    ) {
      return <ShoppingBag size={21} />;
    }

    if (
      normalizedType.includes("payment") ||
      normalizedType.includes("paid")
    ) {
      return <CreditCard size={21} />;
    }

    if (
      normalizedType.includes("refund") ||
      normalizedType.includes("return")
    ) {
      return <RotateCcw size={21} />;
    }

    if (
      normalizedType.includes("service") ||
      normalizedType.includes("repair")
    ) {
      return <Wrench size={21} />;
    }

    if (
      normalizedType.includes("technician") ||
      normalizedType.includes("assign")
    ) {
      return <UserCheck size={21} />;
    }

    if (
      normalizedType.includes("complete") ||
      normalizedType.includes("completed")
    ) {
      return <CheckCircle2 size={21} />;
    }

    return <Bell size={21} />;
  };

  const getIconClass = (type) => {
    const normalizedType = String(type || "").toLowerCase();

    if (
      normalizedType.includes("refund") ||
      normalizedType.includes("return")
    ) {
      return "notification-icon refund";
    }

    if (
      normalizedType.includes("payment") ||
      normalizedType.includes("paid")
    ) {
      return "notification-icon payment";
    }

    if (
      normalizedType.includes("service") ||
      normalizedType.includes("repair")
    ) {
      return "notification-icon service";
    }

    if (
      normalizedType.includes("technician") ||
      normalizedType.includes("assign")
    ) {
      return "notification-icon technician";
    }

    if (
      normalizedType.includes("complete") ||
      normalizedType.includes("completed")
    ) {
      return "notification-icon completed";
    }

    return "notification-icon order";
  };

  const formatDate = (date) => {
    if (!date) return "";

    const notificationDate = new Date(date);

    if (Number.isNaN(notificationDate.getTime())) {
      return "";
    }

    return notificationDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const formatTimeAgo = (date) => {
    if (!date) return "";

    const notificationDate = new Date(date);

    if (Number.isNaN(notificationDate.getTime())) {
      return "";
    }

    const now = new Date();
    const difference = Math.floor(
      (now.getTime() - notificationDate.getTime()) / 1000
    );

    if (difference < 60) {
      return "Just now";
    }

    const minutes = Math.floor(difference / 60);

    if (minutes < 60) {
      return `${minutes} ${
        minutes === 1 ? "minute" : "minutes"
      } ago`;
    }

    const hours = Math.floor(minutes / 60);

    if (hours < 24) {
      return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
    }

    const days = Math.floor(hours / 24);

    if (days < 30) {
      return `${days} ${days === 1 ? "day" : "days"} ago`;
    }

    return formatDate(date);
  };

  return (
    <>
      <style>{`
        .admin-notifications-page {
          min-height: calc(100vh - 80px);
          background: #f8fafc;
          padding: 38px 32px 50px;
        }

        .notifications-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .notifications-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 34px;
        }

        .notifications-title-wrap h1 {
          margin: 0;
          color: #172033;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;
        }

        .notifications-title-wrap p {
          margin: 10px 0 0;
          color: #66758f;
          font-size: 15px;
        }

        .notifications-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .notification-action-btn {
          height: 44px;
          padding: 0 17px;
          border: 1px solid #dbe5f3;
          border-radius: 9px;
          background: #ffffff;
          color: #2463eb;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .notification-action-btn:hover {
          background: #f3f7ff;
          border-color: #bcd2ff;
        }

        .notification-action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .notification-action-btn.primary {
          background: #ffffff;
        }

        .notification-stats {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
          margin-bottom: 34px;
        }

        .notification-stat-card {
          background: #ffffff;
          border: 1px solid #e1e8f2;
          border-radius: 15px;
          min-height: 145px;
          padding: 24px 28px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .notification-stat-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .stat-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eff6ff;
          color: #2563eb;
        }

        .stat-icon.unread {
          background: #fff1f1;
          color: #ef4444;
        }

        .notification-stat-label {
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
        }

        .notification-stat-number {
          margin-top: 15px;
          color: #172033;
          font-size: 36px;
          line-height: 1;
          font-weight: 700;
        }

        .notification-stat-number.unread-number {
          color: #ef4444;
        }

        .recent-notifications-card {
          background: #ffffff;
          border: 1px solid #e1e8f2;
          border-radius: 15px;
          padding: 30px 25px 25px;
        }

        .recent-notifications-header {
          margin: 0 0 22px;
        }

        .recent-notifications-header h2 {
          margin: 0;
          color: #172033;
          font-size: 21px;
          font-weight: 700;
        }

        .recent-notifications-header p {
          margin: 8px 0 0;
          color: #71809a;
          font-size: 14px;
        }

        .notifications-list {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .notification-item {
          width: 100%;
          border: 1px solid #dfe7f2;
          border-radius: 13px;
          padding: 18px 18px;
          display: flex;
          align-items: center;
          gap: 16px;
          background: #ffffff;
          transition: 0.2s ease;
          box-sizing: border-box;
        }

        .notification-item:hover {
          border-color: #c9d8ed;
          box-shadow: 0 5px 16px rgba(23, 32, 51, 0.05);
        }

        .notification-item.unread {
          background: #f8fbff;
          border-color: #cbdcff;
        }

        .notification-icon {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .notification-icon.order {
          background: #eef5ff;
          color: #2563eb;
        }

        .notification-icon.payment {
          background: #eefcf5;
          color: #16a34a;
        }

        .notification-icon.refund {
          background: #fff4f4;
          color: #ef4444;
        }

        .notification-icon.service {
          background: #eefcff;
          color: #0891b2;
        }

        .notification-icon.technician {
          background: #f4f0ff;
          color: #7c3aed;
        }

        .notification-icon.completed {
          background: #eefcf5;
          color: #16a34a;
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-content h3 {
          margin: 0 0 6px;
          color: #1e293b;
          font-size: 15px;
          font-weight: 700;
        }

        .notification-content p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.55;
        }

        .notification-meta {
          margin-top: 9px;
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
          color: #8a98ad;
          font-size: 12px;
        }

        .notification-meta span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .notification-view-btn {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border: none;
          border-radius: 9px;
          background: #eff6ff;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.2s ease;
        }

        .notification-view-btn:hover {
          background: #dceaff;
        }

        .unread-dot {
          width: 8px;
          height: 8px;
          min-width: 8px;
          border-radius: 50%;
          background: #2563eb;
          margin-left: 3px;
        }

        .notifications-empty {
          min-height: 270px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #71809a;
        }

        .notifications-empty-icon {
          width: 60px;
          height: 60px;
          border-radius: 15px;
          background: #f1f5f9;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
        }

        .notifications-empty h3 {
          margin: 0;
          color: #334155;
          font-size: 17px;
        }

        .notifications-empty p {
          margin: 7px 0 0;
          font-size: 14px;
        }

        .notifications-error {
          margin-bottom: 22px;
          padding: 13px 16px;
          border-radius: 9px;
          border: 1px solid #fecaca;
          background: #fff5f5;
          color: #dc2626;
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
        }

        .notifications-loading {
          min-height: 270px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          font-size: 14px;
        }

        .spin {
          animation: notificationSpin 0.9s linear infinite;
        }

        @keyframes notificationSpin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 900px) {
          .admin-notifications-page {
            padding: 28px 20px 40px;
          }

          .notifications-header {
            flex-direction: column;
          }

          .notifications-actions {
            width: 100%;
          }

          .notification-action-btn {
            flex: 1;
          }
        }

        @media (max-width: 650px) {
          .admin-notifications-page {
            padding: 22px 14px 30px;
          }

          .notifications-title-wrap h1 {
            font-size: 27px;
          }

          .notification-stats {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .notification-stat-card {
            min-height: 125px;
            padding: 20px;
          }

          .recent-notifications-card {
            padding: 22px 14px 16px;
          }

          .notification-item {
            align-items: flex-start;
            padding: 15px;
          }

          .notification-icon {
            width: 40px;
            height: 40px;
            min-width: 40px;
          }

          .notification-view-btn {
            width: 36px;
            height: 36px;
            min-width: 36px;
          }

          .notification-content p {
            font-size: 13px;
          }
        }
      `}</style>

      <div className="admin-notifications-page">
        <div className="notifications-container">

          {/* Header */}
          <div className="notifications-header">
            <div className="notifications-title-wrap">
              <h1>Notifications</h1>
              <p>
                Stay updated with your orders, payments and service activities.
              </p>
            </div>

            <div className="notifications-actions">
              <button
                type="button"
                className="notification-action-btn"
                onClick={handleRefresh}
                disabled={refreshing}
              >
                <RefreshCw
                  size={17}
                  className={refreshing ? "spin" : ""}
                />
                Refresh
              </button>

              <button
                type="button"
                className="notification-action-btn"
                onClick={handleMarkAllAsRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck size={17} />
                Mark All as Read
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="notifications-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* Statistics */}
          <div className="notification-stats">

            <div className="notification-stat-card">
              <div className="notification-stat-top">
                <div className="stat-icon">
                  <Bell size={21} />
                </div>

                <div className="notification-stat-label">
                  Total Notifications
                </div>
              </div>

              <div className="notification-stat-number">
                {notifications.length}
              </div>
            </div>

            <div className="notification-stat-card">
              <div className="notification-stat-top">
                <div className="stat-icon unread">
                  <Bell size={21} />
                </div>

                <div className="notification-stat-label">
                  Unread Notifications
                </div>
              </div>

              <div className="notification-stat-number unread-number">
                {unreadCount}
              </div>
            </div>

          </div>

          {/* Recent Notifications */}
          <div className="recent-notifications-card">

            <div className="recent-notifications-header">
              <h2>Recent Notifications</h2>
              <p>
                Your latest orders, payments, refunds and service updates.
              </p>
            </div>

            {loading ? (
              <div className="notifications-loading">
                Loading notifications...
              </div>
            ) : notifications.length === 0 ? (
              <div className="notifications-empty">
                <div className="notifications-empty-icon">
                  <Bell size={28} />
                </div>

                <h3>No notifications</h3>

                <p>
                  New updates will appear here.
                </p>
              </div>
            ) : (
              <div className="notifications-list">

                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`notification-item ${
                      !notification.is_read ? "unread" : ""
                    }`}
                  >
                    <div
                      className={getIconClass(notification.type)}
                    >
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="notification-content">
                      <h3>
                        {notification.title || "Notification"}

                        {!notification.is_read && (
                          <span className="unread-dot" />
                        )}
                      </h3>

                      <p>
                        {notification.message ||
                          "You have a new notification."}
                      </p>

                      <div className="notification-meta">
                        <span>
                          <Clock3 size={13} />
                          {formatTimeAgo(notification.created_at)}
                        </span>

                        <span>•</span>

                        <span>
                          {formatDate(notification.created_at)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="notification-view-btn"
                      title={
                        notification.is_read
                          ? "Read"
                          : "Mark as read"
                      }
                      onClick={() => {
                        if (!notification.is_read) {
                          handleMarkAsRead(notification.id);
                        }
                      }}
                    >
                      <Eye size={18} />
                    </button>
                  </div>
                ))}

              </div>
            )}

          </div>

        </div>
      </div>
    </>
  );
};

export default Notifications;