import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiEdit,
  FiUser,
  FiMail,
  FiPhone,
  FiTool,
  FiMapPin,
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
  FiBriefcase,
} from "react-icons/fi";

// Raw CSS for the whole page
const styles = `
  .vt-page {
    min-height: 100vh;
    background: #f8fafc;
    padding: 16px;
  }
  @media (min-width: 640px) {
    .vt-page { padding: 24px; }
  }
  @media (min-width: 1024px) {
    .vt-page { padding: 32px; }
  }

  .vt-back-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
    text-decoration: none;
    transition: color 0.15s ease;
  }
  .vt-back-link:hover { color: #2563eb; }
  .vt-back-link--top { margin-bottom: 12px; }

  /* Loading */
  .vt-loading-header { margin-bottom: 24px; }
  .vt-loading-wrap {
    display: flex;
    min-height: 320px;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .vt-loading-inner { text-align: center; }
  .vt-spinner {
    margin: 0 auto 16px;
    height: 40px;
    width: 40px;
    border-radius: 9999px;
    border: 4px solid #e2e8f0;
    border-top-color: #2563eb;
    animation: vt-spin 0.7s linear infinite;
  }
  @keyframes vt-spin {
    to { transform: rotate(360deg); }
  }
  .vt-loading-text {
    font-size: 14px;
    font-weight: 500;
    color: #475569;
  }

  /* Error */
  .vt-error-box {
    margin-top: 24px;
    border-radius: 16px;
    border: 1px solid #fecdd3;
    background: #ffffff;
    padding: 32px;
    text-align: center;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  @media (min-width: 640px) {
    .vt-error-box { padding: 40px; }
  }
  .vt-error-icon {
    margin: 0 auto 16px;
    display: flex;
    height: 48px;
    width: 48px;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    background: #fff1f2;
    color: #e11d48;
  }
  .vt-error-title {
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
  }
  .vt-error-text {
    margin-top: 8px;
    font-size: 14px;
    color: #64748b;
  }
  .vt-error-btn {
    margin-top: 24px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-radius: 12px;
    background: #0f172a;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    text-decoration: none;
    transition: background 0.15s ease;
  }
  .vt-error-btn:hover { background: #2563eb; }

  /* Page header */
  .vt-page-header { margin-bottom: 24px; }
  .vt-eyebrow {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    color: #2563eb;
  }
  .vt-title {
    margin-top: 4px;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #0f172a;
  }
  @media (min-width: 640px) {
    .vt-title { font-size: 30px; }
  }
  .vt-subtitle {
    margin-top: 6px;
    font-size: 14px;
    line-height: 1.5rem;
    color: #64748b;
  }

  /* Profile card */
  .vt-profile-card {
    margin-bottom: 24px;
    overflow: hidden;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .vt-profile-strip {
    height: 24px;
    border-bottom: 1px solid #f1f5f9;
    background: #f8fafc;
  }
  .vt-profile-body {
    padding: 24px 20px;
  }
  @media (min-width: 640px) {
    .vt-profile-body { padding: 28px; }
  }
  .vt-profile-row {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  @media (min-width: 640px) {
    .vt-profile-row {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }
  .vt-profile-left {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 16px;
  }
  @media (min-width: 640px) {
    .vt-profile-left { gap: 20px; }
  }
  .vt-avatar {
    display: flex;
    height: 80px;
    width: 80px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #f1f5f9;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  @media (min-width: 640px) {
    .vt-avatar { height: 96px; width: 96px; }
  }
  .vt-avatar img {
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  .vt-avatar-fallback {
    display: flex;
    height: 100%;
    width: 100%;
    align-items: center;
    justify-content: center;
    background: #2563eb;
    font-size: 24px;
    font-weight: 700;
    color: #ffffff;
  }
  @media (min-width: 640px) {
    .vt-avatar-fallback { font-size: 30px; }
  }
  .vt-name {
    font-size: 20px;
    font-weight: 700;
    color: #0f172a;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellMobileis;
  }
  @media (min-width: 640px) {
    .vt-name { font-size: 24px; }
  }
  .vt-tech-id {
    margin-top: 4px;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
  }
  .vt-spec-chip {
    margin-top: 8px;
    display: inline-flex;
    max-width: 100%;
    align-items: center;
    gap: 6px;
    border-radius: 8px;
    background: #eff6ff;
    padding: 4px 10px;
    font-size: 12px;
    font-weight: 500;
    color: #1d4ed8;
  }
  .vt-spec-chip span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellMobileis;
  }
  .vt-status-badge {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 8px;
    border-radius: 9999px;
    padding: 8px 16px;
    font-size: 12px;
    font-weight: 600;
  }
  .vt-status-badge--active { background: #ecfdf5; color: #047857; }
  .vt-status-badge--inactive { background: #fff1f2; color: #be123c; }
  .vt-status-dot {
    height: 8px;
    width: 8px;
    border-radius: 9999px;
  }
  .vt-status-dot--active { background: #10b981; }
  .vt-status-dot--inactive { background: #f43f5e; }

  /* Info grid */
  .vt-info-grid {
    display: grid;
    gap: 20px;
    grid-template-columns: 1fr;
  }
  @media (min-width: 1280px) {
    .vt-info-grid { grid-template-columns: repeat(2, 1fr); }
  }

  .vt-info-card {
    overflow: hidden;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .vt-info-card-header {
    display: flex;
    align-items: center;
    gap: 12px;
    border-bottom: 1px solid #e2e8f0;
    padding: 16px 20px;
  }
  @media (min-width: 640px) {
    .vt-info-card-header { padding: 16px 24px; }
  }
  .vt-info-card-icon {
    display: flex;
    height: 40px;
    width: 40px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }
  .vt-info-card-icon--blue { background: #eff6ff; color: #2563eb; }
  .vt-info-card-icon--purple { background: #faf5ff; color: #9333ea; }
  .vt-info-card-title {
    font-size: 16px;
    font-weight: 700;
    color: #0f172a;
  }
  .vt-info-card-subtitle {
    margin-top: 2px;
    font-size: 12px;
    color: #64748b;
  }

  .vt-info-row {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 16px 20px;
    border-top: 1px solid #f1f5f9;
  }
  .vt-info-row:first-child { border-top: none; }
  @media (min-width: 640px) {
    .vt-info-row { padding: 16px 24px; }
  }
  .vt-info-icon {
    display: flex;
    height: 40px;
    width: 40px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }
  .vt-info-icon--blue { background: #eff6ff; color: #2563eb; }
  .vt-info-icon--green { background: #ecfdf5; color: #059669; }
  .vt-info-icon--amber { background: #fffbeb; color: #d97706; }
  .vt-info-icon--purple { background: #faf5ff; color: #9333ea; }
  .vt-info-icon--slate { background: #f1f5f9; color: #475569; }
  .vt-info-icon--green-status { background: #ecfdf5; color: #059669; }
  .vt-info-icon--rose-status { background: #fff1f2; color: #e11d48; }
  .vt-info-label {
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
  }
  .vt-info-value {
    margin-top: 4px;
    font-size: 14px;
    font-weight: 600;
    color: #0f172a;
    word-break: break-all;
  }
  .vt-info-value--nowrap { word-break: normal; }
  .vt-info-value--green { color: #059669; }
  .vt-info-value--rose { color: #e11d48; }

  /* Bottom actions */
  .vt-bottom-actions {
    margin-top: 24px;
    display: flex;
    flex-direction: column-reverse;
    gap: 12px;
  }
  @media (min-width: 640px) {
    .vt-bottom-actions {
      flex-direction: row;
      justify-content: flex-end;
    }
  }
  .vt-btn-outline {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #475569;
    text-decoration: none;
    transition: border-color 0.15s ease, background 0.15s ease;
  }
  .vt-btn-outline:hover { border-color: #cbd5e1; background: #f8fafc; }
  .vt-btn-solid {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    background: #0f172a;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    text-decoration: none;
    transition: background 0.15s ease;
  }
  .vt-btn-solid:hover { background: #2563eb; }
`;

