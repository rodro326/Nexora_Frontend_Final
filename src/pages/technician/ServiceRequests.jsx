import React, { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

const statusConfig = {
  assigned: {
    label: "Assigned",
    bg: "#eff6ff",
    color: "#2563eb",
    border: "#bfdbfe",
  },
  processing: {
    label: "Inspection",
    bg: "#fffbeb",
    color: "#d97706",
    border: "#fde68a",
  },
  completed: {
    label: "Completed",
    bg: "#ecfdf5",
    color: "#059669",
    border: "#a7f3d0",
  },
  pending: {
    label: "Pending",
    bg: "#f8fafc",
    color: "#64748b",
    border: "#e2e8f0",
  },
  confirmed: {
    label: "Confirmed",
    bg: "#faf5ff",
    color: "#7c3aed",
    border: "#ddd6fe",
  },
  cancelled: {
    label: "Cancelled",
    bg: "#fef2f2",
    color: "#dc2626",
    border: "#fecaca",
  },
};

const getStatus = (status) => {
  return (
    statusConfig[status] || {
      label: status || "Unknown",
      bg: "#f8fafc",
      color: "#64748b",
      border: "#e2e8f0",
    }
  );
};

const formatDate = (date) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const getBookingList = (response) => {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.bookings)) return data.bookings;
  if (Array.isArray(data?.data)) return data.data;

  return [];
};

