import {
  FiBell,
  FiClipboard,
  FiCalendar,
  FiCheckCircle,
  FiInfo,
} from "react-icons/fi";

const notifications = [
  {
    id: 1,
    type: "assignment",
    title: "New Service Assignment",
    message:
      "You have been assigned a new IPS installation service.",
    time: "10 minutes ago",
    unread: true,
  },
  {
    id: 2,
    type: "schedule",
    title: "Schedule Updated",
    message:
      "Your service schedule for 13 August 2026 has been updated.",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    type: "completed",
    title: "Service Completed",
    message:
      "Your previous service job ORD-0901 was marked as completed.",
    time: "Yesterday",
    unread: false,
  },
  {
    id: 4,
    type: "info",
    title: "System Notification",
    message:
      "Please check your upcoming service schedule regularly.",
    time: "2 days ago",
    unread: false,
  },
];

export default function Notifications() {
  const getIcon = (type) => {
    if (type === "assignment") {
      return <FiClipboard size={18} />;
    }

    if (type === "schedule") {
      return <FiCalendar size={18} />;
    }

    if (type === "completed") {
      return <FiCheckCircle size={18} />;
    }

    return <FiInfo size={18} />;
  };

  return (
    <>
      {/* Page Header */}

      <div
        style={{
          marginBottom: "28px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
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
            Stay updated with your assignments and service activities.
          </p>
        </div>

        <button
          type="button"
          style={{
            border: "none",
            backgroundColor: "#eff6ff",
            color: "#2563eb",
            padding: "10px 14px",
            borderRadius: "9px",
            fontSize: "12px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Mark All as Read
        </button>
      </div>

      {/* Notification Summary */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Total */}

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
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor: "#eff6ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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
            {notifications.length}
          </div>
        </div>

        {/* Unread */}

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
            Unread Notifications
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#ef4444",
            }}
          >
            {
              notifications.filter(
                (item) => item.unread
              ).length
            }
          </div>
        </div>
      </div>

      {/* Notification List */}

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
            Your latest system and service updates.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {notifications.map((notification) => (
            <div
              key={notification.id}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                padding: "18px",
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                backgroundColor: notification.unread
                  ? "#f8fbff"
                  : "#ffffff",
              }}
            >
              {/* Icon */}

              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  backgroundColor: notification.unread
                    ? "#eff6ff"
                    : "#f1f5f9",
                  color: notification.unread
                    ? "#2563eb"
                    : "#64748b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {getIcon(notification.type)}
              </div>

              {/* Content */}

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      fontWeight: 800,
                      color: "#1e293b",
                    }}
                  >
                    {notification.title}
                  </h3>

                  {notification.unread && (
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: "#2563eb",
                        flexShrink: 0,
                      }}
                    />
                  )}
                </div>

                <p
                  style={{
                    margin: "6px 0 0",
                    fontSize: "13px",
                    lineHeight: 1.5,
                    color: "#64748b",
                  }}
                >
                  {notification.message}
                </p>

                <div
                  style={{
                    marginTop: "8px",
                    fontSize: "11px",
                    color: "#94a3b8",
                  }}
                >
                  {notification.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}