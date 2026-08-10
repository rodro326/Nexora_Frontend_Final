import {
  FiTool,
  FiCalendar,
  FiMapPin,
  FiUser,
  FiEye,
  FiCheckCircle,
} from "react-icons/fi";

const serviceHistory = [
  {
    id: "ORD-0901",
    customer: "Hasan Mahmud",
    service: "IPS Installation",
    product: "IPS Battery",
    date: "05 August 2026",
    location: "Dhaka",
    status: "Completed",
  },
  {
    id: "ORD-0902",
    customer: "Nusrat Jahan",
    service: "Solar Panel Maintenance",
    product: "Solar Panel",
    date: "03 August 2026",
    location: "Uttara, Dhaka",
    status: "Completed",
  },
  {
    id: "ORD-0903",
    customer: "Sakib Ahmed",
    service: "IPS Repair",
    product: "IPS System",
    date: "30 July 2026",
    location: "Mirpur, Dhaka",
    status: "Completed",
  },
];

export default function ServiceHistory() {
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
          Service History
        </h1>

        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          View your previously completed service jobs.
        </p>
      </div>

      {/* Summary Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Total Services */}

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
              <FiTool size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Total Services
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
            {serviceHistory.length}
          </div>
        </div>

        {/* Completed */}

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
                backgroundColor: "#dcfce7",
                color: "#16a34a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiCheckCircle size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Completed
            </span>
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#16a34a",
            }}
          >
            {
              serviceHistory.filter(
                (item) => item.status === "Completed"
              ).length
            }
          </div>
        </div>
      </div>

      {/* History Section */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        {/* Section Header */}

        <div style={{ marginBottom: "22px" }}>
          <h2
            style={{
              margin: 0,
              fontSize: "19px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Completed Services
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            A record of your completed customer services.
          </p>
        </div>

        {/* Service List */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          {serviceHistory.map((service) => (
            <div
              key={service.id}
              style={{
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                padding: "20px",
                backgroundColor: "#ffffff",
              }}
            >
              {/* Top Row */}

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
                    <FiTool size={20} />
                  </div>

                  <div>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 800,
                        color: "#0f172a",
                      }}
                    >
                      {service.id}
                    </div>

                    <div
                      style={{
                        marginTop: "3px",
                        fontSize: "12px",
                        color: "#64748b",
                      }}
                    >
                      {service.service}
                    </div>
                  </div>
                </div>

                {/* Completed Status */}

                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "6px 11px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#15803d",
                    backgroundColor: "#dcfce7",
                  }}
                >
                  <FiCheckCircle size={13} />

                  {service.status}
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

                    {service.customer}
                  </div>
                </div>

                {/* Product */}

                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#94a3b8",
                      marginBottom: "5px",
                    }}
                  >
                    Product
                  </div>

                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#334155",
                    }}
                  >
                    {service.product}
                  </div>
                </div>

                {/* Date */}

                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#94a3b8",
                      marginBottom: "5px",
                    }}
                  >
                    Service Date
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
                    <FiCalendar size={15} />

                    {service.date}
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

                    {service.location}
                  </div>
                </div>
              </div>

              {/* Action */}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: "18px",
                  paddingTop: "16px",
                  borderTop: "1px solid #f1f5f9",
                }}
              >
                <button
                  type="button"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    padding: "9px 14px",
                    border: "none",
                    borderRadius: "9px",
                    backgroundColor: "#eff6ff",
                    color: "#2563eb",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  <FiEye size={15} />

                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}