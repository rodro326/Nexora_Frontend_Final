import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUser,
  FiTool,
} from "react-icons/fi";

const schedule = [
  {
    date: "12 August 2026",
    time: "10:00 AM",
    customer: "Rahim Ahmed",
    service: "Mobile Installation",
    location: "Dhaka",
    status: "Pending",
  },
  {
    date: "13 August 2026",
    time: "02:00 PM",
    customer: "Karim Hasan",
    service: "Solar Panel Maintenance",
    location: "Gazipur",
    status: "In Progress",
  },
];

export default function MySchedule() {
  return (
    <>
      {/* Page Header */}

      <div style={{ marginBottom: "28px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            fontWeight: 800,
            color: "#0f172a",
          }}
        >
          My Schedule
        </h1>

        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          View your upcoming service schedules and assigned jobs.
        </p>
      </div>

      {/* Schedule Summary */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Today's Jobs */}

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
              <FiCalendar size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Scheduled Jobs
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
            {schedule.length}
          </div>
        </div>

        {/* Pending */}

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
            Pending
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#f59e0b",
            }}
          >
            {
              schedule.filter(
                (item) => item.status === "Pending"
              ).length
            }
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
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#2563eb",
            }}
          >
            {
              schedule.filter(
                (item) => item.status === "In Progress"
              ).length
            }
          </div>
        </div>
      </div>

      {/* Schedule List */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        <div style={{ marginBottom: "22px" }}>
          <h2
            style={{
              margin: 0,
              fontSize: "19px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Upcoming Schedule
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            Your upcoming customer service appointments.
          </p>
        </div>

        {/* Schedule Items */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {schedule.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                padding: "20px",
                backgroundColor: "#ffffff",
              }}
            >
              {/* Top */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "15px",
                  flexWrap: "wrap",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "11px",
                      backgroundColor: "#eff6ff",
                      color: "#2563eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <FiCalendar size={20} />
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 800,
                        color: "#0f172a",
                      }}
                    >
                      {item.date}
                    </div>

                    <div
                      style={{
                        marginTop: "3px",
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        fontSize: "12px",
                        color: "#64748b",
                      }}
                    >
                      <FiClock size={13} />
                      {item.time}
                    </div>
                  </div>
                </div>

                {/* Status */}

                <span
                  style={{
                    padding: "6px 11px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 700,
                    color:
                      item.status === "Pending"
                        ? "#b45309"
                        : "#1d4ed8",
                    backgroundColor:
                      item.status === "Pending"
                        ? "#fef3c7"
                        : "#dbeafe",
                  }}
                >
                  {item.status}
                </span>
              </div>

              {/* Details */}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "18px",
                  paddingTop: "16px",
                  borderTop: "1px solid #f1f5f9",
                }}
              >
                {/* Customer */}

                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#94a3b8",
                      marginBottom: "5px",
                    }}
                  >
                    Customer
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#334155",
                    }}
                  >
                    <FiUser size={15} />

                    {item.customer}
                  </div>
                </div>

                {/* Service */}

                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#94a3b8",
                      marginBottom: "5px",
                    }}
                  >
                    Service
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#334155",
                    }}
                  >
                    <FiTool size={15} />

                    {item.service}
                  </div>
                </div>

                {/* Location */}

                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#94a3b8",
                      marginBottom: "5px",
                    }}
                  >
                    Location
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#334155",
                    }}
                  >
                    <FiMapPin size={15} />

                    {item.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}