export default function ServiceRequests() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState({});
  const [notes, setNotes] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchBookings = async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await api.get("/technician/service-bookings");

      const list = getBookingList(response);

      setBookings(list);

      setNotes((prev) => {
        const next = { ...prev };

        list.forEach((booking) => {
          if (
            next[booking.id] === undefined &&
            booking.technician_notes
          ) {
            next[booking.id] = booking.technician_notes;
          }
        });

        return next;
      });
    } catch (err) {
      console.error("Service requests fetch error:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to load service requests."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleReceive = async (booking) => {
    try {
      setActionLoading((prev) => ({
        ...prev,
        [booking.id]: "receive",
      }));

      setError("");
      setSuccessMessage("");

      await api.patch(
        `/technician/service-bookings/${booking.id}/status`,
        {
          status: "processing",
        }
      );

      setSuccessMessage(
        `Service request ${
          booking.booking_number || `#${booking.id}`
        } received.`
      );

      await fetchBookings(true);
    } catch (err) {
      console.error("Receive service request error:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to receive service request."
      );
    } finally {
      setActionLoading((prev) => ({
        ...prev,
        [booking.id]: null,
      }));
    }
  };

  const handleComplete = async (booking) => {
    const technicianNotes = (
      notes[booking.id] || ""
    ).trim();

    if (!technicianNotes) {
      setError(
        "Please write inspection / repair notes before completing the service."
      );
      return;
    }

    try {
      setActionLoading((prev) => ({
        ...prev,
        [booking.id]: "complete",
      }));

      setError("");
      setSuccessMessage("");

      await api.patch(
        `/technician/service-bookings/${booking.id}/status`,
        {
          status: "completed",
          technician_notes: technicianNotes,
        }
      );

      setSuccessMessage(
        `Service request ${
          booking.booking_number || `#${booking.id}`
        } completed successfully.`
      );

      await fetchBookings(true);
    } catch (err) {
      console.error("Complete service request error:", err);

      setError(
        err?.response?.data?.message ||
          "Failed to complete service request."
      );
    } finally {
      setActionLoading((prev) => ({
        ...prev,
        [booking.id]: null,
      }));
    }
  };

  const updateNotes = (id, value) => {
    setNotes((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const filteredBookings = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) {
      return bookings;
    }

    return bookings.filter((booking) => {
      const customer =
        booking.customer || booking.user || {};

      const bookingNumber = String(
        booking.booking_number || ""
      ).toLowerCase();

      const customerName = String(
        customer.name ||
          booking.customer_name ||
          ""
      ).toLowerCase();

      const phone = String(
        customer.phone ||
          booking.customer_phone ||
          booking.phone ||
          ""
      ).toLowerCase();

      const address = String(
        booking.address ||
          booking.service_address ||
          booking.customer_address ||
          ""
      ).toLowerCase();

      const serviceType = String(
        booking.service_type ||
          booking.service_name ||
          booking.service?.name ||
          ""
      ).toLowerCase();

      const problem = String(
        booking.problem_description ||
          booking.problem ||
          booking.description ||
          ""
      ).toLowerCase();

      return (
        bookingNumber.includes(term) ||
        customerName.includes(term) ||
        phone.includes(term) ||
        address.includes(term) ||
        serviceType.includes(term) ||
        problem.includes(term)
      );
    });
  }, [bookings, searchTerm]);

  if (loading) {
    return (
      <>
        <style>{`
          .sr-loading-page {
            min-height: 100vh;
            background: #f8fafc;
            padding: 32px;
          }

          .sr-loading-header {
            height: 32px;
            width: 260px;
            background: #e2e8f0;
            border-radius: 8px;
            margin-bottom: 24px;
            animation: srPulse 1.5s infinite;
          }

          .sr-loading-card {
            height: 300px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 16px;
            margin-bottom: 18px;
            animation: srPulse 1.5s infinite;
          }

          @keyframes srPulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.55;
            }
          }

          @media (max-width: 768px) {
            .sr-loading-page {
              padding: 18px;
            }
          }
        `}</style>

        <div className="sr-loading-page">
          <div className="sr-loading-header"></div>

          <div className="sr-loading-card"></div>
          <div className="sr-loading-card"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .sr-page {
          min-height: 100vh;
          background: #f8fafc;
          padding: 28px 32px 40px;
        }

        .sr-container {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
        }

        /* =========================
           HEADER
        ========================= */

        .sr-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 20px;
        }

        .sr-title-area {
          min-width: 0;
        }

        .sr-title {
          margin: 0;
          color: #1e293b;
          font-size: 26px;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .sr-subtitle {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.5;
        }

        .sr-refresh-btn {
          flex-shrink: 0;
          height: 40px;
          padding: 0 15px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #ffffff;
          color: #334155;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .sr-refresh-btn:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .sr-refresh-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .sr-refresh-icon {
          font-size: 16px;
          line-height: 1;
        }

        .sr-spin {
          animation: srRotate 0.8s linear infinite;
        }

        @keyframes srRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        /* =========================
           SEARCH
        ========================= */

        .sr-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 18px;
        }

        .sr-search {
          width: 100%;
          max-width: 430px;
          position: relative;
        }

        .sr-search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
          font-size: 16px;
        }

        .sr-search-input {
          width: 100%;
          height: 42px;
          padding: 0 40px 0 40px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #ffffff;
          color: #334155;
          font-size: 13px;
          outline: none;
          transition: all 0.2s ease;
        }

        .sr-search-input::placeholder {
          color: #94a3b8;
        }

        .sr-search-input:focus {
          border-color: #93c5fd;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08);
        }

        .sr-search-clear {
          position: absolute;
          right: 11px;
          top: 50%;
          transform: translateY(-50%);
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-size: 18px;
          cursor: pointer;
          border-radius: 6px;
        }

        .sr-search-clear:hover {
          background: #f1f5f9;
          color: #475569;
        }

        .sr-count {
          flex-shrink: 0;
          color: #64748b;
          font-size: 13px;
          font-weight: 600;
        }

        /* =========================
           ALERTS
        ========================= */

        .sr-alert {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 14px;
          margin-bottom: 16px;
          border-radius: 10px;
          font-size: 13px;
          line-height: 1.5;
        }

        .sr-success {
          background: #ecfdf5;
          border: 1px solid #bbf7d0;
          color: #15803d;
        }

        .sr-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
        }

        .sr-alert-close {
          flex-shrink: 0;
          border: none;
          background: transparent;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          line-height: 1;
        }

        /* =========================
           LIST
        ========================= */

        .sr-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        /* =========================
           CARD
        ========================= */

        .sr-card {
          width: 100%;
          background: #ffffff;
          border: 1px solid #dfe7f1;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.035);
          transition:
            box-shadow 0.2s ease,
            border-color 0.2s ease;
        }

        .sr-card:hover {
          border-color: #d5deea;
          box-shadow: 0 5px 18px rgba(15, 23, 42, 0.055);
        }

        /* Card top */

        .sr-card-top {
          min-height: 76px;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          border-bottom: 1px solid #edf2f7;
        }

        .sr-card-title-group {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .sr-number {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: #eff6ff;
          border: 1px solid #dbeafe;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
        }

        .sr-icon {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 16px;
        }

        .sr-heading-content {
          min-width: 0;
        }

        .sr-booking-title {
          margin: 0;
          color: #1e293b;
          font-size: 15px;
          line-height: 1.35;
          font-weight: 800;
          word-break: break-word;
        }

        .sr-booking-id {
          margin: 3px 0 0;
          color: #94a3b8;
          font-size: 11px;
          line-height: 1.3;
        }

        .sr-card-top-right {
          flex-shrink: 0;
          text-align: right;
        }

        .sr-fee-label {
          margin: 0 0 3px;
          color: #94a3b8;
          font-size: 10px;
          font-weight: 600;
        }

        .sr-fee {
          margin: 0;
          color: #1e293b;
          font-size: 17px;
          line-height: 1.2;
          font-weight: 800;
        }

        /* Status */

        .sr-status {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 4px 9px;
          border-radius: 999px;
          border: 1px solid transparent;
          font-size: 10px;
          line-height: 1;
          font-weight: 800;
          white-space: nowrap;
        }

        /* Card body */

        .sr-card-body {
          padding: 14px 18px 16px;
        }

        /* Main info row */

        .sr-info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1.25fr;
          gap: 18px;
          padding-bottom: 13px;
          border-bottom: 1px solid #edf2f7;
        }

        .sr-info-item {
          min-width: 0;
        }

        .sr-label {
          margin: 0;
          color: #94a3b8;
          font-size: 9px;
          line-height: 1.2;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .sr-value {
          margin: 5px 0 0;
          color: #334155;
          font-size: 12px;
          line-height: 1.4;
          font-weight: 700;
          word-break: break-word;
        }

        .sr-value.normal {
          font-weight: 500;
        }

        /* Service details */

        .sr-details-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 13px 0 8px;
        }

        .sr-details-title {
          margin: 0;
          color: #94a3b8;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .sr-service-type {
          flex-shrink: 0;
          padding: 5px 9px;
          border: 1px solid #e2e8f0;
          border-radius: 7px;
          background: #f8fafc;
          color: #475569;
          font-size: 10px;
          line-height: 1;
          font-weight: 700;
        }

        .sr-problem {
          padding: 10px 12px;
          background: #f8fafc;
          border: 1px solid #edf2f7;
          border-radius: 9px;
        }

        .sr-problem-text {
          margin: 4px 0 0;
          color: #475569;
          font-size: 12px;
          line-height: 1.5;
          word-break: break-word;
        }

        /* Payment row */

        .sr-payment-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 11px 0;
          margin-top: 12px;
          border-top: 1px solid #edf2f7;
          border-bottom: 1px solid #edf2f7;
        }

        .sr-payment-right {
          text-align: right;
        }

        .sr-paid {
          color: #16a34a;
        }

        .sr-pending {
          color: #d97706;
        }

        /* Buttons */

        .sr-primary-btn,
        .sr-complete-btn {
          width: 100%;
          height: 40px;
          border: none;
          border-radius: 9px;
          color: #ffffff;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .sr-primary-btn {
          background: #2563eb;
        }

        .sr-primary-btn:hover {
          background: #1d4ed8;
        }

        .sr-complete-btn {
          background: #16a34a;
        }

        .sr-complete-btn:hover {
          background: #15803d;
        }

        .sr-primary-btn:disabled,
        .sr-complete-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Processing */

        .sr-processing-box {
          padding: 10px 12px;
          margin-top: 12px;
          border: 1px solid #fde68a;
          border-radius: 9px;
          background: #fffbeb;
        }

        .sr-processing-title {
          margin: 0;
          color: #92400e;
          font-size: 12px;
          font-weight: 800;
        }

        .sr-processing-text {
          margin: 3px 0 0;
          color: #b45309;
          font-size: 11px;
          line-height: 1.45;
        }

        .sr-notes-area {
          margin-top: 12px;
        }

        .sr-notes-label {
          display: block;
          margin-bottom: 6px;
          color: #475569;
          font-size: 11px;
          font-weight: 800;
        }

        .sr-textarea {
          width: 100%;
          min-height: 82px;
          padding: 10px 11px;
          resize: vertical;
          border: 1px solid #dbe2ea;
          border-radius: 9px;
          background: #ffffff;
          color: #334155;
          font-size: 12px;
          line-height: 1.5;
          outline: none;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .sr-textarea::placeholder {
          color: #a1aab8;
        }

        .sr-textarea:focus {
          border-color: #93c5fd;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08);
        }

        .sr-char-count {
          display: flex;
          justify-content: flex-end;
          margin-top: 3px;
          color: #94a3b8;
          font-size: 10px;
        }

        .sr-complete-btn {
          margin-top: 10px;
        }

        /* Completed */

        .sr-completed-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 10px 12px;
          margin-top: 12px;
          border: 1px solid #bbf7d0;
          border-radius: 9px;
          background: #f0fdf4;
        }

        .sr-completed-left {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .sr-check {
          flex-shrink: 0;
          width: 26px;
          height: 26px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #dcfce7;
          color: #16a34a;
          font-size: 13px;
          font-weight: 900;
        }

        .sr-completed-title {
          margin: 0;
          color: #166534;
          font-size: 12px;
          font-weight: 800;
        }

        .sr-completed-text {
          margin: 2px 0 0;
          color: #15803d;
          font-size: 10px;
          line-height: 1.4;
        }

        .sr-paid-badge {
          flex-shrink: 0;
          padding: 5px 9px;
          border-radius: 999px;
          background: #dcfce7;
          color: #15803d;
          font-size: 9px;
          font-weight: 900;
        }

        .sr-notes-box {
          margin-top: 9px;
          padding: 10px 12px;
          border: 1px solid #edf2f7;
          border-radius: 9px;
          background: #f8fafc;
        }

        .sr-notes-text {
          margin: 4px 0 0;
          color: #475569;
          font-size: 11px;
          line-height: 1.5;
          white-space: pre-wrap;
          word-break: break-word;
        }

        /* Other statuses */

        .sr-other-status {
          padding: 10px 12px;
          margin-top: 12px;
          border: 1px solid #edf2f7;
          border-radius: 9px;
          background: #f8fafc;
          color: #64748b;
          font-size: 11px;
        }

        /* Empty */

        .sr-empty {
          padding: 60px 20px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 15px;
          text-align: center;
        }

        .sr-empty-icon {
          font-size: 34px;
          margin-bottom: 10px;
        }

        .sr-empty-title {
          margin: 0;
          color: #334155;
          font-size: 16px;
          font-weight: 800;
        }

        .sr-empty-text {
          margin: 5px 0 0;
          color: #94a3b8;
          font-size: 12px;
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 1000px) {
          .sr-page {
            padding: 24px;
          }

          .sr-info-grid {
            grid-template-columns: 1fr 1fr;
            row-gap: 13px;
          }
        }

        @media (max-width: 700px) {
          .sr-page {
            padding: 18px 14px 30px;
          }

          .sr-header {
            align-items: flex-start;
          }

          .sr-title {
            font-size: 22px;
          }

          .sr-subtitle {
            font-size: 12px;
          }

          .sr-refresh-btn {
            height: 38px;
            padding: 0 12px;
          }

          .sr-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .sr-search {
            max-width: none;
          }

          .sr-count {
            text-align: right;
          }

          .sr-card-top {
            align-items: flex-start;
            padding: 13px 14px;
          }

          .sr-card-title-group {
            gap: 8px;
          }

          .sr-number,
          .sr-icon {
            width: 31px;
            height: 31px;
          }

          .sr-booking-title {
            font-size: 13px;
          }

          .sr-card-top-right {
            display: none;
          }

          .sr-card-body {
            padding: 13px 14px 14px;
          }

          .sr-info-grid {
            grid-template-columns: 1fr 1fr;
            gap: 12px;
          }

          .sr-payment-row {
            align-items: flex-start;
          }
        }

        @media (max-width: 480px) {
          .sr-page {
            padding: 14px 10px 24px;
          }

          .sr-header {
            flex-direction: column;
            gap: 10px;
          }

          .sr-refresh-btn {
            width: 100%;
          }

          .sr-card-top {
            padding: 12px;
          }

          .sr-card-body {
            padding: 12px;
          }

          .sr-info-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .sr-details-head {
            align-items: flex-start;
          }

          .sr-service-type {
            font-size: 9px;
          }

          .sr-payment-row {
            flex-direction: column;
            gap: 8px;
          }

          .sr-payment-right {
            text-align: left;
          }

          .sr-completed-box {
            align-items: flex-start;
          }
        }
      `}</style>

      <div className="sr-page">
        <div className="sr-container">

          {/* =========================
              HEADER
          ========================= */}

          <div className="sr-header">
            <div className="sr-title-area">
              <h1 className="sr-title">
                Service Requests
              </h1>

              <p className="sr-subtitle">
                Manage assigned service requests and complete customer visits.
              </p>
            </div>

            <button
              type="button"
              className="sr-refresh-btn"
              onClick={() => fetchBookings(true)}
              disabled={refreshing}
            >
              <span
                className={`sr-refresh-icon ${
                  refreshing ? "sr-spin" : ""
                }`}
              >
                ↻
              </span>

              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>

          {/* =========================
              SEARCH
          ========================= */}

          <div className="sr-toolbar">
            <div className="sr-search">
              <span className="sr-search-icon">
                🔍
              </span>

              <input
                type="text"
                className="sr-search-input"
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                placeholder="Search by request, customer, phone, address..."
              />

              {searchTerm && (
                <button
                  type="button"
                  className="sr-search-clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="sr-count">
              {filteredBookings.length}{" "}
              {filteredBookings.length === 1
                ? "Request"
                : "Requests"}
            </div>
          </div>

          {/* =========================
              SUCCESS
          ========================= */}

          {successMessage && (
            <div className="sr-alert sr-success">
              <span>{successMessage}</span>

              <button
                type="button"
                className="sr-alert-close"
                onClick={() =>
                  setSuccessMessage("")
                }
              >
                ×
              </button>
            </div>
          )}

          {/* =========================
              ERROR
          ========================= */}

          {error && (
            <div className="sr-alert sr-error">
              <span>{error}</span>

              <button
                type="button"
                className="sr-alert-close"
                onClick={() => setError("")}
              >
                ×
              </button>
            </div>
          )}

          {/* =========================
              EMPTY
          ========================= */}

          {filteredBookings.length === 0 ? (
            <div className="sr-empty">
              <div className="sr-empty-icon">
                🛠️
              </div>

              <h2 className="sr-empty-title">
                {searchTerm
                  ? "No matching requests"
                  : "No Service Requests"}
              </h2>

              <p className="sr-empty-text">
                {searchTerm
                  ? "Try a different search keyword."
                  : "You don't have any assigned service requests right now."}
              </p>
            </div>
          ) : (
            /* =========================
               SERIAL-WISE LIST
            ========================= */

            <div className="sr-list">
              {filteredBookings.map(
                (booking, index) => {
                  const status = getStatus(
                    booking.booking_status
                  );

                  const currentAction =
                    actionLoading[booking.id];

                  const customer =
                    booking.customer ||
                    booking.user ||
                    {};

                  const technicianNotes =
                    notes[booking.id] ||
                    booking.technician_notes ||
                    "";

                  return (
                    <div
                      key={booking.id}
                      className="sr-card"
                    >
                      {/* =========================
                          CARD HEADER
                      ========================= */}

                      <div className="sr-card-top">
                        <div className="sr-card-title-group">

                          {/* Serial */}
                          <div className="sr-number">
                            {String(index + 1).padStart(
                              2,
                              "0"
                            )}
                          </div>

                          {/* Icon */}
                          <div className="sr-icon">
                            ⚡
                          </div>

                          <div className="sr-heading-content">
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "7px",
                                flexWrap: "wrap",
                              }}
                            >
                              <h2 className="sr-booking-title">
                                {booking.booking_number ||
                                  `SR-${booking.id}`}
                              </h2>

                              <span
                                className="sr-status"
                                style={{
                                  backgroundColor:
                                    status.bg,
                                  color:
                                    status.color,
                                  borderColor:
                                    status.border,
                                }}
                              >
                                {status.label}
                              </span>
                            </div>

                            <p className="sr-booking-id">
                              Service Request ID: #
                              {booking.id}
                            </p>
                          </div>
                        </div>

                        <div className="sr-card-top-right">
                          <p className="sr-fee-label">
                            Service Fee
                          </p>

                          <p className="sr-fee">
                            ৳
                            {Number(
                              booking.service_fee ??
                                booking.fee ??
                                0
                            ).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {/* =========================
                          CARD BODY
                      ========================= */}

                      <div className="sr-card-body">

                        {/* Info */}
                        <div className="sr-info-grid">

                          <div className="sr-info-item">
                            <p className="sr-label">
                              Customer
                            </p>

                            <p className="sr-value">
                              {customer.name ||
                                booking.customer_name ||
                                "N/A"}
                            </p>
                          </div>

                          <div className="sr-info-item">
                            <p className="sr-label">
                              Phone
                            </p>

                            <p className="sr-value">
                              {customer.phone ||
                                booking.customer_phone ||
                                booking.phone ||
                                "N/A"}
                            </p>
                          </div>

                          <div className="sr-info-item">
                            <p className="sr-label">
                              Created
                            </p>

                            <p className="sr-value normal">
                              {formatDate(
                                booking.created_at
                              )}
                            </p>
                          </div>

                          <div className="sr-info-item">
                            <p className="sr-label">
                              Service Address
                            </p>

                            <p className="sr-value">
                              {booking.address ||
                                booking.service_address ||
                                booking.customer_address ||
                                "N/A"}
                            </p>
                          </div>

                        </div>

                        {/* Service Details */}
                        <div className="sr-details-head">
                          <p className="sr-details-title">
                            Service Details
                          </p>

                          <span className="sr-service-type">
                            {booking.service_type ||
                              booking.service_name ||
                              booking.service?.name ||
                              "Mobile Service"}
                          </span>
                        </div>

                        {/* Problem */}
                        <div className="sr-problem">
                          <p className="sr-label">
                            Customer Problem
                          </p>

                          <p className="sr-problem-text">
                            {booking.problem_description ||
                              booking.problem ||
                              booking.description ||
                              "No problem description provided."}
                          </p>
                        </div>

                        {/* Payment */}
                        <div className="sr-payment-row">

                          <div>
                            <p className="sr-label">
                              Payment Status
                            </p>

                            <p
                              className={`sr-value ${
                                booking.payment_status ===
                                "paid"
                                  ? "sr-paid"
                                  : "sr-pending"
                              }`}
                            >
                              {booking.payment_status ===
                              "paid"
                                ? "Paid"
                                : booking.payment_status ||
                                  "Pending"}
                            </p>
                          </div>

                          <div className="sr-payment-right">
                            <p className="sr-label">
                              Booking Status
                            </p>

                            <p className="sr-value">
                              {status.label}
                            </p>
                          </div>

                        </div>

                        {/* =========================
                            ASSIGNED
                        ========================= */}

                        {booking.booking_status ===
                          "assigned" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleReceive(
                                booking
                              )
                            }
                            disabled={
                              currentAction ===
                              "receive"
                            }
                            className="sr-primary-btn"
                            style={{
                              marginTop: "12px",
                            }}
                          >
                            {currentAction ===
                            "receive"
                              ? "Receiving..."
                              : "Receive Request"}
                          </button>
                        )}

                        {/* =========================
                            PROCESSING
                        ========================= */}

                        {booking.booking_status ===
                          "processing" && (
                          <>
                            <div className="sr-processing-box">
                              <p className="sr-processing-title">
                                🔧 Inspection in Progress
                              </p>

                              <p className="sr-processing-text">
                                Inspect the Mobile, repair
                                the problem, then write
                                your work notes below.
                              </p>
                            </div>

                            <div className="sr-notes-area">
                              <label className="sr-notes-label">
                                Inspection / Repair Notes
                              </label>

                              <textarea
                                value={
                                  technicianNotes
                                }
                                onChange={(e) =>
                                  updateNotes(
                                    booking.id,
                                    e.target.value
                                  )
                                }
                                rows={3}
                                maxLength={3000}
                                placeholder="Example: Battery terminal was loose. Cleaned the terminal, tightened the connection and tested the Mobile successfully."
                                className="sr-textarea"
                              />

                              <div className="sr-char-count">
                                {
                                  technicianNotes.length
                                }
                                /3000
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                handleComplete(
                                  booking
                                )
                              }
                              disabled={
                                currentAction ===
                                "complete"
                              }
                              className="sr-complete-btn"
                            >
                              {currentAction ===
                              "complete"
                                ? "Completing..."
                                : "Complete Service"}
                            </button>
                          </>
                        )}

                        {/* =========================
                            COMPLETED
                        ========================= */}

                        {booking.booking_status ===
                          "completed" && (
                          <>
                            <div className="sr-completed-box">

                              <div className="sr-completed-left">
                                <div className="sr-check">
                                  ✓
                                </div>

                                <div>
                                  <p className="sr-completed-title">
                                    Service Completed
                                  </p>

                                  <p className="sr-completed-text">
                                    This service request
                                    has been successfully
                                    completed.
                                  </p>
                                </div>
                              </div>

                              <span className="sr-paid-badge">
                                {booking.payment_status ===
                                "paid"
                                  ? "PAID"
                                  : booking.payment_status ||
                                    "PAID"}
                              </span>
                            </div>

                            {(booking.technician_notes ||
                              technicianNotes) && (
                              <div className="sr-notes-box">
                                <p className="sr-label">
                                  Technician Notes
                                </p>

                                <p className="sr-notes-text">
                                  {booking.technician_notes ||
                                    technicianNotes}
                                </p>
                              </div>
                            )}
                          </>
                        )}

                        {/* =========================
                            OTHER STATUS
                        ========================= */}

                        {![
                          "assigned",
                          "processing",
                          "completed",
                        ].includes(
                          booking.booking_status
                        ) && (
                          <div className="sr-other-status">
                            Current status:{" "}
                            <strong>
                              {status.label}
                            </strong>
                          </div>
                        )}

                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}