import { useEffect, useState } from "react";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiTool,
  FiShield,
  FiEdit,
  FiLock,
  FiRefreshCw,
} from "react-icons/fi";

import api from "../../../services/api";

export default function Profile() {
  // =====================================================
  // STATE
  // =====================================================

  const [technician, setTechnician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // LOAD TECHNICIAN PROFILE
  // =====================================================

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");

      // -------------------------------------------------
      // Get logged-in technician from localStorage
      // -------------------------------------------------

      const storedUser =
        localStorage.getItem("technician_user");

      if (!storedUser) {
        throw new Error(
          "Technician information was not found. Please login again."
        );
      }

      let user;

      try {
        user = JSON.parse(storedUser);
      } catch (parseError) {
        console.error(
          "Invalid technician_user:",
          parseError
        );

        throw new Error(
          "Invalid technician account information."
        );
      }

      // -------------------------------------------------
      // Technician ID
      // -------------------------------------------------

      if (!user?.id) {
        throw new Error(
          "Technician ID was not found. Please login again."
        );
      }

      console.log(
        "Loading technician profile:",
        user.id
      );

      // -------------------------------------------------
      // Get latest technician data from backend
      // GET /api/technicians/{id}
      // -------------------------------------------------

      const response = await api.get(
        `/technicians/${user.id}`
      );

      console.log(
        "Technician profile response:",
        response.data
      );

      // Backend response:
      //
      // {
      //   success: true,
      //   message: "...",
      //   data: {...}
      // }
      //
      // So use response.data.data

      const profileData =
        response?.data?.data ||
        response?.data?.user ||
        response?.data;

      if (!profileData) {
        throw new Error(
          "Technician profile data was not returned from server."
        );
      }

      setTechnician(profileData);

      // -------------------------------------------------
      // Update localStorage with latest backend data
      // -------------------------------------------------

      localStorage.setItem(
        "technician_user",
        JSON.stringify(profileData)
      );
    } catch (err) {
      console.error(
        "Failed to load technician profile:",
        err
      );

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load technician profile.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOAD ON PAGE OPEN
  // =====================================================

  useEffect(() => {
    loadProfile();
  }, []);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div
        style={{
          minHeight: "300px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            textAlign: "center",
            color: "#64748b",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              border: "4px solid #e2e8f0",
              borderTopColor: "#2563eb",
              borderRadius: "50%",
              animation: "technicianProfileSpin 0.8s linear infinite",
              margin: "0 auto 14px",
            }}
          />

          <div
            style={{
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Loading profile...
          </div>
        </div>

        <style>
          {`
            @keyframes technicianProfileSpin {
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

  // =====================================================
  // ERROR
  // =====================================================

  if (error && !technician) {
    return (
      <div>
        {/* Page Header */}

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

        {/* Error Card */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #fecaca",
            borderRadius: "16px",
            padding: "28px",
          }}
        >
          <div
            style={{
              color: "#dc2626",
              fontSize: "15px",
              fontWeight: 700,
              marginBottom: "8px",
            }}
          >
            Unable to load profile
          </div>

          <div
            style={{
              color: "#64748b",
              fontSize: "14px",
              marginBottom: "18px",
            }}
          >
            {error}
          </div>

          <button
            type="button"
            onClick={loadProfile}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 16px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <FiRefreshCw size={15} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // HELPER VALUES
  // =====================================================

  const name =
    technician?.name || "Technician";

  const email =
    technician?.email || "Not available";

  const phone =
    technician?.phone || "Not available";

  const specialization =
    technician?.specialization || "Not specified";

  const address =
    technician?.address || "Not specified";

  const status =
    technician?.status || "inactive";

  const technicianId =
    technician?.id
      ? `TECH-${String(technician.id).padStart(3, "0")}`
      : "Not available";

  const initial =
    name
      ?.trim()
      ?.charAt(0)
      ?.toUpperCase() || "T";

  // =====================================================
  // PICTURE URL
  // =====================================================

  let pictureUrl = null;

  if (technician?.picture) {
    if (
      technician.picture.startsWith("http://") ||
      technician.picture.startsWith("https://")
    ) {
      pictureUrl = technician.picture;
    } else {
      pictureUrl = `http://127.0.0.1:8003/storage/${technician.picture}`;
    }
  }

  // =====================================================
  // STATUS
  // =====================================================

  const isActive =
    String(status).toLowerCase() === "active";

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      {/* =================================================
          PAGE HEADER
      ================================================== */}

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

      {/* =================================================
          PROFILE MAIN SECTION
      ================================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "minmax(260px, 0.8fr) minmax(400px, 2fr)",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* =================================================
            PROFILE CARD
        ================================================== */}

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
              overflow: "hidden",
            }}
          >
            {pictureUrl ? (
              <img
                src={pictureUrl}
                alt={name}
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
              initial
            )}
          </div>

          {/* Name */}

          <h2
            style={{
              margin: 0,
              fontSize: "20px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            {name}
          </h2>

          {/* Role */}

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
              backgroundColor: isActive
                ? "#dcfce7"
                : "#fee2e2",
              color: isActive
                ? "#15803d"
                : "#b91c1c",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "capitalize",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: isActive
                  ? "#16a34a"
                  : "#dc2626",
              }}
            />

            {status}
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
              {technicianId}
            </div>
          </div>

          {/* Refresh Button */}

          <button
            type="button"
            onClick={loadProfile}
            style={{
              width: "100%",
              marginTop: "22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px 15px",
              border: "1px solid #dbe3ef",
              borderRadius: "10px",
              backgroundColor: "#ffffff",
              color: "#334155",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <FiRefreshCw size={16} />
            Refresh Profile
          </button>
        </div>

        {/* =================================================
            INFORMATION CARD
        ================================================== */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "26px",
          }}
        >
          {/* Header */}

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

          {/* =================================================
              INFORMATION GRID
          ================================================== */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "22px",
            }}
          >
            {/* NAME */}

            <InfoItem
              icon={<FiUser size={14} />}
              label="Full Name"
              value={name}
            />

            {/* EMAIL */}

            <InfoItem
              icon={<FiMail size={14} />}
              label="Email Address"
              value={email}
            />

            {/* PHONE */}

            <InfoItem
              icon={<FiPhone size={14} />}
              label="Phone Number"
              value={phone}
            />

            {/* SPECIALIZATION */}

            <InfoItem
              icon={<FiTool size={14} />}
              label="Specialization"
              value={specialization}
            />

            {/* ADDRESS */}

            <InfoItem
              icon={<FiMapPin size={14} />}
              label="Address"
              value={address}
            />

            {/* ACCOUNT STATUS */}

            <InfoItem
              icon={<FiShield size={14} />}
              label="Account Status"
              value={status}
              valueColor={
                isActive
                  ? "#15803d"
                  : "#dc2626"
              }
            />
          </div>

          {/* =================================================
              ACCOUNT SECURITY
          ================================================== */}

          <div
            style={{
              marginTop: "26px",
              paddingTop: "24px",
              borderTop: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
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
                  margin: "6px 0 0",
                  fontSize: "13px",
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
                gap: "8px",
                padding: "10px 15px",
                border: "1px solid #dbe3ef",
                borderRadius: "10px",
                backgroundColor: "#ffffff",
                color: "#334155",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
              onClick={() => {
                console.log(
                  "Change password clicked"
                );
              }}
            >
              <FiLock size={16} />
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* =================================================
          RESPONSIVE STYLE
      ================================================== */}

      <style>
        {`
          @media (max-width: 900px) {
            .technician-profile-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </>
  );
}

// =====================================================
// INFORMATION ITEM
// =====================================================

function InfoItem({
  icon,
  label,
  value,
  valueColor = "#334155",
}) {
  return (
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
        {icon}

        {label}
      </div>

      <div
        style={{
          fontSize: "14px",
          fontWeight: 700,
          color: valueColor,
          wordBreak: "break-word",
        }}
      >
        {value}
      </div>
    </div>
  );
}