import { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Eye,
  X,
  CheckCircle2,
  Clock3,
  UserRound,
  Wrench,
  MapPin,
  Phone,
  Banknote,
  CalendarDays,
  AlertCircle,
  XCircle,
  Loader2,
  ChevronDown,
} from "lucide-react";

import api from "../../../services/api";

export default function ServiceRequestList() {
  // =====================================================
  // STATE
  // =====================================================

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedBooking, setSelectedBooking] = useState(null);

  const [showStatusModal, setShowStatusModal] =
    useState(false);

  const [statusLoading, setStatusLoading] =
    useState(false);

  const [newStatus, setNewStatus] =
    useState("");

  const [adminNotes, setAdminNotes] =
    useState("");

  const [notification, setNotification] =
    useState({
      show: false,
      type: "",
      title: "",
      message: "",
    });

  // =====================================================
  // STATUS CONFIG
  // =====================================================

  const statusOptions = [
    {
      value: "pending",
      label: "Pending",
    },
    {
      value: "confirmed",
      label: "Confirmed",
    },
    {
      value: "assigned",
      label: "Assigned",
    },
    {
      value: "processing",
      label: "Processing",
    },
    {
      value: "on_the_way",
      label: "On The Way",
    },
    {
      value: "working",
      label: "Working",
    },
    {
      value: "completed",
      label: "Completed",
    },
    {
      value: "cancelled",
      label: "Cancelled",
    },
  ];

  // =====================================================
  // NOTIFICATION
  // =====================================================

  const showNotification = (
    type,
    title,
    message
  ) => {
    setNotification({
      show: true,
      type,
      title,
      message,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        title: "",
        message: "",
      });
    }, 3500);
  };

  // =====================================================
  // FETCH BOOKINGS
  // =====================================================

  const fetchBookings = async (
    isRefresh = false
  ) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const response = await api.get(
        "/admin/service-bookings"
      );

      const data =
        response?.data?.bookings || [];

      setBookings(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (error) {
      console.error(
        "Service bookings fetch error:",
        error
      );

      console.error(
        "Server response:",
        error?.response?.data
      );

      showNotification(
        "error",
        "Failed to Load",
        error?.response?.data?.message ||
          "Unable to load service requests."
      );

    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    fetchBookings();
  }, []);

  // =====================================================
  // FILTER BOOKINGS
  // =====================================================

  const filteredBookings = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const customer =
        booking?.customer;

      const technician =
        booking?.technician;

      const searchableText = [
        booking?.booking_number,
        booking?.service_type,
        booking?.phone,
        booking?.address,
        booking?.problem_description,
        customer?.name,
        customer?.email,
        technician?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        searchableText.includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        booking?.booking_status ===
          statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [
    bookings,
    search,
    statusFilter,
  ]);

  // =====================================================
  // STATISTICS
  // =====================================================

  const stats = useMemo(() => {
    return {
      total: bookings.length,

      pending: bookings.filter(
        (item) =>
          item.booking_status ===
          "pending"
      ).length,

      active: bookings.filter(
        (item) =>
          [
            "confirmed",
            "assigned",
            "processing",
            "on_the_way",
            "working",
          ].includes(
            item.booking_status
          )
      ).length,

      completed: bookings.filter(
        (item) =>
          item.booking_status ===
          "completed"
      ).length,

      cancelled: bookings.filter(
        (item) =>
          item.booking_status ===
          "cancelled"
      ).length,
    };
  }, [bookings]);

  // =====================================================
  // FORMAT STATUS
  // =====================================================

  const getStatusLabel = (status) => {
    const found =
      statusOptions.find(
        (item) =>
          item.value === status
      );

    return (
      found?.label ||
      status
        ?.replaceAll("_", " ")
        ?.replace(
          /\b\w/g,
          (char) =>
            char.toUpperCase()
        ) ||
      "Unknown"
    );
  };

  // =====================================================
  // STATUS CLASS
  // =====================================================

  const getStatusClass = (status) => {
    switch (status) {
      case "pending":
        return "pending";

      case "confirmed":
        return "confirmed";

      case "assigned":
        return "assigned";

      case "processing":
        return "processing";

      case "on_the_way":
        return "on-the-way";

      case "working":
        return "working";

      case "completed":
        return "completed";

      case "cancelled":
        return "cancelled";

      default:
        return "default";
    }
  };

  // =====================================================
  // DATE FORMAT
  // =====================================================

  const formatDate = (date) => {
    if (!date) {
      return "—";
    }

    const parsed =
      new Date(date);

    if (
      Number.isNaN(
        parsed.getTime()
      )
    ) {
      return "—";
    }

    return parsed.toLocaleDateString(
      "en-BD",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  const formatDateTime = (
    date
  ) => {
    if (!date) {
      return "—";
    }

    const parsed =
      new Date(date);

    if (
      Number.isNaN(
        parsed.getTime()
      )
    ) {
      return "—";
    }

    return parsed.toLocaleString(
      "en-BD",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  // =====================================================
  // MONEY
  // =====================================================

  const formatMoney = (
    amount
  ) => {
    const number =
      Number(amount || 0);

    return `৳${number.toLocaleString(
      "en-BD"
    )}`;
  };

  // =====================================================
  // OPEN DETAILS
  // =====================================================

  const handleView = (
    booking
  ) => {
    setSelectedBooking(
      booking
    );
  };

  // =====================================================
  // OPEN STATUS MODAL
  // =====================================================

  const handleOpenStatusModal = (
    booking
  ) => {
    setSelectedBooking(
      booking
    );

    setNewStatus(
      booking?.booking_status ||
        "pending"
    );

    setAdminNotes(
      booking?.admin_notes ||
        ""
    );

    setShowStatusModal(
      true
    );
  };

  // =====================================================
  // UPDATE STATUS
  // =====================================================

  const handleUpdateStatus =
    async () => {
      if (!selectedBooking) {
        return;
      }

      if (!newStatus) {
        showNotification(
          "error",
          "Status Required",
          "Please select a status."
        );

        return;
      }

      try {
        setStatusLoading(
          true
        );

        const response =
          await api.patch(
            `/admin/service-bookings/${selectedBooking.id}/status`,
            {
              status:
                newStatus,

              admin_notes:
                adminNotes.trim() ||
                null,
            }
          );

        const updatedBooking =
          response?.data?.booking;

        if (
          updatedBooking
        ) {
          setBookings(
            (previous) =>
              previous.map(
                (item) =>
                  item.id ===
                  updatedBooking.id
                    ? updatedBooking
                    : item
              )
          );

          setSelectedBooking(
            updatedBooking
          );
        } else {
          await fetchBookings(
            true
          );
        }

        setShowStatusModal(
          false
        );

        showNotification(
          "success",
          "Status Updated",
          "Service request status has been updated successfully."
        );

      } catch (error) {
        console.error(
          "Status update error:",
          error
        );

        console.error(
          "Server response:",
          error?.response?.data
        );

        const validationErrors =
          error?.response?.data
            ?.errors;

        let message =
          error?.response?.data
            ?.message ||
          "Unable to update service request status.";

        if (
          validationErrors
        ) {
          const firstError =
            Object.values(
              validationErrors
            )
              .flat()
              .find(Boolean);

          if (firstError) {
            message =
              firstError;
          }
        }

        showNotification(
          "error",
          "Update Failed",
          message
        );

      } finally {
        setStatusLoading(
          false
        );
      }
    };

  // =====================================================
  // CLOSE DETAILS
  // =====================================================

  const closeDetails = () => {
    setSelectedBooking(
      null
    );
  };

  // =====================================================
  // RENDER LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="service-admin-page">

        <style>{styles}</style>

        <div className="service-loading">

          <div className="service-loading-spinner">
            <Loader2
              size={28}
            />
          </div>

          <h3>
            Loading Service Requests
          </h3>

          <p>
            Please wait while we fetch
            the latest service requests.
          </p>

        </div>

      </div>
    );
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="service-admin-page">

      <style>{styles}</style>

      {/* =================================================
          NOTIFICATION
      ================================================== */}

      {notification.show && (
        <div
          className={`service-notification ${notification.type}`}
        >

          <div className="service-notification-icon">

            {notification.type ===
            "success" ? (
              <CheckCircle2
                size={21}
              />
            ) : (
              <AlertCircle
                size={21}
              />
            )}

          </div>

          <div className="service-notification-content">

            <strong>
              {notification.title}
            </strong>

            <span>
              {notification.message}
            </span>

          </div>

          <button
            type="button"
            onClick={() =>
              setNotification({
                show: false,
                type: "",
                title: "",
                message: "",
              })
            }
          >
            <X size={17} />
          </button>

        </div>
      )}

      {/* =================================================
          HEADER
      ================================================== */}

      <div className="service-page-header">

        <div>

          <div className="service-page-kicker">
            SERVICES
          </div>

          <h1>
            Service Requests
          </h1>

          <p>
            Manage customer service requests,
            assign technicians and update request
            status.
          </p>

        </div>

        <button
          type="button"
          className="service-refresh-btn"
          onClick={() =>
            fetchBookings(true)
          }
          disabled={refreshing}
        >

          <RefreshCw
            size={17}
            className={
              refreshing
                ? "service-spin"
                : ""
            }
          />

          Refresh

        </button>

      </div>

      {/* =================================================
          STAT CARDS
      ================================================== */}

      <div className="service-stat-grid">

        <div className="service-stat-card">

          <div className="service-stat-icon blue">
            <Wrench size={20} />
          </div>

          <div>
            <span>
              Total Requests
            </span>

            <strong>
              {stats.total}
            </strong>
          </div>

        </div>

        <div className="service-stat-card">

          <div className="service-stat-icon orange">
            <Clock3 size={20} />
          </div>

          <div>
            <span>
              Pending
            </span>

            <strong>
              {stats.pending}
            </strong>
          </div>

        </div>

        <div className="service-stat-card">

          <div className="service-stat-icon purple">
            <UserRound size={20} />
          </div>

          <div>
            <span>
              Active
            </span>

            <strong>
              {stats.active}
            </strong>
          </div>

        </div>

        <div className="service-stat-card">

          <div className="service-stat-icon green">
            <CheckCircle2 size={20} />
          </div>

          <div>
            <span>
              Completed
            </span>

            <strong>
              {stats.completed}
            </strong>
          </div>

        </div>

        <div className="service-stat-card">

          <div className="service-stat-icon red">
            <XCircle size={20} />
          </div>

          <div>
            <span>
              Cancelled
            </span>

            <strong>
              {stats.cancelled}
            </strong>
          </div>

        </div>

      </div>

      {/* =================================================
          MAIN CARD
      ================================================== */}

      <div className="service-main-card">

        {/* FILTER BAR */}

        <div className="service-filter-bar">

          <div className="service-search">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search booking, customer, phone, service..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            {search && (
              <button
                type="button"
                onClick={() =>
                  setSearch("")
                }
              >
                <X size={15} />
              </button>
            )}

          </div>

          <div className="service-filter-select">

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
            >

              <option value="all">
                All Status
              </option>

              {statusOptions.map(
                (status) => (
                  <option
                    key={
                      status.value
                    }
                    value={
                      status.value
                    }
                  >
                    {status.label}
                  </option>
                )
              )}

            </select>

            <ChevronDown
              size={16}
            />

          </div>

        </div>

        {/* RESULT INFO */}

        <div className="service-result-row">

          <span>
            Showing{" "}
            <strong>
              {
                filteredBookings.length
              }
            </strong>{" "}
            of{" "}
            <strong>
              {bookings.length}
            </strong>{" "}
            service requests
          </span>

          {(search ||
            statusFilter !==
              "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter(
                  "all"
                );
              }}
            >
              Clear filters
            </button>
          )}

        </div>

        {/* =================================================
            TABLE
        ================================================== */}

        {filteredBookings.length ===
        0 ? (
          <div className="service-empty">

            <div className="service-empty-icon">
              <Wrench
                size={28}
              />
            </div>

            <h3>
              No Service Requests Found
            </h3>

            <p>
              {bookings.length ===
              0
                ? "There are no service requests yet."
                : "No service request matches your current search or filter."}
            </p>

            {(search ||
              statusFilter !==
                "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter(
                    "all"
                  );
                }}
              >
                Clear Filters
              </button>
            )}

          </div>
        ) : (
          <div className="service-table-wrapper">

            <table className="service-table">

              <thead>
                <tr>

                  <th>
                    Booking
                  </th>

                  <th>
                    Customer
                  </th>

                  <th>
                    Service
                  </th>

                  <th>
                    Fee
                  </th>

                  <th>
                    Technician
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Date
                  </th>

                  <th>
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredBookings.map(
                  (booking) => (
                    <tr
                      key={
                        booking.id
                      }
                    >

                      {/* BOOKING */}

                      <td>

                        <div className="service-booking-cell">

                          <strong>
                            {booking.booking_number ||
                              `#${booking.id}`}
                          </strong>

                          <span>
                            ID:{" "}
                            {booking.id}
                          </span>

                        </div>

                      </td>

                      {/* CUSTOMER */}

                      <td>

                        <div className="service-customer-cell">

                          <div className="service-avatar">
                            {(
                              booking
                                ?.customer
                                ?.name ||
                              "C"
                            )
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>

                            <strong>
                              {booking
                                ?.customer
                                ?.name ||
                                "Customer"}
                            </strong>

                            <span>
                              {booking.phone ||
                                booking
                                  ?.customer
                                  ?.email ||
                                "—"}
                            </span>

                          </div>

                        </div>

                      </td>

                      {/* SERVICE */}

                      <td>

                        <div className="service-type-cell">

                          <strong>
                            {booking.service_type ||
                              "—"}
                          </strong>

                          <span>
                            {booking
                              .problem_description
                              ? booking.problem_description.slice(
                                  0,
                                  48
                                ) +
                                (booking
                                  .problem_description
                                  .length >
                                48
                                  ? "..."
                                  : "")
                              : "No description"}
                          </span>

                        </div>

                      </td>

                      {/* FEE */}

                      <td>

                        <span className="service-fee">
                          {formatMoney(
                            booking.service_fee
                          )}
                        </span>

                      </td>

                      {/* TECHNICIAN */}

                      <td>

                        {booking.technician ? (
                          <div className="service-technician-cell">

                            <div className="service-tech-icon">
                              <Wrench
                                size={14}
                              />
                            </div>

                            <span>
                              {booking
                                .technician
                                ?.name ||
                                "Assigned"}
                            </span>

                          </div>
                        ) : (
                          <span className="service-not-assigned">
                            Not assigned
                          </span>
                        )}

                      </td>

                      {/* STATUS */}

                      <td>

                        <span
                          className={`service-status ${getStatusClass(
                            booking.booking_status
                          )}`}
                        >
                          <span className="service-status-dot" />

                          {getStatusLabel(
                            booking.booking_status
                          )}
                        </span>

                      </td>

                      {/* DATE */}

                      <td>

                        <div className="service-date-cell">

                          <span>
                            {formatDate(
                              booking.created_at
                            )}
                          </span>

                          <small>
                            {booking.created_at
                              ? new Date(
                                  booking.created_at
                                ).toLocaleTimeString(
                                  "en-BD",
                                  {
                                    hour:
                                      "2-digit",
                                    minute:
                                      "2-digit",
                                  }
                                )
                              : ""}
                          </small>

                        </div>

                      </td>

                      {/* ACTION */}

                      <td>

                        <div className="service-actions">

                          <button
                            type="button"
                            className="service-action-btn view"
                            title="View Details"
                            onClick={() =>
                              handleView(
                                booking
                              )
                            }
                          >
                            <Eye
                              size={16}
                            />
                          </button>

                          <button
                            type="button"
                            className="service-action-btn status"
                            title="Update Status"
                            onClick={() =>
                              handleOpenStatusModal(
                                booking
                              )
                            }
                          >
                            <RefreshCw
                              size={15}
                            />
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* =================================================
          DETAILS MODAL
      ================================================== */}

      {selectedBooking &&
        !showStatusModal && (
          <div
            className="service-modal-overlay"
            onMouseDown={(e) => {
              if (
                e.target ===
                e.currentTarget
              ) {
                closeDetails();
              }
            }}
          >

            <div className="service-details-modal">

              <div className="service-modal-header">

                <div>

                  <span>
                    SERVICE REQUEST
                  </span>

                  <h2>
                    {selectedBooking.booking_number ||
                      `Booking #${selectedBooking.id}`}
                  </h2>

                </div>

                <button
                  type="button"
                  onClick={
                    closeDetails
                  }
                >
                  <X size={19} />
                </button>

              </div>

              <div className="service-modal-body">

                {/* STATUS */}

                <div className="service-detail-status-row">

                  <span
                    className={`service-status large ${getStatusClass(
                      selectedBooking.booking_status
                    )}`}
                  >
                    <span className="service-status-dot" />

                    {getStatusLabel(
                      selectedBooking.booking_status
                    )}
                  </span>

                  <button
                    type="button"
                    className="service-modal-status-btn"
                    onClick={() =>
                      handleOpenStatusModal(
                        selectedBooking
                      )
                    }
                  >
                    Update Status
                  </button>

                </div>

                {/* DETAILS GRID */}

                <div className="service-detail-grid">

                  <div className="service-detail-box">

                    <div className="service-detail-box-icon">
                      <Wrench
                        size={17}
                      />
                    </div>

                    <div>
                      <span>
                        Service Type
                      </span>

                      <strong>
                        {selectedBooking.service_type ||
                          "—"}
                      </strong>
                    </div>

                  </div>

                  <div className="service-detail-box">

                    <div className="service-detail-box-icon">
                      <Banknote
                        size={17}
                      />
                    </div>

                    <div>
                      <span>
                        Service Fee
                      </span>

                      <strong>
                        {formatMoney(
                          selectedBooking.service_fee
                        )}
                      </strong>
                    </div>

                  </div>

                  <div className="service-detail-box">

                    <div className="service-detail-box-icon">
                      <CalendarDays
                        size={17}
                      />
                    </div>

                    <div>
                      <span>
                        Created
                      </span>

                      <strong>
                        {formatDateTime(
                          selectedBooking.created_at
                        )}
                      </strong>
                    </div>

                  </div>

                  <div className="service-detail-box">

                    <div className="service-detail-box-icon">
                      <UserRound
                        size={17}
                      />
                    </div>

                    <div>
                      <span>
                        Customer
                      </span>

                      <strong>
                        {selectedBooking
                          ?.customer
                          ?.name ||
                          "Customer"}
                      </strong>
                    </div>

                  </div>

                </div>

                {/* CUSTOMER */}

                <div className="service-section">

                  <h3>
                    Customer Information
                  </h3>

                  <div className="service-info-list">

                    <div>
                      <Phone
                        size={16}
                      />

                      <span>
                        {selectedBooking.phone ||
                          selectedBooking
                            ?.customer
                            ?.phone ||
                          "No phone number"}
                      </span>
                    </div>

                    <div>
                      <MapPin
                        size={16}
                      />

                      <span>
                        {selectedBooking.address ||
                          "No address"}
                      </span>
                    </div>

                    {selectedBooking
                      ?.customer
                      ?.email && (
                      <div>
                        <UserRound
                          size={16}
                        />

                        <span>
                          {
                            selectedBooking
                              .customer
                              .email
                          }
                        </span>
                      </div>
                    )}

                  </div>

                </div>

                {/* TECHNICIAN */}

                <div className="service-section">

                  <h3>
                    Technician
                  </h3>

                  {selectedBooking.technician ? (
                    <div className="service-technician-detail">

                      <div className="service-tech-large-icon">
                        <Wrench
                          size={20}
                        />
                      </div>

                      <div>

                        <strong>
                          {selectedBooking
                            .technician
                            ?.name ||
                            "Technician"}
                        </strong>

                        <span>
                          Technician assigned
                        </span>

                      </div>

                    </div>
                  ) : (
                    <div className="service-no-tech">
                      <AlertCircle
                        size={17}
                      />

                      <span>
                        No technician has been
                        assigned yet.
                      </span>
                    </div>
                  )}

                </div>

                {/* PROBLEM */}

                <div className="service-section">

                  <h3>
                    Problem Description
                  </h3>

                  <div className="service-description">

                    {selectedBooking.problem_description ||
                      "No problem description provided."}

                  </div>

                </div>

                {/* PAYMENT */}

                <div className="service-section">

                  <h3>
                    Payment
                  </h3>

                  <div className="service-payment-row">

                    <div>
                      <span>
                        Method
                      </span>

                      <strong>
                        {(
                          selectedBooking.payment_method ||
                          "—"
                        ).toUpperCase()}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Status
                      </span>

                      <strong>
                        {(
                          selectedBooking.payment_status ||
                          "pending"
                        )
                          .replaceAll(
                            "_",
                            " "
                          )
                          .replace(
                            /\b\w/g,
                            (char) =>
                              char.toUpperCase()
                          )}
                      </strong>
                    </div>

                    <div>
                      <span>
                        Fee
                      </span>

                      <strong>
                        {formatMoney(
                          selectedBooking.service_fee
                        )}
                      </strong>
                    </div>

                  </div>

                </div>

                {/* ADMIN NOTES */}

                {selectedBooking.admin_notes && (
                  <div className="service-section">

                    <h3>
                      Admin Notes
                    </h3>

                    <div className="service-description">
                      {
                        selectedBooking.admin_notes
                      }
                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      {/* =================================================
          STATUS MODAL
      ================================================== */}

      {showStatusModal &&
        selectedBooking && (
          <div
            className="service-modal-overlay"
            onMouseDown={(e) => {
              if (
                e.target ===
                e.currentTarget &&
                !statusLoading
              ) {
                setShowStatusModal(
                  false
                );
              }
            }}
          >

            <div className="service-status-modal">

              <div className="service-modal-header">

                <div>

                  <span>
                    SERVICE REQUEST
                  </span>

                  <h2>
                    Update Status
                  </h2>

                </div>

                <button
                  type="button"
                  disabled={
                    statusLoading
                  }
                  onClick={() =>
                    setShowStatusModal(
                      false
                    )
                  }
                >
                  <X size={19} />
                </button>

              </div>

              <div className="service-status-modal-body">

                <div className="service-status-booking-info">

                  <div className="service-status-booking-icon">
                    <Wrench
                      size={20}
                    />
                  </div>

                  <div>

                    <strong>
                      {selectedBooking.booking_number ||
                        `Booking #${selectedBooking.id}`}
                    </strong>

                    <span>
                      {
                        selectedBooking.service_type
                      }
                    </span>

                  </div>

                </div>

                <div className="service-status-current">

                  Current Status

                  <span
                    className={`service-status ${getStatusClass(
                      selectedBooking.booking_status
                    )}`}
                  >
                    <span className="service-status-dot" />

                    {getStatusLabel(
                      selectedBooking.booking_status
                    )}
                  </span>

                </div>

                {/* STATUS SELECT */}

                <div className="service-status-field">

                  <label>
                    New Status
                  </label>

                  <div className="service-status-select-wrapper">

                    <select
                      value={
                        newStatus
                      }
                      onChange={(e) =>
                        setNewStatus(
                          e.target
                            .value
                        )
                      }
                      disabled={
                        statusLoading
                      }
                    >

                      {statusOptions.map(
                        (status) => (
                          <option
                            key={
                              status.value
                            }
                            value={
                              status.value
                            }
                          >
                            {
                              status.label
                            }
                          </option>
                        )
                      )}

                    </select>

                    <ChevronDown
                      size={17}
                    />

                  </div>

                </div>

                {/* CANCEL WARNING */}

                {newStatus ===
                  "cancelled" && (
                  <div className="service-cancel-warning">

                    <XCircle
                      size={18}
                    />

                    <div>

                      <strong>
                        Cancel this request?
                      </strong>

                      <span>
                        This will mark the service
                        request as cancelled. A
                        cancelled request cannot be
                        moved back to another status
                        through this module.
                      </span>

                    </div>

                  </div>
                )}

                {/* NOTES */}

                <div className="service-status-field">

                  <label>
                    Admin Notes
                    <span>
                      Optional
                    </span>
                  </label>

                  <textarea
                    value={
                      adminNotes
                    }
                    onChange={(e) =>
                      setAdminNotes(
                        e.target
                          .value
                      )
                    }
                    placeholder="Add a note about this status update..."
                    maxLength={3000}
                    disabled={
                      statusLoading
                    }
                  />

                  <small>
                    {
                      adminNotes.length
                    }{" "}
                    / 3000
                  </small>

                </div>

                {/* ACTIONS */}

                <div className="service-status-actions">

                  <button
                    type="button"
                    className="service-status-cancel-btn"
                    disabled={
                      statusLoading
                    }
                    onClick={() =>
                      setShowStatusModal(
                        false
                      )
                    }
                  >
                    Close
                  </button>

                  <button
                    type="button"
                    className={`service-status-save-btn ${
                      newStatus ===
                      "cancelled"
                        ? "danger"
                        : ""
                    }`}
                    disabled={
                      statusLoading
                    }
                    onClick={
                      handleUpdateStatus
                    }
                  >

                    {statusLoading ? (
                      <>
                        <Loader2
                          size={17}
                          className="service-spin"
                        />

                        Updating...
                      </>
                    ) : (
                      <>
                        {newStatus ===
                        "cancelled" ? (
                          <XCircle
                            size={17}
                          />
                        ) : (
                          <CheckCircle2
                            size={17}
                          />
                        )}

                        {newStatus ===
                        "cancelled"
                          ? "Cancel Request"
                          : "Update Status"}
                      </>
                    )}

                  </button>

                </div>

              </div>

            </div>

          </div>
        )}

    </div>
  );
}

// =======================================================
// STYLES
// =======================================================

const styles = `

.service-admin-page {
  min-height: 100%;
  background: #f8fafc;
  color: #0f172a;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Helvetica,
    Arial,
    sans-serif;
}

.service-admin-page *,
.service-admin-page *::before,
.service-admin-page *::after {
  box-sizing: border-box;
}

/* =====================================================
   HEADER
===================================================== */

.service-page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;

  padding: 4px 0 26px;
}

.service-page-kicker {
  color: #2563eb;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .12em;
  margin-bottom: 8px;
}

.service-page-header h1 {
  margin: 0;

  font-size: 30px;
  line-height: 1.15;

  letter-spacing: -.035em;

  font-weight: 800;
}

.service-page-header p {
  margin: 8px 0 0;

  color: #64748b;

  font-size: 14px;

  line-height: 1.6;
}

.service-refresh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  min-height: 42px;

  padding: 0 15px;

  border: 1px solid #dbe3ef;
  border-radius: 9px;

  background: #ffffff;

  color: #334155;

  font-size: 13px;
  font-weight: 700;

  cursor: pointer;

  transition:
    .2s ease;
}

.service-refresh-btn:hover:not(:disabled) {
  border-color: #bfdbfe;
  color: #2563eb;
  background: #f8fbff;
}

.service-refresh-btn:disabled {
  opacity: .65;
  cursor: not-allowed;
}

/* =====================================================
   STATS
===================================================== */

.service-stat-grid {
  display: grid;

  grid-template-columns:
    repeat(5, minmax(0, 1fr));

  gap: 14px;

  margin-bottom: 18px;
}

.service-stat-card {
  min-height: 100px;

  display: flex;
  align-items: center;

  gap: 13px;

  padding: 17px;

  background: #ffffff;

  border: 1px solid #e2e8f0;

  border-radius: 12px;

  box-shadow:
    0 3px 12px
    rgba(15, 23, 42, .025);
}

.service-stat-icon {
  width: 42px;
  height: 42px;

  min-width: 42px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 11px;
}

.service-stat-icon.blue {
  background: #eff6ff;
  color: #2563eb;
}

.service-stat-icon.orange {
  background: #fff7ed;
  color: #ea580c;
}

.service-stat-icon.purple {
  background: #faf5ff;
  color: #9333ea;
}

.service-stat-icon.green {
  background: #f0fdf4;
  color: #16a34a;
}

.service-stat-icon.red {
  background: #fef2f2;
  color: #dc2626;
}

.service-stat-card span {
  display: block;

  color: #64748b;

  font-size: 11px;

  font-weight: 650;

  margin-bottom: 4px;
}

.service-stat-card strong {
  display: block;

  color: #0f172a;

  font-size: 23px;

  line-height: 1;

  font-weight: 800;
}

/* =====================================================
   MAIN CARD
===================================================== */

.service-main-card {
  overflow: hidden;

  background: #ffffff;

  border: 1px solid #e2e8f0;

  border-radius: 14px;

  box-shadow:
    0 4px 18px
    rgba(15, 23, 42, .035);
}

/* =====================================================
   FILTER
===================================================== */

.service-filter-bar {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 14px;

  padding: 16px;

  border-bottom:
    1px solid #eef2f7;
}

.service-search {
  width: 100%;
  max-width: 430px;

  height: 42px;

  display: flex;
  align-items: center;

  gap: 9px;

  padding: 0 12px;

  border:
    1px solid #dbe3ef;

  border-radius: 9px;

  background: #ffffff;

  color: #94a3b8;

  transition:
    border-color .2s ease,
    box-shadow .2s ease;
}

.service-search:focus-within {
  border-color: #93c5fd;

  box-shadow:
    0 0 0 3px
    rgba(37, 99, 235, .08);
}

.service-search input {
  flex: 1;

  min-width: 0;

  border: none;
  outline: none;

  background: transparent;

  color: #0f172a;

  font-family: inherit;

  font-size: 13px;
}

.service-search input::placeholder {
  color: #94a3b8;
}

.service-search button {
  width: 25px;
  height: 25px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;

  background: transparent;

  color: #94a3b8;

  cursor: pointer;

  border-radius: 5px;
}

.service-search button:hover {
  background: #f1f5f9;
  color: #475569;
}

.service-filter-select {
  position: relative;

  min-width: 165px;
}

.service-filter-select select,
.service-status-select-wrapper select {
  appearance: none;

  width: 100%;

  height: 42px;

  padding:
    0 36px 0 12px;

  border:
    1px solid #dbe3ef;

  border-radius: 9px;

  background: #ffffff;

  color: #334155;

  outline: none;

  font-family: inherit;

  font-size: 13px;

  cursor: pointer;
}

.service-filter-select > svg,
.service-status-select-wrapper > svg {
  position: absolute;

  right: 12px;
  top: 50%;

  transform:
    translateY(-50%);

  pointer-events: none;

  color: #64748b;
}

/* =====================================================
   RESULT ROW
===================================================== */

.service-result-row {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 15px;

  padding:
    12px 16px;

  background: #fafcff;

  border-bottom:
    1px solid #eef2f7;

  color: #64748b;

  font-size: 12px;
}

.service-result-row strong {
  color: #334155;
}

.service-result-row button {
  border: none;

  background: transparent;

  color: #2563eb;

  font-size: 12px;

  font-weight: 700;

  cursor: pointer;
}

/* =====================================================
   TABLE
===================================================== */

.service-table-wrapper {
  width: 100%;

  overflow-x: auto;
}

.service-table {
  width: 100%;

  min-width: 1180px;

  border-collapse: collapse;
}

.service-table th {
  height: 46px;

  padding:
    0 14px;

  text-align: left;

  background: #f8fafc;

  color: #64748b;

  border-bottom:
    1px solid #e2e8f0;

  font-size: 10px;

  font-weight: 800;

  letter-spacing: .055em;

  text-transform: uppercase;

  white-space: nowrap;
}

.service-table td {
  padding:
    14px;

  border-bottom:
    1px solid #eef2f7;

  vertical-align: middle;
}

.service-table tbody tr {
  transition:
    background .15s ease;
}

.service-table tbody tr:hover {
  background: #fbfdff;
}

.service-table tbody tr:last-child td {
  border-bottom: none;
}

/* =====================================================
   CELLS
===================================================== */

.service-booking-cell,
.service-type-cell,
.service-date-cell {
  display: flex;
  flex-direction: column;

  gap: 3px;
}

.service-booking-cell strong {
  color: #1e293b;

  font-size: 12px;

  font-weight: 800;
}

.service-booking-cell span,
.service-type-cell span,
.service-date-cell small {
  color: #94a3b8;

  font-size: 10px;

  line-height: 1.35;
}

.service-type-cell strong {
  max-width: 165px;

  color: #334155;

  font-size: 12px;

  font-weight: 750;
}

.service-customer-cell {
  display: flex;

  align-items: center;

  gap: 9px;
}

.service-customer-cell > div:last-child {
  display: flex;
  flex-direction: column;

  gap: 3px;

  min-width: 0;
}

.service-customer-cell strong {
  max-width: 145px;

  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;

  color: #334155;

  font-size: 12px;

  font-weight: 750;
}

.service-customer-cell span {
  max-width: 145px;

  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;

  color: #94a3b8;

  font-size: 10px;
}

.service-avatar {
  width: 32px;
  height: 32px;

  min-width: 32px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 9px;

  background: #eff6ff;

  color: #2563eb;

  font-size: 12px;

  font-weight: 800;
}

.service-fee {
  color: #1e40af;

  font-size: 12px;

  font-weight: 800;

  white-space: nowrap;
}

.service-technician-cell {
  display: flex;
  align-items: center;

  gap: 7px;
}

.service-tech-icon {
  width: 28px;
  height: 28px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 7px;

  background: #f0fdfa;

  color: #0891b2;
}

.service-technician-cell span {
  color: #475569;

  font-size: 11px;

  font-weight: 650;

  white-space: nowrap;
}

.service-not-assigned {
  color: #94a3b8;

  font-size: 11px;

  white-space: nowrap;
}

.service-date-cell span {
  color: #475569;

  font-size: 11px;

  font-weight: 650;

  white-space: nowrap;
}

/* =====================================================
   STATUS
===================================================== */

.service-status {
  display: inline-flex;

  align-items: center;

  gap: 6px;

  min-height: 25px;

  padding:
    0 8px;

  border-radius: 999px;

  font-size: 10px;

  font-weight: 750;

  white-space: nowrap;
}

.service-status-dot {
  width: 6px;
  height: 6px;

  border-radius: 50%;

  background: currentColor;
}

.service-status.pending {
  background: #fff7ed;
  color: #c2410c;
}

.service-status.confirmed {
  background: #eff6ff;
  color: #2563eb;
}

.service-status.assigned {
  background: #faf5ff;
  color: #9333ea;
}

.service-status.processing {
  background: #f0fdfa;
  color: #0f766e;
}

.service-status.on-the-way {
  background: #ecfeff;
  color: #0891b2;
}

.service-status.working {
  background: #eff6ff;
  color: #1d4ed8;
}

.service-status.completed {
  background: #f0fdf4;
  color: #15803d;
}

.service-status.cancelled {
  background: #fef2f2;
  color: #dc2626;
}

.service-status.default {
  background: #f1f5f9;
  color: #475569;
}

.service-status.large {
  min-height: 30px;

  padding:
    0 11px;

  font-size: 11px;
}

/* =====================================================
   ACTIONS
===================================================== */

.service-actions {
  display: flex;

  align-items: center;

  gap: 6px;
}

.service-action-btn {
  width: 31px;
  height: 31px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 8px;

  cursor: pointer;

  transition:
    .18s ease;
}

.service-action-btn.view {
  border:
    1px solid #dbeafe;

  background: #eff6ff;

  color: #2563eb;
}

.service-action-btn.view:hover {
  background: #dbeafe;
}

.service-action-btn.status {
  border:
    1px solid #e2e8f0;

  background: #ffffff;

  color: #475569;
}

.service-action-btn.status:hover {
  border-color: #bfdbfe;

  color: #2563eb;

  background: #f8fbff;
}

/* =====================================================
   EMPTY
===================================================== */

.service-empty {
  min-height: 350px;

  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: center;

  padding: 40px;

  text-align: center;
}

.service-empty-icon {
  width: 58px;
  height: 58px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 15px;

  border-radius: 16px;

  background: #eff6ff;

  color: #2563eb;
}

.service-empty h3 {
  margin: 0 0 6px;

  color: #1e293b;

  font-size: 17px;

  font-weight: 800;
}

.service-empty p {
  max-width: 450px;

  margin: 0;

  color: #94a3b8;

  font-size: 13px;

  line-height: 1.6;
}

.service-empty button {
  margin-top: 15px;

  padding:
    9px 14px;

  border: none;

  border-radius: 8px;

  background: #eff6ff;

  color: #2563eb;

  font-size: 12px;

  font-weight: 750;

  cursor: pointer;
}

/* =====================================================
   LOADING
===================================================== */

.service-loading {
  min-height: 500px;

  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: center;

  text-align: center;
}

.service-loading-spinner {
  width: 54px;
  height: 54px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 16px;

  border-radius: 15px;

  background: #eff6ff;

  color: #2563eb;
}

.service-loading h3 {
  margin: 0 0 5px;

  font-size: 17px;
}

.service-loading p {
  margin: 0;

  color: #94a3b8;

  font-size: 13px;
}

/* =====================================================
   NOTIFICATION
===================================================== */

.service-notification {
  position: fixed;

  top: 22px;
  right: 22px;

  z-index: 10000;

  width: min(
    390px,
    calc(100vw - 32px)
  );

  display: flex;
  align-items: center;

  gap: 11px;

  padding: 13px;

  border-radius: 12px;

  background: #ffffff;

  box-shadow:
    0 18px 45px
    rgba(15, 23, 42, .16);

  animation:
    serviceNotificationIn
    .22s ease;
}

@keyframes serviceNotificationIn {
  from {
    opacity: 0;
    transform:
      translateY(-8px);
  }

  to {
    opacity: 1;
    transform:
      translateY(0);
  }
}

.service-notification.success {
  border:
    1px solid #bbf7d0;
}

.service-notification.error {
  border:
    1px solid #fecaca;
}

.service-notification-icon {
  width: 37px;
  height: 37px;

  min-width: 37px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 10px;
}

.service-notification.success
.service-notification-icon {
  background: #dcfce7;
  color: #16a34a;
}

.service-notification.error
.service-notification-icon {
  background: #fee2e2;
  color: #dc2626;
}

.service-notification-content {
  flex: 1;

  display: flex;
  flex-direction: column;

  gap: 2px;
}

.service-notification-content strong {
  color: #1e293b;

  font-size: 12px;
}

.service-notification-content span {
  color: #64748b;

  font-size: 11px;

  line-height: 1.4;
}

.service-notification > button {
  width: 25px;
  height: 25px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;

  background: transparent;

  color: #94a3b8;

  cursor: pointer;
}

/* =====================================================
   MODAL
===================================================== */

.service-modal-overlay {
  position: fixed;

  inset: 0;

  z-index: 9000;

  display: flex;

  align-items: center;
  justify-content: center;

  padding: 25px;

  background:
    rgba(15, 23, 42, .48);

  backdrop-filter:
    blur(4px);
}

.service-details-modal,
.service-status-modal {
  width: 100%;

  max-width: 720px;

  max-height:
    calc(100vh - 50px);

  overflow: hidden;

  border-radius: 16px;

  background: #ffffff;

  box-shadow:
    0 25px 70px
    rgba(15, 23, 42, .25);

  animation:
    serviceModalIn
    .2s ease;
}

.service-status-modal {
  max-width: 520px;
}

@keyframes serviceModalIn {
  from {
    opacity: 0;
    transform:
      translateY(8px)
      scale(.985);
  }

  to {
    opacity: 1;
    transform:
      translateY(0)
      scale(1);
  }
}

.service-modal-header {
  display: flex;

  align-items: flex-start;

  justify-content: space-between;

  gap: 15px;

  padding:
    19px 21px;

  border-bottom:
    1px solid #eef2f7;
}

.service-modal-header span {
  display: block;

  margin-bottom: 4px;

  color: #2563eb;

  font-size: 9px;

  font-weight: 850;

  letter-spacing: .12em;
}

.service-modal-header h2 {
  margin: 0;

  color: #0f172a;

  font-size: 20px;

  letter-spacing: -.025em;

  font-weight: 800;
}

.service-modal-header > button {
  width: 32px;
  height: 32px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid #e2e8f0;

  border-radius: 8px;

  background: #ffffff;

  color: #64748b;

  cursor: pointer;
}

.service-modal-header > button:hover {
  background: #f8fafc;

  color: #334155;
}

.service-modal-body {
  max-height:
    calc(100vh - 130px);

  overflow-y: auto;

  padding: 20px;
}

/* =====================================================
   DETAIL MODAL
===================================================== */

.service-detail-status-row {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 15px;

  margin-bottom: 18px;
}

.service-modal-status-btn {
  min-height: 34px;

  padding:
    0 12px;

  border: 1px solid #bfdbfe;

  border-radius: 8px;

  background: #eff6ff;

  color: #2563eb;

  font-size: 11px;

  font-weight: 750;

  cursor: pointer;
}

.service-detail-grid {
  display: grid;

  grid-template-columns:
    repeat(2, 1fr);

  gap: 10px;

  margin-bottom: 22px;
}

.service-detail-box {
  display: flex;

  align-items: center;

  gap: 10px;

  min-height: 66px;

  padding: 12px;

  border:
    1px solid #e2e8f0;

  border-radius: 10px;

  background: #fafcff;
}

.service-detail-box-icon {
  width: 34px;
  height: 34px;

  min-width: 34px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 9px;

  background: #eff6ff;

  color: #2563eb;
}

.service-detail-box div:last-child {
  min-width: 0;

  display: flex;
  flex-direction: column;

  gap: 3px;
}

.service-detail-box span {
  color: #94a3b8;

  font-size: 10px;
}

.service-detail-box strong {
  color: #334155;

  font-size: 12px;

  font-weight: 750;
}

.service-section {
  margin-top: 20px;
}

.service-section h3 {
  margin: 0 0 10px;

  color: #334155;

  font-size: 12px;

  font-weight: 800;
}

.service-info-list {
  display: flex;
  flex-direction: column;

  gap: 9px;

  padding: 13px;

  border:
    1px solid #e2e8f0;

  border-radius: 10px;
}

.service-info-list > div {
  display: flex;

  align-items: flex-start;

  gap: 9px;

  color: #64748b;

  font-size: 11px;

  line-height: 1.5;
}

.service-info-list svg {
  min-width: 16px;

  color: #2563eb;

  margin-top: 1px;
}

.service-technician-detail {
  display: flex;

  align-items: center;

  gap: 10px;

  padding: 12px;

  border:
    1px solid #dbeafe;

  border-radius: 10px;

  background: #f8fbff;
}

.service-tech-large-icon {
  width: 40px;
  height: 40px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 10px;

  background: #eff6ff;

  color: #2563eb;
}

.service-technician-detail div:last-child {
  display: flex;
  flex-direction: column;

  gap: 3px;
}

.service-technician-detail strong {
  color: #334155;

  font-size: 12px;
}

.service-technician-detail span {
  color: #94a3b8;

  font-size: 10px;
}

.service-no-tech {
  display: flex;

  align-items: center;

  gap: 8px;

  padding: 12px;

  border:
    1px solid #fed7aa;

  border-radius: 10px;

  background: #fff7ed;

  color: #c2410c;

  font-size: 11px;

  font-weight: 650;
}

.service-description {
  padding: 13px;

  border:
    1px solid #e2e8f0;

  border-radius: 10px;

  background: #fafcff;

  color: #475569;

  font-size: 12px;

  line-height: 1.65;

  white-space: pre-wrap;
}

.service-payment-row {
  display: grid;

  grid-template-columns:
    repeat(3, 1fr);

  gap: 10px;

  padding: 13px;

  border:
    1px solid #e2e8f0;

  border-radius: 10px;
}

.service-payment-row > div {
  display: flex;
  flex-direction: column;

  gap: 4px;
}

.service-payment-row span {
  color: #94a3b8;

  font-size: 10px;
}

.service-payment-row strong {
  color: #334155;

  font-size: 12px;
}

/* =====================================================
   STATUS MODAL
===================================================== */

.service-status-modal-body {
  padding: 20px;
}

.service-status-booking-info {
  display: flex;

  align-items: center;

  gap: 11px;

  padding: 12px;

  border:
    1px solid #e2e8f0;

  border-radius: 10px;

  background: #fafcff;

  margin-bottom: 14px;
}

.service-status-booking-icon {
  width: 39px;
  height: 39px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 10px;

  background: #eff6ff;

  color: #2563eb;
}

.service-status-booking-info div:last-child {
  display: flex;
  flex-direction: column;

  gap: 3px;
}

.service-status-booking-info strong {
  color: #334155;

  font-size: 12px;
}

.service-status-booking-info span {
  color: #94a3b8;

  font-size: 10px;
}

.service-status-current {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 12px;

  margin-bottom: 19px;

  color: #64748b;

  font-size: 11px;

  font-weight: 650;
}

.service-status-field {
  margin-bottom: 17px;
}

.service-status-field label {
  display: flex;

  align-items: center;

  justify-content: space-between;

  margin-bottom: 7px;

  color: #334155;

  font-size: 11px;

  font-weight: 750;
}

.service-status-field label span {
  color: #94a3b8;

  font-size: 9px;

  font-weight: 500;
}

.service-status-select-wrapper {
  position: relative;
}

.service-status-field textarea {
  width: 100%;

  min-height: 105px;

  resize: vertical;

  padding: 11px;

  border:
    1px solid #dbe3ef;

  border-radius: 9px;

  outline: none;

  color: #334155;

  background: #ffffff;

  font-family: inherit;

  font-size: 12px;

  line-height: 1.5;
}

.service-status-field textarea:focus,
.service-status-select-wrapper select:focus {
  border-color: #93c5fd;

  box-shadow:
    0 0 0 3px
    rgba(37, 99, 235, .08);
}

.service-status-field small {
  display: block;

  margin-top: 4px;

  text-align: right;

  color: #94a3b8;

  font-size: 9px;
}

.service-cancel-warning {
  display: flex;

  align-items: flex-start;

  gap: 9px;

  padding: 11px;

  margin-bottom: 17px;

  border:
    1px solid #fecaca;

  border-radius: 9px;

  background: #fef2f2;

  color: #dc2626;
}

.service-cancel-warning > svg {
  min-width: 18px;

  margin-top: 1px;
}

.service-cancel-warning div {
  display: flex;

  flex-direction: column;

  gap: 3px;
}

.service-cancel-warning strong {
  font-size: 11px;
}

.service-cancel-warning span {
  color: #b91c1c;

  font-size: 10px;

  line-height: 1.5;
}

.service-status-actions {
  display: flex;

  justify-content: flex-end;

  gap: 8px;

  padding-top: 3px;
}

.service-status-cancel-btn,
.service-status-save-btn {
  min-height: 39px;

  padding:
    0 14px;

  border-radius: 8px;

  font-family: inherit;

  font-size: 11px;

  font-weight: 750;

  cursor: pointer;
}

.service-status-cancel-btn {
  border:
    1px solid #dbe3ef;

  background: #ffffff;

  color: #475569;
}

.service-status-cancel-btn:hover {
  background: #f8fafc;
}

.service-status-save-btn {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  gap: 7px;

  border:
    1px solid #2563eb;

  background: #2563eb;

  color: #ffffff;
}

.service-status-save-btn:hover:not(:disabled) {
  background: #1d4ed8;
}

.service-status-save-btn.danger {
  border-color: #dc2626;

  background: #dc2626;
}

.service-status-save-btn.danger:hover:not(:disabled) {
  background: #b91c1c;
}

.service-status-save-btn:disabled,
.service-status-cancel-btn:disabled {
  opacity: .6;

  cursor: not-allowed;
}

/* =====================================================
   SPIN
===================================================== */

.service-spin {
  animation:
    serviceSpin
    .75s linear infinite;
}

@keyframes serviceSpin {
  to {
    transform:
      rotate(360deg);
  }
}

/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 1200px) {

  .service-stat-grid {
    grid-template-columns:
      repeat(3, 1fr);
  }

}

@media (max-width: 800px) {

  .service-page-header {
    flex-direction: column;
  }

  .service-filter-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .service-search {
    max-width: none;
  }

  .service-filter-select {
    width: 100%;
  }

  .service-stat-grid {
    grid-template-columns:
      repeat(2, 1fr);
  }

  .service-detail-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 560px) {

  .service-stat-grid {
    grid-template-columns: 1fr;
  }

  .service-detail-status-row {
    align-items: flex-start;
    flex-direction: column;
  }

  .service-payment-row {
    grid-template-columns: 1fr;
  }

  .service-modal-overlay {
    padding: 12px;
  }

  .service-details-modal,
  .service-status-modal {
    max-height:
      calc(100vh - 24px);
  }

  .service-status-actions {
    flex-direction: column-reverse;
  }

  .service-status-actions button {
    width: 100%;
  }

}

`;