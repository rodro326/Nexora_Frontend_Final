import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Package,
  User,
  MapPin,
  CreditCard,
  Truck,
  UserRoundCog,
  Clock3,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

// Raw CSS for the whole page
const styles = `
  .od-page {
    min-height: 100%;
    background: #f8fafc;
    padding: 16px;
  }

  @media (min-width: 640px) {
    .od-page {
      padding: 24px;
    }
  }

  @media (min-width: 1024px) {
    .od-page {
      padding: 32px;
    }
  }

  /* Loading */
  .od-loading-wrap {
    display: flex;
    min-height: 400px;
    align-items: center;
    justify-content: center;
    background: #f8fafc;
  }

  .od-loading-inner {
    text-align: center;
  }

  .od-spinner {
    margin: 0 auto;
    height: 40px;
    width: 40px;
    border-radius: 9999px;
    border: 4px solid #e2e8f0;
    border-top-color: #2563eb;
    animation: od-spin 0.7s linear infinite;
  }

  @keyframes od-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .od-loading-text {
    margin-top: 16px;
    font-size: 14px;
    font-weight: 700;
    color: #64748b;
  }

  /* Error */
  .od-error-page {
    min-height: 100%;
    background: #f8fafc;
    padding: 24px;
  }

  .od-error-banner {
    margin-bottom: 24px;
    border-radius: 12px;
    border: 1px solid #fecaca;
    background: #fef2f2;
    padding: 16px;
  }

  .od-error-banner p {
    font-size: 14px;
    font-weight: 700;
    color: #b91c1c;
  }

  .od-error-box {
    border-radius: 16px;
    border: 1px solid #fecaca;
    background: #fef2f2;
    padding: 24px;
  }

  .od-error-box p {
    font-weight: 700;
    color: #b91c1c;
  }

  /* Back link */
  .od-back-link {
    display: inline-flex;
    cursor: pointer;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 700;
    color: #64748b;
    background: none;
    border: none;
    padding: 0;
    transition: color 0.15s ease;
  }

  .od-back-link:hover {
    color: #2563eb;
  }

  .od-back-link--error {
    margin-bottom: 24px;
  }

  .od-back-link--header {
    margin-bottom: 16px;
  }

  /* Header */
  .od-header {
    margin-bottom: 24px;
  }

  .od-header-row {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  @media (min-width: 1024px) {
    .od-header-row {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }

  .od-header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .od-header-icon {
    display: flex;
    height: 48px;
    width: 48px;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    background: #dbeafe;
    flex-shrink: 0;
  }

  .od-header-icon svg {
    color: #2563eb;
  }

  .od-header-eyebrow {
    font-size: 14px;
    font-weight: 600;
    color: #94a3b8;
  }

  .od-header-title {
    margin-top: 4px;
    font-size: 24px;
    font-weight: 800;
    color: #0f172a;
  }

  .od-header-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .od-status-badge {
    border-radius: 9999px;
    border: 1px solid;
    padding: 8px 16px;
    font-size: 14px;
    font-weight: 800;
    text-transform: capitalize;
  }

  .od-status-confirmed {
    border-color: #bfdbfe;
    background: #eff6ff;
    color: #1d4ed8;
  }

  .od-status-processing {
    border-color: #c7d2fe;
    background: #eef2ff;
    color: #4338ca;
  }

  .od-status-assigned {
    border-color: #e9d5ff;
    background: #faf5ff;
    color: #7e22ce;
  }

  .od-status-completed {
    border-color: #bbf7d0;
    background: #f0fdf4;
    color: #15803d;
  }

  .od-status-cancelled {
    border-color: #fecaca;
    background: #fef2f2;
    color: #b91c1c;
  }

  .od-status-refunded {
    border-color: #fde68a;
    background: #fffbeb;
    color: #b45309;
  }

  .od-status-pending {
    border-color: #fde68a;
    background: #fffbeb;
    color: #b45309;
  }

  /* Summary cards */
  .od-summary-grid {
    margin-bottom: 24px;
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr;
  }

  @media (min-width: 640px) {
    .od-summary-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 1280px) {
    .od-summary-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  .od-summary-card {
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 20px;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }

  .od-summary-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .od-summary-icon {
    display: flex;
    height: 40px;
    width: 40px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }

  .od-summary-icon--blue {
    background: #eff6ff;
  }

  .od-summary-icon--blue svg {
    color: #2563eb;
  }

  .od-summary-icon--green {
    background: #f0fdf4;
  }

  .od-summary-icon--green svg {
    color: #16a34a;
  }

  .od-summary-icon--purple {
    background: #faf5ff;
  }

  .od-summary-icon--purple svg {
    color: #9333ea;
  }

  .od-summary-icon--orange {
    background: #fff7ed;
  }

  .od-summary-icon--orange svg {
    color: #ea580c;
  }

  .od-summary-label {
    font-size: 12px;
    font-weight: 600;
    color: #94a3b8;
  }

  .od-summary-value {
    margin-top: 4px;
    font-size: 14px;
    font-weight: 700;
    color: #1e293b;
  }

  .od-summary-value--lg {
    margin-top: 4px;
    font-size: 20px;
    font-weight: 800;
    color: #0f172a;
  }

  .od-summary-value--cap {
    text-transform: capitalize;
  }

  .od-summary-sub {
    font-size: 12px;
    font-weight: 700;
    color: #16a34a;
    text-transform: capitalize;
  }

  /* Main grid */
  .od-main-grid {
    display: grid;
    gap: 24px;
    grid-template-columns: 1fr;
  }

  @media (min-width: 1280px) {
    .od-main-grid {
      grid-template-columns: 1fr 380px;
    }
  }

  .od-col {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* Card */
  .od-card {
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  }

  .od-card--clip {
    overflow: hidden;
  }

  .od-card-header {
    border-bottom: 1px solid #f1f5f9;
    padding: 20px;
  }

  .od-card-header-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .od-card-icon {
    display: flex;
    height: 40px;
    width: 40px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }

  .od-card-icon--blue {
    background: #eff6ff;
  }

  .od-card-icon--blue svg {
    color: #2563eb;
  }

  .od-card-icon--red {
    background: #fef2f2;
  }

  .od-card-icon--red svg {
    color: #ef4444;
  }

  .od-card-icon--purple {
    background: #faf5ff;
  }

  .od-card-icon--purple svg {
    color: #9333ea;
  }

  .od-card-icon--indigo {
    background: #eef2ff;
  }

  .od-card-icon--indigo svg {
    color: #4f46e5;
  }

  .od-card-title {
    font-weight: 800;
    color: #0f172a;
  }

  .od-card-subtitle {
    font-size: 12px;
    color: #94a3b8;
  }

  .od-card-body {
    padding: 20px;
  }

  /* Customer info */
  .od-info-grid {
    display: grid;
    gap: 20px;
    grid-template-columns: 1fr;
  }

  @media (min-width: 640px) {
    .od-info-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .od-info-label {
    font-size: 12px;
    font-weight: 600;
    color: #94a3b8;
  }

  .od-info-value {
    margin-top: 4px;
    font-weight: 700;
    color: #1e293b;
  }

  .od-info-value--email {
    margin-top: 4px;
    font-weight: 600;
    color: #334155;
    word-break: break-all;
  }

  /* Delivery */
  .od-delivery-address {
    font-weight: 700;
    color: #1e293b;
  }

  .od-delivery-meta {
    margin-top: 8px;
    font-size: 14px;
    color: #64748b;
  }

  /* Table */
  .od-table-wrap {
    overflow-x: auto;
  }

  .od-table {
    width: 100%;
    min-width: 650px;
    border-collapse: collapse;
  }

  .od-table thead tr {
    border-bottom: 1px solid #f1f5f9;
    background: #f8fafc;
  }

  .od-table th {
    padding: 16px 20px;
    text-align: left;
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
    color: #64748b;
  }

  .od-table th.od-th-center {
    text-align: center;
  }

  .od-table th.od-th-right {
    text-align: right;
  }

  .od-table tbody tr {
    border-bottom: 1px solid #f1f5f9;
  }

  .od-table tbody tr:last-child {
    border-bottom: 0;
  }

  .od-table td {
    padding: 20px;
  }

  .od-product-name {
    font-weight: 800;
    color: #1e293b;
  }

  .od-product-sku {
    margin-top: 4px;
    font-size: 12px;
    color: #94a3b8;
  }

  .od-td-center {
    text-align: center;
    font-weight: 600;
    color: #334155;
  }

  .od-td-center--bold {
    text-align: center;
    font-weight: 700;
    color: #334155;
  }

  .od-td-right {
    text-align: right;
    font-weight: 800;
    color: #0f172a;
  }

  .od-table-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #f1f5f9;
    background: #f8fafc;
    padding: 20px;
  }

  .od-table-total-label {
    font-weight: 700;
    color: #475569;
  }

  .od-table-total-value {
    font-size: 20px;
    font-weight: 800;
    color: #0f172a;
  }

  /* Select */
  .od-select-wrap {
    position: relative;
    margin-top: 20px;
  }

  .od-select {
    width: 100%;
    appearance: none;
    -webkit-appearance: none;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    padding: 12px 40px 12px 16px;
    font-size: 14px;
    font-weight: 700;
    text-transform: capitalize;
    color: #334155;
    outline: none;
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .od-select:focus {
    border-color: #3b82f6;
    background: #ffffff;
  }

  .od-select:disabled {
    cursor: not-allowed;
    opacity: 0.65;
    background: #f1f5f9;
  }

  .od-select-chevron {
    pointer-events: none;
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #94a3b8;
  }

  .od-select-hint {
    margin-top: 12px;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 12px;
    line-height: 1.25rem;
    color: #94a3b8;
  }

  .od-select-hint svg {
    margin-top: 2px;
    flex-shrink: 0;
  }

  .od-select-hint--locked {
    color: #b45309;
    font-weight: 700;
  }

  /* Current technician */
  .od-current-tech-box {
    margin-top: 20px;
    border-radius: 12px;
    background: #f8fafc;
    padding: 16px;
  }

  .od-current-tech-label {
    font-size: 12px;
    font-weight: 600;
    color: #94a3b8;
  }

  .od-current-tech-name {
    margin-top: 4px;
    font-weight: 800;
    color: #1e293b;
  }

  /* Technician toggle */
  .od-tech-toggle {
    margin-top: 16px;
    display: flex;
    width: 100%;
    cursor: pointer;
    align-items: center;
    justify-content: space-between;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 12px 16px;
    font-size: 14px;
    font-weight: 700;
    color: #334155;
    transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
  }

  .od-tech-toggle:hover {
    border-color: #93c5fd;
    background: #eff6ff;
    color: #2563eb;
  }

  .od-tech-toggle:disabled {
    cursor: not-allowed;
    opacity: 0.6;
    background: #f8fafc;
  }

  .od-tech-list {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .od-tech-empty {
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    padding: 16px;
  }

  .od-tech-empty p {
    font-size: 14px;
    font-weight: 700;
    color: #64748b;
  }

  .od-tech-item {
    width: 100%;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
    background: #ffffff;
    padding: 16px;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .od-tech-item:hover {
    border-color: #93c5fd;
    background: #eff6ff;
  }

  .od-tech-item--disabled {
    width: 100%;
    border-radius: 12px;
    border: 1px solid #f1f5f9;
    background: #f8fafc;
    padding: 16px;
    text-align: left;
    cursor: not-allowed;
    opacity: 0.5;
  }

  .od-tech-item-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .od-tech-name {
    font-weight: 800;
    color: #1e293b;
  }

  .od-tech-spec {
    margin-top: 4px;
    font-size: 12px;
    color: #64748b;
  }

  .od-tech-phone {
    margin-top: 4px;
    font-size: 12px;
    color: #94a3b8;
  }

  .od-tech-status {
    border-radius: 9999px;
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 700;
  }

  .od-tech-status--active {
    background: #f0fdf4;
    color: #15803d;
  }

  .od-tech-status--inactive {
    background: #fef2f2;
    color: #dc2626;
  }

  /* Success box */
  .od-success-box {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 12px;
    border: 1px solid #bbf7d0;
    background: #f0fdf4;
    padding: 12px;
  }

  .od-success-box svg {
    color: #16a34a;
  }

  .od-success-box p {
    font-size: 12px;
    font-weight: 700;
    color: #15803d;
  }

  /* Locked box */
  .od-locked-box {
    margin-top: 16px;
    border-radius: 12px;
    border: 1px solid #fde68a;
    background: #fffbeb;
    padding: 12px 14px;
  }

  .od-locked-box p {
    font-size: 12px;
    line-height: 1.25rem;
    font-weight: 700;
    color: #b45309;
  }
`;

