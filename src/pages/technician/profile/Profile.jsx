import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiTool,
  FiShield,
  FiEdit,
  FiLock,
} from "react-icons/fi";

export default function Profile() {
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
          My Profile
        </h1>

        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          View and manage your technician profile information.
        </p>
      </div>

      {/* Profile Main Section */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "minmax(260px, 0.8fr) minmax(400px, 2fr)",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* Profile Card */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "28px",
            textAlign: "center",
          }}
        >
          {/* Avatar */}

          <div
            style={{
              width: "90px",
              height: "90px",
              borderRadius: "22px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 18px",
              fontSize: "32px",
              fontWeight: 800,
            }}
          >
            T
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: "20px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Technician
          </h2>

          <p
            style={{
              margin: "6px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            Service Technician
          </p>

          {/* Status */}

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              marginTop: "18px",
              padding: "7px 12px",
              borderRadius: "999px",
              backgroundColor: "#dcfce7",
              color: "#15803d",
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: "#16a34a",
              }}
            />

            Active
          </div>

          {/* Technician ID */}

          <div
            style={{
              marginTop: "24px",
              paddingTop: "20px",
              borderTop: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "5px",
              }}
            >
              Technician ID
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              TECH-001
            </div>
          </div>

          {/* Edit Button */}

          <button
            type="button"
            style={{
              width: "100%",
              marginTop: "22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px 15px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <FiEdit size={16} />
            Edit Profile
          </button>
        </div>

        {/* Information Card */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "26px",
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
              Personal Information
            </h2>

            <p
              style={{
                margin: "5px 0 0",
                fontSize: "13px",
                color: "#64748b",
              }}
            >
              Your technician account information.
            </p>
          </div>

          {/* Information Grid */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "22px",
            }}
          >
            {/* Name */}

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                <FiUser size={14} />
                Full Name
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                Technician
              </div>
            </div>

            {/* Email */}

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                <FiMail size={14} />
                Email Address
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                technician@molla.com
              </div>
            </div>

            {/* Phone */}

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                <FiPhone size={14} />
                Phone Number
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                +880 1XXXXXXXXX
              </div>
            </div>

            {/* Specialization */}

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                <FiTool size={14} />
                Specialization
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                IPS & Solar System
              </div>
            </div>

            {/* Address */}

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                <FiMapPin size={14} />
                Address
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                Dhaka, Bangladesh
              </div>
            </div>

            {/* Account Status */}

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                <FiShield size={14} />
                Account Status
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#15803d",
                }}
              >
                Active
              </div>
            </div>
          </div>

          {/* Security Section */}

          <div
            style={{
              marginTop: "30px",
              paddingTop: "24px",
              borderTop: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: 800,
                    color: "#0f172a",
                  }}
                >
                  Account Security
                </h3>

                <p
                  style={{
                    margin: "5px 0 0",
                    fontSize: "12px",
                    color: "#64748b",
                  }}
                >
                  Manage your account password.
                </p>
              </div>

              <button
                type="button"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "10px 14px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "9px",
                  backgroundColor: "#ffffff",
                  color: "#334155",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <FiLock size={15} />
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}