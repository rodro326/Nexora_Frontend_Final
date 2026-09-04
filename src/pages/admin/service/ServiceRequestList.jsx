import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Eye,
  X,
  UserRound,
  Wrench,
} from "lucide-react";
import api from "../../../services/api";

export default function ServiceRequestList() {
  const [bookings, setBookings] = useState([]);
  const [technicians, setTechnicians] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [assignLoading, setAssignLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedBooking, setSelectedBooking] = useState(null);

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);

  const [newStatus, setNewStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  const [selectedTechnicianId, setSelectedTechnicianId] =
    useState("");

  const [notification, setNotification] = useState({
    show: false,
    type: "",
    title: "",
    message: "",
  });

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "assigned", label: "Assigned" },
    { value: "processing", label: "Processing" },
    { value: "on_the_way", label: "On The Way" },
    { value: "working", label: "Working" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ];

  const showNotification = (type, title, message) => {
    setNotification({
      show: true,
      type,
      title,
      message,
    });

    setTimeout(() => {
      setNotification((prev) => ({
        ...prev,
        show: false,
      }));
    }, 3000);
  };

  const fetchBookings = async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const response = await api.get("/admin/service-bookings");

      setBookings(response?.data?.bookings || []);
    } catch (error) {
      console.error(
        "Failed to fetch service bookings:",
        error
      );

      showNotification(
        "error",
        "Failed",
        error?.response?.data?.message ||
          "Failed to load service requests."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const fetchTechnicians = async () => {
    try {
      const response = await api.get("/technicians");

      const data = response?.data;

      if (Array.isArray(data)) {
        setTechnicians(data);
      } else if (Array.isArray(data?.technicians)) {
        setTechnicians(data.technicians);
      } else if (Array.isArray(data?.data)) {
        setTechnicians(data.data);
      } else {
        setTechnicians([]);
      }
    } catch (error) {
      console.error(
        "Failed to fetch technicians:",
        error
      );

      showNotification(
        "error",
        "Failed",
        error?.response?.data?.message ||
          "Failed to load technicians."
      );
    }
  };

  useEffect(() => {
    fetchBookings();
    fetchTechnicians();
  }, []);

  const filteredBookings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === "all" ||
        booking?.booking_status === statusFilter;

      if (!matchesStatus) {
        return false;
      }

      if (!query) {
        return true;
      }

      const customerName =
        booking?.customer?.name ||
        booking?.customer?.full_name ||
        "";

      const customerEmail =
        booking?.customer?.email || "";

      const technicianName =
        booking?.technician?.name ||
        booking?.technician?.full_name ||
        "";

      const searchableText = [
        booking?.booking_number,
        booking?.service_type,
        booking?.phone,
        booking?.address,
        booking?.problem_description,
        customerName,
        customerEmail,
        technicianName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [bookings, search, statusFilter]);

  const formatStatus = (status) => {
    if (!status) {
      return "Unknown";
    }

    return status
      .split("_")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1)
      )
      .join(" ");
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "status pending";

      case "confirmed":
        return "status confirmed";

      case "assigned":
        return "status assigned";

      case "processing":
        return "status processing";

      case "on_the_way":
        return "status on-the-way";

      case "working":
        return "status working";

      case "completed":
        return "status completed";

      case "cancelled":
        return "status cancelled";

      default:
        return "status";
    }
  };

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    try {
      return new Date(date).toLocaleDateString(
        "en-US",
        {
          year: "numeric",
          month: "short",
          day: "numeric",
        }
      );
    } catch {
      return "-";
    }
  };

  const openDetails = (booking) => {
    setSelectedBooking(booking);
  };

  const closeDetails = () => {
    setSelectedBooking(null);
  };

  const openAssignModal = (booking) => {
    setSelectedBooking(booking);

    setSelectedTechnicianId(
      booking?.technician_id
        ? String(booking.technician_id)
        : booking?.technician?.id
        ? String(booking.technician.id)
        : ""
    );

    setShowAssignModal(true);
  };

  const closeAssignModal = () => {
    if (assignLoading) {
      return;
    }

    setShowAssignModal(false);
    setSelectedTechnicianId("");
  };

  const handleAssignTechnician = async () => {
    if (!selectedBooking) {
      return;
    }

    if (!selectedTechnicianId) {
      showNotification(
        "error",
        "Technician Required",
        "Please select a technician."
      );
      return;
    }

    try {
      setAssignLoading(true);

      const response = await api.patch(
        `/admin/service-bookings/${selectedBooking.id}/assign-technician`,
        {
          technician_id: Number(
            selectedTechnicianId
          ),
        }
      );

      const updatedBooking =
        response?.data?.booking;

      if (updatedBooking) {
        setBookings((prev) =>
          prev.map((booking) =>
            booking.id === updatedBooking.id
              ? updatedBooking
              : booking
          )
        );

        setSelectedBooking(updatedBooking);
      } else {
        await fetchBookings();
      }

      setShowAssignModal(false);
      setSelectedTechnicianId("");

      showNotification(
        "success",
        "Technician Assigned",
        "Technician has been assigned successfully."
      );
    } catch (error) {
      console.error(
        "Failed to assign technician:",
        error
      );

      showNotification(
        "error",
        "Assignment Failed",
        error?.response?.data?.message ||
          "Failed to assign technician."
      );
    } finally {
      setAssignLoading(false);
    }
  };

  const openStatusModal = (booking) => {
    setSelectedBooking(booking);
    setNewStatus(
      booking?.booking_status || ""
    );
    setAdminNotes(
      booking?.admin_notes || ""
    );
    setShowStatusModal(true);
  };

  const closeStatusModal = () => {
    if (statusLoading) {
      return;
    }

    setShowStatusModal(false);
    setNewStatus("");
    setAdminNotes("");
  };

  const handleUpdateStatus = async () => {
    if (!selectedBooking || !newStatus) {
      return;
    }

    try {
      setStatusLoading(true);

      const response = await api.patch(
        `/admin/service-bookings/${selectedBooking.id}/status`,
        {
          status: newStatus,
          admin_notes:
            adminNotes.trim() || null,
        }
      );

      const updatedBooking =
        response?.data?.booking;

      if (updatedBooking) {
        setBookings((prev) =>
          prev.map((booking) =>
            booking.id === updatedBooking.id
              ? updatedBooking
              : booking
          )
        );

        setSelectedBooking(updatedBooking);
      } else {
        await fetchBookings();
      }

      closeStatusModal();

      showNotification(
        "success",
        "Status Updated",
        "Service request status updated successfully."
      );
    } catch (error) {
      console.error(
        "Failed to update service booking status:",
        error
      );

      showNotification(
        "error",
        "Update Failed",
        error?.response?.data?.message ||
          "Failed to update status."
      );
    } finally {
      setStatusLoading(false);
    }
  };

  return (
    <div className="service-request-page">
      <style>{`
        .service-request-page {
          padding: 24px;
          min-height: 100vh;
          background: #f8fafc;
          color: #0f172a;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .page-title {
          margin: 0;
          font-size: 28px;
          font-weight: 700;
        }

        .page-subtitle {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 14px;
        }

        .refresh-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid #e2e8f0;
          background: #fff;
          color: #0f172a;
          padding: 10px 14px;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 600;
        }

        .refresh-btn:hover {
          background: #f8fafc;
        }

        .refresh-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .toolbar {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 16px;
          display: flex;
          gap: 12px;
          margin-bottom: 18px;
        }

        .search-box {
          flex: 1;
          position: relative;
        }

        .search-box svg {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .search-input,
        .filter-select {
          width: 100%;
          height: 42px;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          background: #fff;
          outline: none;
          font-size: 14px;
          box-sizing: border-box;
        }

        .search-input {
          padding: 0 14px 0 40px;
        }

        .filter-select {
          width: 190px;
          padding: 0 12px;
        }

        .search-input:focus,
        .filter-select:focus,
        .assign-select:focus,
        .status-select:focus,
        .notes-input:focus {
          border-color: #94a3b8;
        }

        .table-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
        }

        .table-wrap {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          background: #f8fafc;
          color: #64748b;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          font-weight: 700;
          padding: 13px 16px;
          text-align: left;
          border-bottom: 1px solid #e2e8f0;
          white-space: nowrap;
        }

        td {
          padding: 15px 16px;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: middle;
          font-size: 14px;
        }

        tr:last-child td {
          border-bottom: none;
        }

        .booking-number {
          font-weight: 700;
          color: #0f172a;
        }

        .customer-name {
          font-weight: 600;
        }

        .muted {
          color: #64748b;
          font-size: 12px;
          margin-top: 3px;
        }

        .service-name {
          font-weight: 600;
          text-transform: capitalize;
        }

        .fee {
          font-weight: 700;
        }

        .technician-cell {
          min-width: 150px;
        }

        .technician-name {
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 600;
        }

        .not-assigned {
          color: #94a3b8;
          font-size: 13px;
        }

        .status {
          display: inline-flex;
          align-items: center;
          padding: 5px 9px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 700;
          white-space: nowrap;
          background: #f1f5f9;
          color: #475569;
        }

        .status.pending {
          background: #fef3c7;
          color: #92400e;
        }

        .status.confirmed {
          background: #dbeafe;
          color: #1d4ed8;
        }

        .status.assigned {
          background: #ede9fe;
          color: #6d28d9;
        }

        .status.processing,
        .status.working {
          background: #e0f2fe;
          color: #0369a1;
        }

        .status.on-the-way {
          background: #cffafe;
          color: #0e7490;
        }

        .status.completed {
          background: #dcfce7;
          color: #166534;
        }

        .status.cancelled {
          background: #fee2e2;
          color: #991b1b;
        }

        .actions {
          display: flex;
          align-items: center;
          gap: 7px;
          flex-wrap: wrap;
        }

        .action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          height: 34px;
          padding: 0 10px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          background: #fff;
          color: #334155;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .action-btn:hover {
          background: #f8fafc;
        }

        .action-btn.assign {
          border-color: #cbd5e1;
          color: #1e293b;
        }

        .action-btn.status-btn {
          color: #475569;
        }

        .empty-state {
          padding: 50px 20px;
          text-align: center;
          color: #64748b;
        }

        .loading-state {
          padding: 50px 20px;
          text-align: center;
          color: #64748b;
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 1000;
        }

        .modal {
          width: min(720px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 25px 60px rgba(15, 23, 42, 0.25);
        }

        .modal.small {
          width: min(480px, 100%);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 20px;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
        }

        .close-btn {
          width: 34px;
          height: 34px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: #f8fafc;
          color: #475569;
          border-radius: 8px;
          cursor: pointer;
        }

        .close-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .modal-body {
          padding: 20px;
        }

        .detail-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .detail-item {
          padding: 13px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #f8fafc;
        }

        .detail-label {
          font-size: 11px;
          color: #64748b;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .detail-value {
          font-size: 14px;
          font-weight: 600;
          word-break: break-word;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .modal-footer {
          padding: 16px 20px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }

        .primary-btn,
        .secondary-btn {
          min-height: 40px;
          padding: 0 15px;
          border-radius: 9px;
          cursor: pointer;
          font-weight: 600;
          border: 1px solid #e2e8f0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .primary-btn {
          background: #0f172a;
          color: #fff;
          border-color: #0f172a;
        }

        .secondary-btn {
          background: #fff;
          color: #334155;
        }

        .primary-btn:disabled,
        .secondary-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .form-group {
          margin-bottom: 18px;
        }

        .form-label {
          display: block;
          margin-bottom: 7px;
          font-size: 13px;
          font-weight: 700;
          color: #334155;
        }

        .assign-select,
        .status-select,
        .notes-input {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          outline: none;
          background: #fff;
          font-size: 14px;
        }

        .assign-select,
        .status-select {
          height: 42px;
          padding: 0 12px;
        }

        .notes-input {
          min-height: 100px;
          padding: 12px;
          resize: vertical;
          font-family: inherit;
        }

        .current-technician {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          margin-bottom: 15px;
        }

        .notification {
          position: fixed;
          top: 22px;
          right: 22px;
          z-index: 2000;
          width: min(380px, calc(100vw - 44px));
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 14px 16px;
          box-shadow: 0 15px 40px rgba(15, 23, 42, 0.15);
        }

        .notification.success {
          border-left: 4px solid #16a34a;
        }

        .notification.error {
          border-left: 4px solid #dc2626;
        }

        .notification-title {
          font-weight: 700;
          margin-bottom: 3px;
        }

        .notification-message {
          color: #64748b;
          font-size: 13px;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 768px) {
          .service-request-page {
            padding: 16px;
          }

          .page-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .toolbar {
            flex-direction: column;
          }

          .filter-select {
            width: 100%;
          }

          .detail-grid {
            grid-template-columns: 1fr;
          }

          .full-width {
            grid-column: auto;
          }

          .modal-footer {
            flex-wrap: wrap;
          }
        }
      `}</style>

      {/* Notification */}
      {notification.show && (
        <div
          className={`notification ${
            notification.type === "success"
              ? "success"
              : "error"
          }`}
        >
          <div className="notification-title">
            {notification.title}
          </div>

          <div className="notification-message">
            {notification.message}
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Service Requests
          </h1>

          <p className="page-subtitle">
            Manage customer service requests and
            technician assignments.
          </p>
        </div>

        <button
          type="button"
          className="refresh-btn"
          onClick={() => {
            fetchBookings(true);
            fetchTechnicians();
          }}
          disabled={refreshing}
        >
          <RefreshCw
            size={16}
            className={
              refreshing ? "spin" : ""
            }
          />

          {refreshing
            ? "Refreshing..."
            : "Refresh"}
        </button>
      </div>

      {/* Search + Filter */}
      <div className="toolbar">
        <div className="search-box">
          <Search size={17} />

          <input
            type="text"
            className="search-input"
            placeholder="Search booking, customer, phone, address..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
        >
          <option value="all">
            All Statuses
          </option>

          {statusOptions.map((status) => (
            <option
              key={status.value}
              value={status.value}
            >
              {status.label}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="table-card">
        {loading ? (
          <div className="loading-state">
            Loading service requests...
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="empty-state">
            No service requests found.
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Booking</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Fee</th>
                  <th>Technician</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map(
                  (booking) => {
                    const customerName =
                      booking?.customer?.name ||
                      booking?.customer?.full_name ||
                      "Unknown Customer";

                    const technicianName =
                      booking?.technician?.name ||
                      booking?.technician?.full_name ||
                      "";

                    return (
                      <tr key={booking.id}>
                        <td>
                          <div className="booking-number">
                            {booking.booking_number ||
                              "-"}
                          </div>
                        </td>

                        <td>
                          <div className="customer-name">
                            {customerName}
                          </div>

                          {booking?.phone && (
                            <div className="muted">
                              {booking.phone}
                            </div>
                          )}
                        </td>

                        <td>
                          <div className="service-name">
                            {booking.service_type ||
                              "-"}
                          </div>
                        </td>

                        <td>
                          <div className="fee">
                            ৳
                            {Number(
                              booking.service_fee ||
                                0
                            ).toLocaleString()}
                          </div>
                        </td>

                        <td className="technician-cell">
                          {technicianName ? (
                            <div className="technician-name">
                              <UserRound size={15} />
                              {technicianName}
                            </div>
                          ) : (
                            <div className="not-assigned">
                              Not assigned
                            </div>
                          )}
                        </td>

                        <td>
                          <span
                            className={getStatusClass(
                              booking.booking_status
                            )}
                          >
                            {formatStatus(
                              booking.booking_status
                            )}
                          </span>
                        </td>

                        <td>
                          {formatDate(
                            booking.created_at
                          )}
                        </td>

                        <td>
                          <div className="actions">
                            <button
                              type="button"
                              className="action-btn"
                              onClick={() =>
                                openDetails(
                                  booking
                                )
                              }
                            >
                              <Eye size={14} />
                              View
                            </button>

                            {booking.booking_status !==
                              "completed" &&
                              booking.booking_status !==
                                "cancelled" && (
                                <button
                                  type="button"
                                  className="action-btn assign"
                                  onClick={() =>
                                    openAssignModal(
                                      booking
                                    )
                                  }
                                >
                                  <Wrench size={14} />

                                  {technicianName
                                    ? "Reassign"
                                    : "Assign"}
                                </button>
                              )}

                            <button
                              type="button"
                              className="action-btn status-btn"
                              onClick={() =>
                                openStatusModal(
                                  booking
                                )
                              }
                            >
                              Status
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedBooking &&
        !showAssignModal &&
        !showStatusModal && (
          <div
            className="modal-overlay"
            onClick={closeDetails}
          >
            <div
              className="modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div className="modal-header">
                <h2 className="modal-title">
                  Service Request Details
                </h2>

                <button
                  type="button"
                  className="close-btn"
                  onClick={closeDetails}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body">
                <div className="detail-grid">
                  <div className="detail-item">
                    <div className="detail-label">
                      Booking Number
                    </div>

                    <div className="detail-value">
                      {selectedBooking.booking_number ||
                        "-"}
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Status
                    </div>

                    <div className="detail-value">
                      <span
                        className={getStatusClass(
                          selectedBooking.booking_status
                        )}
                      >
                        {formatStatus(
                          selectedBooking.booking_status
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Customer
                    </div>

                    <div className="detail-value">
                      {selectedBooking?.customer
                        ?.name ||
                        selectedBooking?.customer
                          ?.full_name ||
                        "Unknown"}
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Phone
                    </div>

                    <div className="detail-value">
                      {selectedBooking.phone ||
                        "-"}
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Service Type
                    </div>

                    <div className="detail-value">
                      {selectedBooking.service_type ||
                        "-"}
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Service Fee
                    </div>

                    <div className="detail-value">
                      ৳
                      {Number(
                        selectedBooking.service_fee ||
                          0
                      ).toLocaleString()}
                    </div>
                  </div>

                  <div className="detail-item full-width">
                    <div className="detail-label">
                      Address
                    </div>

                    <div className="detail-value">
                      {selectedBooking.address ||
                        "-"}
                    </div>
                  </div>

                  <div className="detail-item full-width">
                    <div className="detail-label">
                      Problem Description
                    </div>

                    <div className="detail-value">
                      {selectedBooking.problem_description ||
                        "No problem description provided."}
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Technician
                    </div>

                    <div className="detail-value">
                      {selectedBooking?.technician
                        ?.name ||
                      selectedBooking?.technician
                        ?.full_name
                        ? selectedBooking?.technician
                            ?.name ||
                          selectedBooking?.technician
                            ?.full_name
                        : "No technician assigned"}
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-label">
                      Payment
                    </div>

                    <div className="detail-value">
                      {selectedBooking.payment_method ||
                        "-"}{" "}
                      /{" "}
                      {selectedBooking.payment_status ||
                        "-"}
                    </div>
                  </div>

                  {selectedBooking.admin_notes && (
                    <div className="detail-item full-width">
                      <div className="detail-label">
                        Admin Notes
                      </div>

                      <div className="detail-value">
                        {selectedBooking.admin_notes}
                      </div>
                    </div>
                  )}

                  {selectedBooking.technician_notes && (
                    <div className="detail-item full-width">
                      <div className="detail-label">
                        Technician Notes
                      </div>

                      <div className="detail-value">
                        {selectedBooking.technician_notes}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer">
                {selectedBooking.booking_status !==
                  "completed" &&
                  selectedBooking.booking_status !==
                    "cancelled" && (
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() =>
                        openAssignModal(
                          selectedBooking
                        )
                      }
                    >
                      <Wrench size={14} />

                      {selectedBooking?.technician
                        ? "Reassign Technician"
                        : "Assign Technician"}
                    </button>
                  )}

                <button
                  type="button"
                  className="primary-btn"
                  onClick={closeDetails}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      {/* Assign Technician Modal */}
      {showAssignModal &&
        selectedBooking && (
          <div
            className="modal-overlay"
            onClick={closeAssignModal}
          >
            <div
              className="modal small"
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div className="modal-header">
                <h2 className="modal-title">
                  Assign Technician
                </h2>

                <button
                  type="button"
                  className="close-btn"
                  onClick={closeAssignModal}
                  disabled={assignLoading}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body">
                <div className="current-technician">
                  <UserRound size={17} />

                  <div>
                    <div className="muted">
                      Service Request
                    </div>

                    <strong>
                      {selectedBooking.booking_number ||
                        "-"}
                    </strong>
                  </div>
                </div>

                {selectedBooking?.technician && (
                  <div className="current-technician">
                    <Wrench size={17} />

                    <div>
                      <div className="muted">
                        Current Technician
                      </div>

                      <strong>
                        {selectedBooking.technician
                          .name ||
                          selectedBooking.technician
                            .full_name ||
                          "-"}
                      </strong>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">
                    Select Technician
                  </label>

                  <select
                    className="assign-select"
                    value={
                      selectedTechnicianId
                    }
                    onChange={(e) =>
                      setSelectedTechnicianId(
                        e.target.value
                      )
                    }
                    disabled={assignLoading}
                  >
                    <option value="">
                      Select a technician
                    </option>

                    {technicians
                      .filter(
                        (technician) =>
                          technician.status ===
                            undefined ||
                          technician.status ===
                            "active"
                      )
                      .map((technician) => (
                        <option
                          key={technician.id}
                          value={technician.id}
                        >
                          {technician.name ||
                            technician.full_name ||
                            technician.email ||
                            `Technician #${technician.id}`}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={closeAssignModal}
                  disabled={assignLoading}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={
                    handleAssignTechnician
                  }
                  disabled={
                    assignLoading ||
                    !selectedTechnicianId
                  }
                >
                  {assignLoading
                    ? "Assigning..."
                    : "Assign Technician"}
                </button>
              </div>
            </div>
          </div>
        )}

      {/* Status Modal */}
      {showStatusModal &&
        selectedBooking && (
          <div
            className="modal-overlay"
            onClick={closeStatusModal}
          >
            <div
              className="modal small"
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div className="modal-header">
                <h2 className="modal-title">
                  Update Status
                </h2>

                <button
                  type="button"
                  className="close-btn"
                  onClick={closeStatusModal}
                  disabled={statusLoading}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">
                    Status
                  </label>

                  <select
                    className="status-select"
                    value={newStatus}
                    onChange={(e) =>
                      setNewStatus(
                        e.target.value
                      )
                    }
                    disabled={statusLoading}
                  >
                    <option value="">
                      Select status
                    </option>

                    {statusOptions.map(
                      (status) => (
                        <option
                          key={status.value}
                          value={status.value}
                        >
                          {status.label}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Admin Notes
                  </label>

                  <textarea
                    className="notes-input"
                    value={adminNotes}
                    onChange={(e) =>
                      setAdminNotes(
                        e.target.value
                      )
                    }
                    placeholder="Add admin notes..."
                    disabled={statusLoading}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={closeStatusModal}
                  disabled={statusLoading}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="primary-btn"
                  onClick={
                    handleUpdateStatus
                  }
                  disabled={
                    statusLoading ||
                    !newStatus
                  }
                >
                  {statusLoading
                    ? "Updating..."
                    : "Update Status"}
                </button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}