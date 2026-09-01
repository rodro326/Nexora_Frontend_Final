import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FiPlus,
  FiEye,
  FiEdit,
  FiTrash2,
  FiTool,
  FiUserCheck,
  FiUserX,
  FiPhone,
  FiMail,
  FiTrendingUp,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

// Raw CSS for the whole page
const styles = `
  .tl-page {
    min-height: 100vh;
    background: #f8fafc;
    padding: 16px;
  }
  @media (min-width: 640px) {
    .tl-page { padding: 24px; }
  }
  @media (min-width: 1024px) {
    .tl-page { padding: 32px; }
  }

  /* Loading */
  .tl-loading-wrap {
    display: flex;
    min-height: 320px;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .tl-loading-inner { text-align: center; }
  .tl-spinner {
    margin: 0 auto 16px;
    height: 40px;
    width: 40px;
    border-radius: 9999px;
    border: 4px solid #e2e8f0;
    border-top-color: #2563eb;
    animation: tl-spin 0.7s linear infinite;
  }
  @keyframes tl-spin {
    to { transform: rotate(360deg); }
  }
  .tl-loading-text {
    font-size: 14px;
    font-weight: 500;
    color: #475569;
  }

  /* Error */
  .tl-error-wrap {
    margin: 0 auto;
    max-width: 42rem;
    border-radius: 16px;
    border: 1px solid #fecdd3;
    background: #ffffff;
    padding: 32px;
    text-align: center;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  @media (min-width: 640px) {
    .tl-error-wrap { padding: 40px; }
  }
  .tl-error-icon {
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
  .tl-error-title {
    font-size: 18px;
    font-weight: 700;
    color: #0f172a;
  }
  .tl-error-text {
    margin-top: 8px;
    font-size: 14px;
    color: #64748b;
  }
  .tl-error-btn {
    margin-top: 24px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: #0f172a;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    border: none;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .tl-error-btn:hover { background: #2563eb; }

  /* Header */
  .tl-header {
    margin-bottom: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  @media (min-width: 640px) {
    .tl-header { margin-bottom: 32px; }
  }
  @media (min-width: 1024px) {
    .tl-header {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
    }
  }
  .tl-eyebrow {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    color: #2563eb;
  }
  .tl-title {
    margin-top: 4px;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: #0f172a;
  }
  @media (min-width: 640px) {
    .tl-title { font-size: 30px; }
  }
  .tl-subtitle {
    margin-top: 6px;
    max-width: 42rem;
    font-size: 14px;
    line-height: 1.5rem;
    color: #64748b;
  }
  .tl-add-btn {
    display: inline-flex;
    width: 100%;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    background: #0f172a;
    padding: 12px 20px;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
    text-decoration: none;
    transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  }
  @media (min-width: 640px) {
    .tl-add-btn { width: auto; }
  }
  .tl-add-btn:hover {
    background: #2563eb;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  /* Summary cards */
  .tl-summary-grid {
    margin-bottom: 24px;
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr;
  }
  @media (min-width: 640px) {
    .tl-summary-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 1024px) {
    .tl-summary-grid { grid-template-columns: repeat(3, 1fr); }
  }
  .tl-summary-card {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 20px;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
    transition: box-shadow 0.2s ease, transform 0.2s ease;
  }
  .tl-summary-card:hover {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
  .tl-summary-card--span2 { grid-column: span 1; }
  @media (min-width: 640px) and (max-width: 1023px) {
    .tl-summary-card--span2 { grid-column: span 2; }
  }
  .tl-summary-decor {
    position: absolute;
    right: -32px;
    top: -32px;
    height: 112px;
    width: 112px;
    border-radius: 9999px;
  }
  .tl-summary-decor--blue { background: #eff6ff; }
  .tl-summary-decor--green { background: #ecfdf5; }
  .tl-summary-decor--rose { background: #fff1f2; }
  .tl-summary-row {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .tl-summary-left {
    display: flex;
    align-items: center;
    gap: 16px;
    min-width: 0;
  }
  .tl-summary-icon {
    display: flex;
    height: 48px;
    width: 48px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    color: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .tl-summary-icon--blue { background: #2563eb; }
  .tl-summary-icon--green { background: #059669; }
  .tl-summary-icon--rose { background: #e11d48; }
  .tl-summary-label {
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
  }
  .tl-summary-value {
    margin-top: 4px;
    font-size: 24px;
    font-weight: 700;
  }
  .tl-summary-value--dark { color: #0f172a; }
  .tl-summary-value--green { color: #059669; }
  .tl-summary-value--rose { color: #f43f5e; }
  .tl-summary-trend {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }
  .tl-summary-trend--blue { background: #eff6ff; color: #3b82f6; }
  .tl-summary-trend--green { background: #ecfdf5; color: #10b981; }
  .tl-summary-trend--rose { background: #fff1f2; color: #fb7185; }

  /* Table card */
  .tl-table-card {
    display: none;
    overflow: hidden;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  @media (min-width: 768px) {
    .tl-table-card { display: block; }
  }
  .tl-table-scroll { overflow-x: auto; }
  .tl-table {
    width: 100%;
    min-width: 900px;
    border-collapse: collapse;
  }
  .tl-table thead {
    border-bottom: 1px solid #e2e8f0;
    background: #f8fafc;
  }
  .tl-table th {
    padding: 16px 20px;
    text-align: left;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #64748b;
  }
  .tl-table th.tl-th-center { text-align: center; }
  .tl-table tbody tr {
    border-bottom: 1px solid #f1f5f9;
    transition: background 0.15s ease;
  }
  .tl-table tbody tr:last-child { border-bottom: 0; }
  .tl-table tbody tr:hover { background: rgba(248, 250, 252, 0.7); }
  .tl-table td {
    padding: 16px 20px;
    vertical-align: middle;
  }
  .tl-id-badge {
    display: inline-flex;
    border-radius: 8px;
    background: #f1f5f9;
    padding: 6px 10px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 600;
    color: #475569;
  }
  .tl-tech-cell {
    display: flex;
    min-width: 220px;
    align-items: center;
    gap: 12px;
  }
  .tl-tech-name {
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tl-tech-email-row {
    margin-top: 4px;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #64748b;
    min-width: 0;
  }
  .tl-tech-email-row span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tl-phone-cell {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    font-size: 14px;
    color: #475569;
  }
  .tl-spec-cell {
    font-size: 14px;
    font-weight: 500;
    color: #475569;
  }
  .tl-status-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-radius: 9999px;
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 600;
  }
  .tl-status-badge--active { background: #ecfdf5; color: #047857; }
  .tl-status-badge--inactive { background: #fff1f2; color: #be123c; }
  .tl-status-dot {
    height: 6px;
    width: 6px;
    border-radius: 9999px;
  }
  .tl-status-dot--active { background: #10b981; }
  .tl-status-dot--inactive { background: #f43f5e; }
  .tl-actions-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  /* Empty state */
  .tl-empty-cell { padding: 64px 20px; text-align: center; }
  .tl-empty-icon {
    margin: 0 auto;
    display: flex;
    height: 56px;
    width: 56px;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    background: #f1f5f9;
    color: #94a3b8;
  }
  .tl-empty-title {
    margin-top: 16px;
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
  }
  .tl-empty-text {
    margin-top: 4px;
    font-size: 12px;
    color: #64748b;
  }
  .tl-empty-btn {
    margin-top: 20px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-radius: 12px;
    background: #0f172a;
    padding: 10px 20px;
    font-size: 12px;
    font-weight: 600;
    color: #ffffff;
    text-decoration: none;
    transition: background 0.15s ease;
  }
  .tl-empty-btn:hover { background: #2563eb; }
  .tl-empty-card {
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 48px 20px;
    text-align: center;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }

  /* Pagination footer */
  .tl-pagination {
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-top: 1px solid #f1f5f9;
    padding: 16px 20px;
  }
  @media (min-width: 640px) {
    .tl-pagination {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }
  .tl-pagination-info {
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
  }
  .tl-pagination-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .tl-page-btn {
    display: flex;
    height: 32px;
    width: 32px;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    color: #94a3b8;
    cursor: not-allowed;
    opacity: 0.6;
  }
  .tl-page-num {
    display: flex;
    height: 32px;
    width: 32px;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: #2563eb;
    font-size: 12px;
    font-weight: 700;
    color: #ffffff;
  }

  /* Action buttons */
  .tl-action-btn {
    display: flex;
    height: 36px;
    width: 36px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, color 0.2s ease;
  }
  .tl-action-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }
  .tl-action-btn--view { background: #eff6ff; color: #2563eb; }
  .tl-action-btn--view:hover { background: #2563eb; color: #ffffff; }
  .tl-action-btn--edit { background: #fffbeb; color: #d97706; }
  .tl-action-btn--edit:hover { background: #f59e0b; color: #ffffff; }
  .tl-action-btn--delete { background: #fff1f2; color: #e11d48; }
  .tl-action-btn--delete:hover { background: #e11d48; color: #ffffff; }

  /* Avatar */
  .tl-avatar-img {
    flex-shrink: 0;
    border-radius: 9999px;
    object-fit: cover;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
    border: 2px solid #ffffff;
  }
  .tl-avatar-fallback {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    background: linear-gradient(to bottom right, #3b82f6, #4f46e5);
    font-weight: 700;
    color: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .tl-avatar--normal { height: 44px; width: 44px; }
  .tl-avatar--large { height: 64px; width: 64px; }

  /* Mobile cards */
  .tl-mobile-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  @media (min-width: 768px) {
    .tl-mobile-list { display: none; }
  }
  .tl-mobile-card {
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 16px;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }
  .tl-mobile-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }
  .tl-mobile-left {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 12px;
  }
  .tl-mobile-name {
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tl-mobile-email {
    margin-top: 4px;
    font-size: 12px;
    color: #64748b;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tl-mobile-id {
    margin-top: 8px;
    display: inline-flex;
    border-radius: 6px;
    background: #f1f5f9;
    padding: 4px 8px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 10px;
    font-weight: 600;
    color: #475569;
  }
  .tl-mobile-status {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: 6px;
    border-radius: 9999px;
    padding: 6px 10px;
    font-size: 10px;
    font-weight: 600;
  }
  .tl-mobile-info {
    margin-top: 20px;
    display: grid;
    gap: 12px;
    border-radius: 12px;
    background: #f8fafc;
    padding: 12px;
  }
  .tl-mobile-info-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #475569;
  }
  .tl-mobile-info-row span { font-weight: 500; }
  .tl-mobile-actions {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-top: 1px solid #f1f5f9;
    padding-top: 16px;
  }
  .tl-mobile-action {
    display: flex;
    flex: 1 1 0%;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    padding: 10px 12px;
    font-size: 12px;
    font-weight: 600;
    text-decoration: none;
    border: none;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .tl-mobile-action--view { background: #eff6ff; color: #2563eb; }
  .tl-mobile-action--view:hover { background: #2563eb; color: #ffffff; }
  .tl-mobile-action--edit { background: #fffbeb; color: #d97706; }
  .tl-mobile-action--edit:hover { background: #f59e0b; color: #ffffff; }
  .tl-mobile-action--delete { background: #fff1f2; color: #e11d48; }
  .tl-mobile-action--delete:hover { background: #e11d48; color: #ffffff; }
`;