export default function OrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [technicians, setTechnicians] = useState([]);

  const [orderStatus, setOrderStatus] = useState("pending");
  const [technician, setTechnician] = useState(null);

  const [showTechnicians, setShowTechnicians] = useState(false);

  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);

  const [error, setError] = useState("");

  // API URL
  const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:8003/api";

  // Auth headers
  const getHeaders = () => {
    const token =
      localStorage.getItem("admin_token") ||
      localStorage.getItem("token") ||
      localStorage.getItem("technician_token");

    return {
      Accept: "application/json",
      "Content-Type": "application/json",

      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
    };
  };

  // Get order
  const fetchOrder = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/admin/orders/${id}`,
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load order."
        );
      }

      if (!data.success) {
        throw new Error(
          data.message || "Failed to load order."
        );
      }

      const fetchedOrder = data.order;

      setOrder(fetchedOrder);

      const backendOrderStatus = String(
        fetchedOrder?.order_status || "pending"
      ).toLowerCase();

      const backendPaymentStatus = String(
        fetchedOrder?.payment_status || ""
      ).toLowerCase();

      // Refunded payment should display as Refunded
      // Cancelled order should display as Cancelled
      if (backendPaymentStatus === "refunded") {
        setOrderStatus("refunded");
      } else if (backendOrderStatus === "cancelled") {
        setOrderStatus("cancelled");
      } else {
        setOrderStatus(backendOrderStatus);
      }

      setTechnician(
        fetchedOrder?.technician || null
      );
    } catch (err) {
      console.error("Order fetch error:", err);

      setError(
        err.message || "Failed to load order."
      );
    } finally {
      setLoading(false);
    }
  };

  // Get technicians
  const fetchTechnicians = async () => {
    try {
      const response = await fetch(
        `${API_URL}/technicians`,
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to load technicians."
        );
      }

      if (Array.isArray(data)) {
        setTechnicians(data);
      } else if (
        Array.isArray(data.technicians)
      ) {
        setTechnicians(data.technicians);
      } else if (
        Array.isArray(data.data)
      ) {
        setTechnicians(data.data);
      } else {
        setTechnicians([]);
      }
    } catch (err) {
      console.error(
        "Technician fetch error:",
        err
      );

      setTechnicians([]);
    }
  };

  // Load data
  useEffect(() => {
    fetchOrder();
    fetchTechnicians();
  }, [id]);

  // Format money
  const formatMoney = (amount) => {
    return `৳${Number(
      amount || 0
    ).toLocaleString("en-BD")}`;
  };

  // Format date
  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    const parsedDate = new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return date;
    }

    return parsedDate.toLocaleString(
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

  // Get order notes
  const getOrderNotes = () => {
    if (!order?.notes) {
      return {};
    }

    if (
      typeof order.notes === "object"
    ) {
      return order.notes;
    }

    try {
      const parsed =
        JSON.parse(order.notes);

      return parsed || {};
    } catch {
      return {};
    }
  };

  const notes = getOrderNotes();

  // =========================================================
  // ORDER LOCK
  // =========================================================
  // Cancelled, Refunded and Completed orders
  // cannot be modified from this page.
  // =========================================================

  const backendOrderStatus = String(
    order?.order_status || ""
  ).trim().toLowerCase();

  const backendPaymentStatus = String(
    order?.payment_status || ""
  ).trim().toLowerCase();

  const isCompleted =
    backendOrderStatus === "completed";

  const isOrderLocked =
    isCompleted ||
    backendOrderStatus === "cancelled" ||
    backendOrderStatus === "refunded" ||
    backendPaymentStatus === "refunded";

  // Payment
  const paymentMethod =
    notes.payment_method ||
    order?.payment_method ||
    "N/A";

  // Status style
  const getStatusStyle = (status) => {
    switch (
      String(status || "").toLowerCase()
    ) {
      case "confirmed":
        return "od-status-confirmed";

      case "processing":
        return "od-status-processing";

      case "assigned":
        return "od-status-assigned";

      case "completed":
        return "od-status-completed";

      case "cancelled":
        return "od-status-cancelled";

      case "refunded":
        return "od-status-refunded";

      default:
        return "od-status-pending";
    }
  };

  // Assign technician
  const handleAssignTechnician =
    async (selectedTechnician) => {
      // Completed / Cancelled / Refunded
      // orders cannot be assigned.
      if (isOrderLocked) {
        return;
      }

      if (!selectedTechnician) {
        return;
      }

      try {
        setAssigning(true);
        setError("");

        const response = await fetch(
          `${API_URL}/admin/orders/${id}/assign-technician`,
          {
            method: "PATCH",
            headers: getHeaders(),

            body: JSON.stringify({
              technician_id:
                selectedTechnician.id,
            }),
          }
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to assign technician."
          );
        }

        if (!data.success) {
          throw new Error(
            data.message ||
              "Failed to assign technician."
          );
        }

        setOrder(data.order);

        const updatedOrderStatus =
          String(
            data.order?.order_status ||
              "assigned"
          ).toLowerCase();

        const updatedPaymentStatus =
          String(
            data.order?.payment_status ||
              ""
          ).toLowerCase();

        if (
          updatedPaymentStatus ===
          "refunded"
        ) {
          setOrderStatus("refunded");
        } else if (
          updatedOrderStatus ===
          "cancelled"
        ) {
          setOrderStatus("cancelled");
        } else {
          setOrderStatus(
            updatedOrderStatus
          );
        }

        setTechnician(
          data.order?.technician ||
            selectedTechnician
        );

        setShowTechnicians(false);
      } catch (err) {
        console.error(
          "Assign technician error:",
          err
        );

        setError(
          err.message ||
            "Failed to assign technician."
        );
      } finally {
        setAssigning(false);
      }
    };

  // Loading
  if (loading) {
    return (
      <div className="od-loading-wrap">
        <style>{styles}</style>

        <div className="od-loading-inner">
          <div className="od-spinner" />

          <p className="od-loading-text">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  // Error
  if (error && !order) {
    return (
      <div className="od-error-page">
        <style>{styles}</style>

        <button
          type="button"
          onClick={() =>
            navigate("/admin/orders")
          }
          className="od-back-link od-back-link--error"
        >
          <ArrowLeft size={17} />

          Back to Orders
        </button>

        <div className="od-error-box">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return null;
  }

  // Delivery data
  const deliveryAddress =
    notes.delivery_address ||
    notes.address ||
    order.delivery_address ||
    "No delivery address available";

  const deliveryArea =
    notes.area ||
    order.area ||
    "";

  const deliveryCity =
    notes.city ||
    order.city ||
    "";

  return (
    <div className="od-page">
      <style>{styles}</style>

      {/* Error */}
      {error && (
        <div className="od-error-banner">
          <p>{error}</p>
        </div>
      )}

      {/* Header */}
      <div className="od-header">
        <button
          type="button"
          onClick={() =>
            navigate("/admin/orders")
          }
          className="od-back-link od-back-link--header"
        >
          <ArrowLeft size={17} />

          Back to Orders
        </button>

        <div className="od-header-row">
          <div className="od-header-left">
            <div className="od-header-icon">
              <Package size={25} />
            </div>

            <div>
              <p className="od-header-eyebrow">
                Order Details
              </p>

              <h1 className="od-header-title">
                {order.order_number ||
                  `Order #${order.id}`}
              </h1>
            </div>
          </div>

          <div className="od-header-right">
            <span
              className={`od-status-badge ${getStatusStyle(
                orderStatus
              )}`}
            >
              {orderStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="od-summary-grid">
        {/* Order Date */}
        <div className="od-summary-card">
          <div className="od-summary-row">
            <div className="od-summary-icon od-summary-icon--blue">
              <Clock3 size={19} />
            </div>

            <div>
              <p className="od-summary-label">
                Order Date
              </p>

              <p className="od-summary-value">
                {formatDate(
                  order.created_at
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="od-summary-card">
          <div className="od-summary-row">
            <div className="od-summary-icon od-summary-icon--green">
              <CreditCard size={19} />
            </div>

            <div>
              <p className="od-summary-label">
                Payment
              </p>

              <p className="od-summary-value od-summary-value--cap">
                {paymentMethod}
              </p>

              <span className="od-summary-sub">
                {order.payment_status ||
                  "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="od-summary-card">
          <div className="od-summary-row">
            <div className="od-summary-icon od-summary-icon--purple">
              <Package size={19} />
            </div>

            <div>
              <p className="od-summary-label">
                Total Amount
              </p>

              <p className="od-summary-value--lg">
                {formatMoney(
                  order.total_amount
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Technician */}
        <div className="od-summary-card">
          <div className="od-summary-row">
            <div className="od-summary-icon od-summary-icon--orange">
              <UserRoundCog size={19} />
            </div>

            <div>
              <p className="od-summary-label">
                Technician
              </p>

              <p className="od-summary-value">
                {technician?.name ||
                  "Not Assigned"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="od-main-grid">
        {/* LEFT */}
        <div className="od-col">
          {/* Customer Information */}
          <div className="od-card">
            <div className="od-card-header">
              <div className="od-card-header-row">
                <div className="od-card-icon od-card-icon--blue">
                  <User size={20} />
                </div>

                <div>
                  <h2 className="od-card-title">
                    Customer Information
                  </h2>

                  <p className="od-card-subtitle">
                    Customer details
                  </p>
                </div>
              </div>
            </div>

            <div className="od-card-body od-info-grid">
              <div>
                <p className="od-info-label">
                  Name
                </p>

                <p className="od-info-value">
                  {order.customer?.name ||
                    "N/A"}
                </p>
              </div>

              <div>
                <p className="od-info-label">
                  Email
                </p>

                <p className="od-info-value--email">
                  {order.customer?.email ||
                    "N/A"}
                </p>
              </div>

              <div>
                <p className="od-info-label">
                  Phone
                </p>

                <p className="od-info-value">
                  {order.customer?.phone ||
                    "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Information */}
          <div className="od-card">
            <div className="od-card-header">
              <div className="od-card-header-row">
                <div className="od-card-icon od-card-icon--red">
                  <MapPin size={20} />
                </div>

                <div>
                  <h2 className="od-card-title">
                    Delivery Information
                  </h2>

                  <p className="od-card-subtitle">
                    Customer delivery address
                  </p>
                </div>
              </div>
            </div>

            <div className="od-card-body">
              <p className="od-delivery-address">
                {deliveryAddress}
              </p>

              {(deliveryArea ||
                deliveryCity) && (
                <p className="od-delivery-meta">
                  {deliveryArea}

                  {deliveryArea &&
                  deliveryCity
                    ? ", "
                    : ""}

                  {deliveryCity}
                </p>
              )}
            </div>
          </div>

          {/* Ordered Products */}
          <div className="od-card od-card--clip">
            <div className="od-card-header">
              <div className="od-card-header-row">
                <div className="od-card-icon od-card-icon--purple">
                  <ShoppingBagIcon />
                </div>

                <div>
                  <h2 className="od-card-title">
                    Ordered Products
                  </h2>

                  <p className="od-card-subtitle">
                    Products included in this order
                  </p>
                </div>
              </div>
            </div>

            <div className="od-table-wrap">
              <table className="od-table">
                <thead>
                  <tr>
                    <th>
                      Product
                    </th>

                    <th className="od-th-center">
                      Price
                    </th>

                    <th className="od-th-center">
                      Qty
                    </th>

                    <th className="od-th-right">
                      Subtotal
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {Array.isArray(
                    order.items
                  ) &&
                    order.items.map(
                      (item) => {
                        const product =
                          item.product;

                        return (
                          <tr
                            key={item.id}
                          >
                            <td>
                              <div>
                                <p className="od-product-name">
                                  {product?.name ||
                                    item.name ||
                                    "Product"}
                                </p>

                                <p className="od-product-sku">
                                  SKU:{" "}
                                  {product?.sku ||
                                    item.sku ||
                                    "N/A"}
                                </p>
                              </div>
                            </td>

                            <td className="od-td-center">
                              {formatMoney(
                                item.unit_price ??
                                  item.price
                              )}
                            </td>

                            <td className="od-td-center--bold">
                              {item.quantity ||
                                0}
                            </td>

                            <td className="od-td-right">
                              {formatMoney(
                                item.subtotal
                              )}
                            </td>
                          </tr>
                        );
                      }
                    )}
                </tbody>
              </table>
            </div>

            <div className="od-table-footer">
              <span className="od-table-total-label">
                Total
              </span>

              <span className="od-table-total-value">
                {formatMoney(
                  order.total_amount
                )}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="od-col">
          {/* Order Status */}
          <div className="od-card od-card-body">
            <div className="od-card-header-row">
              <div className="od-card-icon od-card-icon--indigo">
                <Truck size={20} />
              </div>

              <div>
                <h2 className="od-card-title">
                  Order Status
                </h2>

                <p className="od-card-subtitle">
                  Manage order progress
                </p>
              </div>
            </div>

            <div className="od-select-wrap">
              <select
                value={orderStatus}
                disabled={isOrderLocked}
                onChange={(e) => {
                  if (isOrderLocked) {
                    return;
                  }

                  setOrderStatus(
                    e.target.value
                  );
                }}
                className="od-select"
              >
                <option value="pending">
                  Pending
                </option>

                <option value="confirmed">
                  Confirmed
                </option>

                <option value="processing">
                  Processing
                </option>

                <option value="assigned">
                  Assigned
                </option>

                <option value="completed">
                  Completed
                </option>

                <option value="cancelled">
                  Cancelled
                </option>

                <option value="refunded">
                  Refunded
                </option>
              </select>

              <ChevronDown
                size={18}
                className="od-select-chevron"
              />
            </div>

            {isOrderLocked ? (
              <div className="od-locked-box">
                <p>
                  {isCompleted
                    ? "This order has been completed. Order status and technician assignment are locked."
                    : orderStatus ===
                      "refunded"
                    ? "This order has been refunded. Order status and technician assignment are locked."
                    : "This order has been cancelled. Order status and technician assignment are locked."}
                </p>
              </div>
            ) : (
              <p className="od-select-hint">
                <AlertCircle size={15} />

                Status is loaded from
                the backend.
              </p>
            )}
          </div>

          {/* Assign Technician */}
          <div className="od-card od-card-body">
            <div className="od-card-header-row">
              <div className="od-card-icon od-card-icon--purple">
                <UserRoundCog size={20} />
              </div>

              <div>
                <h2 className="od-card-title">
                  Assign Technician
                </h2>

                <p className="od-card-subtitle">
                  Assign this order to a technician
                </p>
              </div>
            </div>

            {/* Current Technician */}
            <div className="od-current-tech-box">
              <p className="od-current-tech-label">
                Currently Assigned
              </p>

              <p className="od-current-tech-name">
                {technician?.name ||
                  "No technician assigned"}
              </p>
            </div>

            {/* Technician Button */}
            <button
              type="button"
              disabled={
                assigning ||
                isOrderLocked
              }
              onClick={() => {
                if (isOrderLocked) {
                  return;
                }

                setShowTechnicians(
                  !showTechnicians
                );
              }}
              className="od-tech-toggle"
            >
              <span>
                {isOrderLocked
                  ? "Technician Assignment Locked"
                  : assigning
                  ? "Assigning..."
                  : "Select Technician"}
              </span>

              {!isOrderLocked && (
                <ChevronDown size={18} />
              )}
            </button>

            {/* Technicians */}
            {!isOrderLocked &&
              showTechnicians && (
                <div className="od-tech-list">
                  {technicians.length ===
                  0 ? (
                    <div className="od-tech-empty">
                      <p>
                        No technicians found.
                      </p>
                    </div>
                  ) : (
                    technicians.map(
                      (item) => {
                        const status =
                          String(
                            item.status || ""
                          ).toLowerCase();

                        const isActive =
                          status ===
                            "active" ||
                          status ===
                            "available";

                        return (
                          <button
                            key={item.id}
                            type="button"
                            disabled={
                              !isActive ||
                              assigning
                            }
                            onClick={() =>
                              handleAssignTechnician(
                                item
                              )
                            }
                            className={
                              !isActive
                                ? "od-tech-item--disabled"
                                : "od-tech-item"
                            }
                          >
                            <div className="od-tech-item-row">
                              <div>
                                <p className="od-tech-name">
                                  {item.name ||
                                    "Technician"}
                                </p>

                                <p className="od-tech-spec">
                                  {item.specialization ||
                                    "Technician"}
                                </p>

                                <p className="od-tech-phone">
                                  {item.phone ||
                                    "N/A"}
                                </p>
                              </div>

                              <span
                                className={`od-tech-status ${
                                  isActive
                                    ? "od-tech-status--active"
                                    : "od-tech-status--inactive"
                                }`}
                              >
                                {item.status ||
                                  "Unknown"}
                              </span>
                            </div>
                          </button>
                        );
                      }
                    )
                  )}
                </div>
              )}

            {/* Success */}
            {technician &&
              !isOrderLocked && (
                <div className="od-success-box">
                  <CheckCircle2 size={17} />

                  <p>
                    Technician assigned successfully.
                  </p>
                </div>
              )}

            {/* Locked message */}
            {isOrderLocked && (
              <div className="od-locked-box">
                <p>
                  {isCompleted
                    ? "This order has been completed. Technician assignment cannot be changed."
                    : orderStatus ===
                      "refunded"
                    ? "Technician cannot be assigned to a refunded order."
                    : "Technician cannot be assigned to a cancelled order."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Small shopping bag icon
function ShoppingBagIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: "#9333ea" }}
    >
      <path d="M6 2l1 4h10l1-4" />
      <path d="M5 6h14l1 16H4L5 6z" />
      <path d="M9 10a3 3 0 0 0 6 0" />
    </svg>
  );
}