export default function ViewTechnician() {
  const { id } = useParams();

  const [technician, setTechnician] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // GET SINGLE TECHNICIAN
  // =====================================================

  useEffect(() => {
    fetch(`http://127.0.0.1:8003/api/technicians/${id}`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Technician not found.");
        }

        return response.json();
      })
      .then((result) => {
        setTechnician(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("View Technician Error:", error);

        setError("Unable to load technician information.");
        setLoading(false);
      });
  }, [id]);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="vt-page">
        <style>{styles}</style>

        <div className="vt-loading-header">
          <NavLink
            to="/admin/technicians"
            className="vt-back-link"
          >
            <FiArrowLeft size={16} />
            Back to Technicians
          </NavLink>
        </div>

        <div className="vt-loading-wrap">
          <div className="vt-loading-inner">
            <div className="vt-spinner" />

            <p className="vt-loading-text">
              Loading technician...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error || !technician) {
    return (
      <div className="vt-page">
        <style>{styles}</style>

        <NavLink
          to="/admin/technicians"
          className="vt-back-link"
        >
          <FiArrowLeft size={16} />
          Back to Technicians
        </NavLink>

        <div className="vt-error-box">
          <div className="vt-error-icon">
            <FiXCircle size={22} />
          </div>

          <h2 className="vt-error-title">
            Technician Not Found
          </h2>

          <p className="vt-error-text">
            {error || "The requested technician could not be found."}
          </p>

          <NavLink
            to="/admin/technicians"
            className="vt-error-btn"
          >
            <FiArrowLeft size={15} />
            Back to Technicians
          </NavLink>
        </div>
      </div>
    );
  }

  // =====================================================
  // STATUS
  // =====================================================

  const isActive = technician.status === "active";

  // =====================================================
  // PICTURE URL
  // =====================================================

  const pictureUrl = technician.picture
    ? technician.picture.startsWith("http://") ||
      technician.picture.startsWith("https://")
      ? technician.picture
      : `http://127.0.0.1:8003/storage/${technician.picture}`
    : null;

  // =====================================================
  // CREATED DATE
  // =====================================================

  const createdDate = technician.created_at
    ? new Date(technician.created_at).toLocaleDateString("en-GB")
    : "Not available";

  return (
    <div className="vt-page">
      <style>{styles}</style>

      {/* =====================================================
          PAGE HEADER
      ====================================================== */}

      <div className="vt-page-header">

        <NavLink
          to="/admin/technicians"
          className="vt-back-link vt-back-link--top"
        >
          <FiArrowLeft size={16} />
          Back to Technicians
        </NavLink>

        <p className="vt-eyebrow">
          Workforce
        </p>

        <h1 className="vt-title">
          Technician Details
        </h1>

        <p className="vt-subtitle">
          View technician account and professional information.
        </p>

      </div>

      {/* =====================================================
          PROFILE CARD
      ====================================================== */}

      <div className="vt-profile-card">

        {/* Clean Small Header */}

        <div className="vt-profile-strip" />

        {/* PROFILE CONTENT */}

        <div className="vt-profile-body">

          <div className="vt-profile-row">

            {/* LEFT SIDE */}

            <div className="vt-profile-left">

              {/* PROFILE PICTURE */}

              <div className="vt-avatar">

                {pictureUrl ? (
                  <img
                    src={pictureUrl}
                    alt={technician.name || "Technician"}
                  />
                ) : (
                  <div className="vt-avatar-fallback">
                    {technician.name
                      ? technician.name.charAt(0).toUpperCase()
                      : "T"}
                  </div>
                )}

              </div>

              {/* NAME */}

              <div style={{ minWidth: 0 }}>

                <h2 className="vt-name">
                  {technician.name}
                </h2>

                <p className="vt-tech-id">
                  TECH-
                  {String(technician.id).padStart(3, "0")}
                </p>

                {technician.specialization && (
                  <p className="vt-spec-chip">
                    <FiTool size={12} />

                    <span>
                      {technician.specialization}
                    </span>
                  </p>
                )}

              </div>

            </div>

            {/* STATUS */}

            <div>

              <span
                className={`vt-status-badge ${
                  isActive
                    ? "vt-status-badge--active"
                    : "vt-status-badge--inactive"
                }`}
              >

                <span
                  className={`vt-status-dot ${
                    isActive
                      ? "vt-status-dot--active"
                      : "vt-status-dot--inactive"
                  }`}
                />

                {isActive ? "Active" : "Inactive"}

              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          INFORMATION GRID
      ====================================================== */}

      <div className="vt-info-grid">

        {/* =====================================================
            CONTACT INFORMATION
        ====================================================== */}

        <div className="vt-info-card">

          {/* CARD HEADER */}

          <div className="vt-info-card-header">

            <div className="vt-info-card-icon vt-info-card-icon--blue">
              <FiUser size={18} />
            </div>

            <div>
              <h3 className="vt-info-card-title">
                Contact Information
              </h3>

              <p className="vt-info-card-subtitle">
                Technician contact details.
              </p>
            </div>

          </div>

          {/* CARD BODY */}

          <div>

            {/* EMAIL */}

            <div className="vt-info-row">

              <div className="vt-info-icon vt-info-icon--blue">
                <FiMail size={17} />
              </div>

              <div style={{ minWidth: 0 }}>

                <p className="vt-info-label">
                  Email Address
                </p>

                <p className="vt-info-value">
                  {technician.email}
                </p>

              </div>

            </div>

            {/* PHONE */}

            <div className="vt-info-row">

              <div className="vt-info-icon vt-info-icon--green">
                <FiPhone size={17} />
              </div>

              <div style={{ minWidth: 0 }}>

                <p className="vt-info-label">
                  Phone Number
                </p>

                <p className="vt-info-value vt-info-value--nowrap">
                  {technician.phone || "Not provided"}
                </p>

              </div>

            </div>

            {/* ADDRESS */}

            <div className="vt-info-row">

              <div className="vt-info-icon vt-info-icon--amber">
                <FiMapPin size={17} />
              </div>

              <div style={{ minWidth: 0 }}>

                <p className="vt-info-label">
                  Address
                </p>

                <p className="vt-info-value vt-info-value--nowrap">
                  {technician.address || "Not provided"}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =====================================================
            PROFESSIONAL INFORMATION
        ====================================================== */}

        <div className="vt-info-card">

          {/* CARD HEADER */}

          <div className="vt-info-card-header">

            <div className="vt-info-card-icon vt-info-card-icon--purple">
              <FiBriefcase size={18} />
            </div>

            <div>
              <h3 className="vt-info-card-title">
                Professional Information
              </h3>

              <p className="vt-info-card-subtitle">
                Technician work-related information.
              </p>
            </div>

          </div>

          {/* CARD BODY */}

          <div>

            {/* SPECIALIZATION */}

            <div className="vt-info-row">

              <div className="vt-info-icon vt-info-icon--purple">
                <FiTool size={17} />
              </div>

              <div style={{ minWidth: 0 }}>

                <p className="vt-info-label">
                  Specialization
                </p>

                <p className="vt-info-value vt-info-value--nowrap">
                  {technician.specialization || "Not provided"}
                </p>

              </div>

            </div>

            {/* ACCOUNT STATUS */}

            <div className="vt-info-row">

              <div
                className={`vt-info-icon ${
                  isActive
                    ? "vt-info-icon--green-status"
                    : "vt-info-icon--rose-status"
                }`}
              >
                {isActive ? (
                  <FiCheckCircle size={17} />
                ) : (
                  <FiXCircle size={17} />
                )}
              </div>

              <div style={{ minWidth: 0 }}>

                <p className="vt-info-label">
                  Account Status
                </p>

                <p
                  className={`vt-info-value vt-info-value--nowrap ${
                    isActive
                      ? "vt-info-value--green"
                      : "vt-info-value--rose"
                  }`}
                >
                  {isActive ? "Active" : "Inactive"}
                </p>

              </div>

            </div>

            {/* CREATED DATE */}

            <div className="vt-info-row">

              <div className="vt-info-icon vt-info-icon--slate">
                <FiCalendar size={17} />
              </div>

              <div style={{ minWidth: 0 }}>

                <p className="vt-info-label">
                  Created At
                </p>

                <p className="vt-info-value vt-info-value--nowrap">
                  {createdDate}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          BOTTOM ACTIONS
      ====================================================== */}

      <div className="vt-bottom-actions">

        <NavLink
          to="/admin/technicians"
          className="vt-btn-outline"
        >
          <FiArrowLeft size={15} />
          Back to List
        </NavLink>

        <NavLink
          to={`/admin/technicians/edit/${technician.id}`}
          className="vt-btn-solid"
        >
          <FiEdit size={15} />
          Edit Technician
        </NavLink>

      </div>

    </div>
  );
}