export default function TechnicianList() {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // BACKEND URL
  // =====================================================

  const API_URL = "http://127.0.0.1:8003";

  // =====================================================
  // GET ALL TECHNICIANS
  // =====================================================

  useEffect(() => {
    fetch(`${API_URL}/api/technicians`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch technicians.");
        }

        return response.json();
      })
      .then((result) => {
        setTechnicians(result.data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Technician API Error:", error);

        setError("Unable to load technicians.");
        setLoading(false);
      });
  }, []);

  // =====================================================
  // GET PICTURE URL
  // =====================================================

  const getPictureUrl = (picture) => {
  if (!picture) {
    return null;
  }

  return `http://127.0.0.1:8003/storage/${picture}`;
};

  // =====================================================
  // DELETE TECHNICIAN
  // =====================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this technician?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/technicians/${id}`,
        {
          method: "DELETE",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to delete technician."
        );
      }

      // Remove from frontend immediately
      setTechnicians((currentTechnicians) =>
        currentTechnicians.filter(
          (technician) => technician.id !== id
        )
      );
    } catch (error) {
      console.error("Delete Technician Error:", error);

      alert("Unable to delete technician.");
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <main className="tl-page">
        <style>{styles}</style>

        <div className="tl-loading-wrap">
          <div className="tl-loading-inner">
            <div className="tl-spinner" />

            <p className="tl-loading-text">
              Loading technicians...
            </p>
          </div>
        </div>
      </main>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <main className="tl-page">
        <style>{styles}</style>

        <div className="tl-error-wrap">
          <div className="tl-error-icon">
            <FiUserX size={22} />
          </div>

          <h2 className="tl-error-title">
            Unable to Load Technicians
          </h2>

          <p className="tl-error-text">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="tl-error-btn"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // =====================================================
  // COUNTS
  // =====================================================

  const activeTechnicians = technicians.filter(
    (technician) => technician.status === "active"
  ).length;

  const inactiveTechnicians = technicians.filter(
    (technician) => technician.status === "inactive"
  ).length;

  // =====================================================
  // TECHNICIAN AVATAR
  // =====================================================

  const TechnicianAvatar = ({ technician, size = "normal" }) => {
    const pictureUrl = getPictureUrl(technician.picture);

    const sizeClass =
      size === "large"
        ? "tl-avatar--large"
        : "tl-avatar--normal";

    if (pictureUrl) {
      return (
        <img
          src={pictureUrl}
          alt={technician.name || "Technician"}
          className={`tl-avatar-img ${sizeClass}`}
        />
      );
    }

    return (
      <div
        className={`tl-avatar-fallback ${sizeClass}`}
      >
        {technician.name
          ? technician.name.charAt(0).toUpperCase()
          : "T"}
      </div>
    );
  };

  // =====================================================
  // ACTION BUTTON
  // =====================================================

  const ActionButton = ({
    to,
    onClick,
    icon,
    title,
    variant,
  }) => {
    const buttonClass = `tl-action-btn tl-action-btn--${variant}`;

    if (to) {
      return (
        <NavLink
          to={to}
          title={title}
          className={buttonClass}
        >
          {icon}
        </NavLink>
      );
    }

    return (
      <button
        type="button"
        onClick={onClick}
        title={title}
        className={buttonClass}
      >
        {icon}
      </button>
    );
  };

  // =====================================================
  // MAIN UI
  // =====================================================

  return (
    <main className="tl-page">
      <style>{styles}</style>

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="tl-header">

        <div>
          <p className="tl-eyebrow">
            Workforce
          </p>

          <h1 className="tl-title">
            Technicians
          </h1>

          <p className="tl-subtitle">
            Manage technicians working with Molla IPS & Solar House.
          </p>
        </div>

        <NavLink
          to="/admin/technicians/create"
          className="tl-add-btn"
        >
          <FiPlus size={17} />

          <span>Add Technician</span>
        </NavLink>

      </div>

      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="tl-summary-grid">

        {/* TOTAL */}

        <div className="tl-summary-card">

          <div className="tl-summary-decor tl-summary-decor--blue" />

          <div className="tl-summary-row">

            <div className="tl-summary-left">

              <div className="tl-summary-icon tl-summary-icon--blue">
                <FiTool size={20} />
              </div>

              <div>
                <p className="tl-summary-label">
                  Total Technicians
                </p>

                <p className="tl-summary-value tl-summary-value--dark">
                  {technicians.length}
                </p>
              </div>

            </div>

            <div className="tl-summary-trend tl-summary-trend--blue">
              <FiTrendingUp size={18} />
            </div>

          </div>
        </div>

        {/* ACTIVE */}

        <div className="tl-summary-card">

          <div className="tl-summary-decor tl-summary-decor--green" />

          <div className="tl-summary-row">

            <div className="tl-summary-left">

              <div className="tl-summary-icon tl-summary-icon--green">
                <FiUserCheck size={20} />
              </div>

              <div>
                <p className="tl-summary-label">
                  Active Technicians
                </p>

                <p className="tl-summary-value tl-summary-value--green">
                  {activeTechnicians}
                </p>
              </div>

            </div>

            <div className="tl-summary-trend tl-summary-trend--green">
              <FiTrendingUp size={18} />
            </div>

          </div>
        </div>

        {/* INACTIVE */}

        <div className="tl-summary-card tl-summary-card--span2">

          <div className="tl-summary-decor tl-summary-decor--rose" />

          <div className="tl-summary-row">

            <div className="tl-summary-left">

              <div className="tl-summary-icon tl-summary-icon--rose">
                <FiUserX size={20} />
              </div>

              <div>
                <p className="tl-summary-label">
                  Inactive Technicians
                </p>

                <p className="tl-summary-value tl-summary-value--rose">
                  {inactiveTechnicians}
                </p>
              </div>

            </div>

            <div className="tl-summary-trend tl-summary-trend--rose">
              <FiTrendingUp size={18} />
            </div>

          </div>
        </div>

      </div>

      {/* =====================================================
          DESKTOP TABLE
      ====================================================== */}

      <div className="tl-table-card">

        <div className="tl-table-scroll">

          <table className="tl-table">

            {/* TABLE HEADER */}

            <thead>

              <tr>

                <th>
                  ID
                </th>

                <th>
                  Technician
                </th>

                <th>
                  Phone
                </th>

                <th>
                  Specialization
                </th>

                <th>
                  Status
                </th>

                <th className="tl-th-center">
                  Actions
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}

            <tbody>

              {technicians.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="tl-empty-cell"
                  >

                    <div className="tl-empty-icon">
                      <FiTool size={22} />
                    </div>

                    <h3 className="tl-empty-title">
                      No Technicians Found
                    </h3>

                    <p className="tl-empty-text">
                      Add your first technician to get started.
                    </p>

                    <NavLink
                      to="/admin/technicians/create"
                      className="tl-empty-btn"
                    >
                      <FiPlus size={14} />
                      Add Technician
                    </NavLink>

                  </td>

                </tr>

              ) : (

                technicians.map((technician) => (

                  <tr
                    key={technician.id}
                  >

                    {/* ID */}

                    <td>

                      <span className="tl-id-badge">
                        TECH-
                        {String(technician.id).padStart(3, "0")}
                      </span>

                    </td>

                    {/* TECHNICIAN */}

                    <td>

                      <div className="tl-tech-cell">

                        <TechnicianAvatar technician={technician} />

                        <div style={{ minWidth: 0 }}>

                          <p className="tl-tech-name">
                            {technician.name}
                          </p>

                          <div className="tl-tech-email-row">

                            <FiMail
                              size={12}
                            />

                            <span>
                              {technician.email}
                            </span>

                          </div>

                        </div>

                      </div>

                    </td>

                    {/* PHONE */}

                    <td>

                      <div className="tl-phone-cell">

                        <FiPhone
                          size={14}
                          style={{ color: "#94a3b8" }}
                        />

                        {technician.phone || "N/A"}

                      </div>

                    </td>

                    {/* SPECIALIZATION */}

                    <td>

                      <span className="tl-spec-cell">
                        {technician.specialization || "N/A"}
                      </span>

                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={`tl-status-badge ${
                          technician.status === "active"
                            ? "tl-status-badge--active"
                            : "tl-status-badge--inactive"
                        }`}
                      >

                        <span
                          className={`tl-status-dot ${
                            technician.status === "active"
                              ? "tl-status-dot--active"
                              : "tl-status-dot--inactive"
                          }`}
                        />

                        {technician.status === "active"
                          ? "Active"
                          : "Inactive"}

                      </span>

                    </td>

                    {/* ACTIONS */}

                    <td>

                      <div className="tl-actions-cell">

                        <ActionButton
                          to={`/admin/technicians/view/${technician.id}`}
                          icon={<FiEye size={15} />}
                          title="View Technician"
                          variant="view"
                        />

                        <ActionButton
                          to={`/admin/technicians/edit/${technician.id}`}
                          icon={<FiEdit size={15} />}
                          title="Edit Technician"
                          variant="edit"
                        />

                        <ActionButton
                          onClick={() =>
                            handleDelete(technician.id)
                          }
                          icon={<FiTrash2 size={15} />}
                          title="Delete Technician"
                          variant="delete"
                        />

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

        {/* TABLE FOOTER / PAGINATION (static — no server-side pagination in the source data) */}

        {technicians.length > 0 && (
          <div className="tl-pagination">

            <p className="tl-pagination-info">
              Showing 1 to {technicians.length} of {technicians.length}{" "}
              technicians
            </p>

            <div className="tl-pagination-controls">

              <button
                type="button"
                disabled
                className="tl-page-btn"
              >
                <FiChevronLeft size={15} />
              </button>

              <span className="tl-page-num">
                1
              </span>

              <button
                type="button"
                disabled
                className="tl-page-btn"
              >
                <FiChevronRight size={15} />
              </button>

            </div>

          </div>
        )}

      </div>

      {/* =====================================================
          MOBILE CARDS
      ====================================================== */}

      <div className="tl-mobile-list">

        {technicians.length === 0 ? (

          <div className="tl-empty-card">

            <div className="tl-empty-icon">
              <FiTool size={22} />
            </div>

            <h3 className="tl-empty-title">
              No Technicians Found
            </h3>

            <p className="tl-empty-text">
              Add your first technician to get started.
            </p>

          </div>

        ) : (

          technicians.map((technician) => (

            <div
              key={technician.id}
              className="tl-mobile-card"
            >

              {/* CARD TOP */}

              <div className="tl-mobile-top">

                <div className="tl-mobile-left">

                  <TechnicianAvatar
                    technician={technician}
                    size="large"
                  />

                  <div style={{ minWidth: 0 }}>

                    <p className="tl-mobile-name">
                      {technician.name}
                    </p>

                    <p className="tl-mobile-email">
                      {technician.email}
                    </p>

                    <span className="tl-mobile-id">
                      TECH-
                      {String(technician.id).padStart(3, "0")}
                    </span>

                  </div>

                </div>

                {/* STATUS */}

                <span
                  className={`tl-mobile-status ${
                    technician.status === "active"
                      ? "tl-status-badge--active"
                      : "tl-status-badge--inactive"
                  }`}
                >

                  <span
                    className={`tl-status-dot ${
                      technician.status === "active"
                        ? "tl-status-dot--active"
                        : "tl-status-dot--inactive"
                    }`}
                  />

                  {technician.status === "active"
                    ? "Active"
                    : "Inactive"}

                </span>

              </div>

              {/* CARD INFO */}

              <div className="tl-mobile-info">

                <div className="tl-mobile-info-row">

                  <FiPhone
                    size={14}
                    style={{ color: "#94a3b8" }}
                  />

                  <span>
                    {technician.phone || "No phone number"}
                  </span>

                </div>

                <div className="tl-mobile-info-row">

                  <FiTool
                    size={14}
                    style={{ color: "#94a3b8" }}
                  />

                  <span>
                    {technician.specialization || "No specialization"}
                  </span>

                </div>

              </div>

              {/* MOBILE ACTIONS */}

              <div className="tl-mobile-actions">

                <NavLink
                  to={`/admin/technicians/view/${technician.id}`}
                  className="tl-mobile-action tl-mobile-action--view"
                >
                  <FiEye size={15} />
                  View
                </NavLink>

                <NavLink
                  to={`/admin/technicians/edit/${technician.id}`}
                  className="tl-mobile-action tl-mobile-action--edit"
                >
                  <FiEdit size={15} />
                  Edit
                </NavLink>

                <button
                  type="button"
                  onClick={() =>
                    handleDelete(technician.id)
                  }
                  className="tl-mobile-action tl-mobile-action--delete"
                >
                  <FiTrash2 size={15} />
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </main>
  );
}