import { useEffect, useMemo, useState } from "react";

import {
  CreditCard,
  RefreshCw,
  Search,
  Filter,
  ChevronDown,
  Eye,
  CheckCircle,
  Wallet,
} from "lucide-react";

// =====================================================
// ADMIN PAYMENTS
// =====================================================

export default function PaymentsRefunds() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [paymentStatusFilter, setPaymentStatusFilter] =
    useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const API_URL = "http://127.0.0.1:8003/api";

  // =====================================================
  // ADMIN TOKEN
  // =====================================================

  const getAdminToken = () => {
    const token = localStorage.getItem("admin_token");

    if (!token) {
      throw new Error("Admin authentication token not found.");
    }

    return token;
  };

  // =====================================================
  // API REQUEST
  // =====================================================

  const apiRequest = async (endpoint, options = {}) => {
    const token = getAdminToken();

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,

      headers: {
        Accept: "application/json",

        ...(options.body
          ? {
              "Content-Type": "application/json",
            }
          : {}),

        ...(options.headers || {}),

        Authorization: `Bearer ${token}`,
      },
    });

    let data = null;

    try {
      data = await response.json();
    } catch {
      data = null;
    }

    return {
      response,
      data,
    };
  };

  // =====================================================
  // EXTRACT PAYMENT ARRAY
  // =====================================================

  const extractArray = (data) => {
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.payments)) {
      return data.payments;
    }

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    return [];
  };

  // =====================================================
  // LOAD PAYMENTS
  // =====================================================

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await apiRequest("/admin/payments", {
        method: "GET",
      });

      if (!result.response.ok) {
        throw new Error(
          result.data?.message ||
            result.data?.error ||
            `Unable to load payments. Server returned ${result.response.status}.`
        );
      }

      if (result.data?.success === false) {
        throw new Error(
          result.data?.message ||
            "Failed to load payments."
        );
      }

      const paymentData = extractArray(result.data);

      setPayments(paymentData);
    } catch (err) {
      console.error("Admin payments error:", err);

      setPayments([]);

      setError(
        err?.message ||
          "Something went wrong while loading payments."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    fetchPayments();
  }, []);

  // =====================================================
  // PAYMENT TYPE
  // =====================================================

  const getPaymentType = (payment) => {
    if (payment.payment_type_label) {
      return payment.payment_type_label;
    }

    if (payment.payment_type === "cod") {
      return "Cash on Delivery";
    }

    if (payment.payment_type === "online") {
      return "Online Banking";
    }

    const paymentMethod =
      payment.payment_method ||
      payment.paymentMethod ||
      payment.method ||
      "";

    const normalizedType = String(paymentMethod)
      .toLowerCase()
      .trim();

    if (
      normalizedType === "cod" ||
      normalizedType === "cash_on_delivery" ||
      normalizedType === "cash on delivery" ||
      normalizedType === "cash"
    ) {
      return "Cash on Delivery";
    }

    if (
      normalizedType === "online" ||
      normalizedType === "online_banking" ||
      normalizedType === "online banking" ||
      normalizedType === "online-payment" ||
      normalizedType === "card" ||
      normalizedType === "bank"
    ) {
      return "Online Banking";
    }

    return paymentMethod || "Unknown";
  };

  // =====================================================
  // CHECK COD
  // =====================================================

  const isCodPayment = (payment) => {
    return getPaymentType(payment) === "Cash on Delivery";
  };

  // =====================================================
  // CHECK ONLINE
  // =====================================================

  const isOnlinePayment = (payment) => {
    return getPaymentType(payment) === "Online Banking";
  };

  // =====================================================
  // TECHNICIAN RECEIVED
  // =====================================================

  const isTechnicianReceived = (payment) => {
    return (
      payment.technician_received === true ||
      payment.technician_received === 1 ||
      payment.technician_received === "1"
    );
  };

  // =====================================================
  // PAYMENT STATUS
  // =====================================================

  const getStatus = (payment) => {
    const backendStatus = String(
      payment.payment_status || ""
    )
      .toLowerCase()
      .trim();

    // Refunded must stay refunded
    if (backendStatus === "refunded") {
      return "refunded";
    }

    // Backend received
    if (backendStatus === "received") {
      return "received";
    }

    // Old paid records
    if (backendStatus === "paid") {
      return "received";
    }

    // Pending
    if (backendStatus === "pending") {
      return "pending";
    }

    // COD fallback
    if (isCodPayment(payment)) {
      if (isTechnicianReceived(payment)) {
        return "received";
      }

      return "pending";
    }

    return "pending";
  };

  // =====================================================
  // AMOUNT
  // =====================================================

  const getAmount = (payment) => {
    return Number(
      payment.amount ??
        payment.total_amount ??
        payment.totalAmount ??
        0
    );
  };

  // =====================================================
  // TRANSACTION ID
  // =====================================================

  const getTransactionId = (payment) => {
    return (
      payment.transaction_id ||
      payment.transactionId ||
      `PAY-${payment.id}`
    );
  };

  // =====================================================
  // ORDER NUMBER
  // =====================================================

  const getOrderNumber = (payment) => {
    return (
      payment.order_number ||
      payment.orderNumber ||
      payment.order?.order_number ||
      payment.order?.orderNumber ||
      "-"
    );
  };

  // =====================================================
  // CUSTOMER
  // =====================================================

  const getCustomerName = (payment) => {
    return (
      payment.customer?.name ||
      payment.user?.name ||
      payment.customer_name ||
      payment.customerName ||
      payment.name ||
      "Unknown Customer"
    );
  };

  const getCustomerEmail = (payment) => {
    return (
      payment.customer?.email ||
      payment.user?.email ||
      payment.customer_email ||
      payment.customerEmail ||
      payment.email ||
      "-"
    );
  };

  // =====================================================
  // DATE
  // =====================================================

  const getPaymentDate = (payment) => {
    return (
      payment.created_at ||
      payment.createdAt ||
      payment.updated_at ||
      payment.updatedAt
    );
  };

  // =====================================================
  // RECEIVE ONLINE PAYMENT
  // =====================================================

  const receivePayment = async (payment) => {
    // COD cannot be received by admin
    if (!isOnlinePayment(payment)) {
      return;
    }

    const currentStatus = getStatus(payment);

    if (
      currentStatus === "received" ||
      currentStatus === "refunded"
    ) {
      return;
    }

    try {
      setProcessingId(payment.id);
      setError("");

      let result = await apiRequest(
        `/admin/payments/${payment.id}/confirm`,
        {
          method: "PATCH",
        }
      );

      // Fallback for POST
      if (result.response.status === 405) {
        result = await apiRequest(
          `/admin/payments/${payment.id}/confirm`,
          {
            method: "POST",
          }
        );
      }

      if (!result.response.ok) {
        throw new Error(
          result.data?.message ||
            "Failed to receive payment."
        );
      }

      if (result.data?.success === false) {
        throw new Error(
          result.data?.message ||
            "Failed to receive payment."
        );
      }

      await fetchPayments();
    } catch (err) {
      console.error("Receive payment error:", err);

      setError(
        err?.message ||
          "Failed to receive payment."
      );
    } finally {
      setProcessingId(null);
    }
  };

  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (amount) => {
    return `৳${Number(amount || 0).toLocaleString("en-BD")}`;
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return parsedDate.toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getPaymentStatusStyle = (status) => {
    const normalizedStatus = String(status || "")
      .toLowerCase()
      .trim();

    switch (normalizedStatus) {
      case "received":
        return "badge badge-green";

      case "pending":
        return "badge badge-amber";

      case "refunded":
        return "badge badge-blue";

      default:
        return "badge badge-gray";
    }
  };

  // =====================================================
  // PAYMENT TYPE STYLE
  // =====================================================

  const getPaymentTypeStyle = (payment) => {
    const type = getPaymentType(payment);

    if (type === "Cash on Delivery") {
      return "payment-type-badge payment-type-cod";
    }

    if (type === "Online Banking") {
      return "payment-type-badge payment-type-online";
    }

    return "payment-type-badge payment-type-unknown";
  };

  // =====================================================
  // FILTER
  // =====================================================

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchValue = search
        .trim()
        .toLowerCase();

      const transactionId = String(
        getTransactionId(payment)
      ).toLowerCase();

      const orderNumber = String(
        getOrderNumber(payment)
      ).toLowerCase();

      const customerName = String(
        getCustomerName(payment)
      ).toLowerCase();

      const customerEmail = String(
        getCustomerEmail(payment)
      ).toLowerCase();

      const paymentType = String(
        getPaymentType(payment)
      ).toLowerCase();

      const matchesSearch =
        searchValue === "" ||
        transactionId.includes(searchValue) ||
        orderNumber.includes(searchValue) ||
        customerName.includes(searchValue) ||
        customerEmail.includes(searchValue) ||
        paymentType.includes(searchValue);

      const status = getStatus(payment);

      const matchesStatus =
        paymentStatusFilter === "all" ||
        status === paymentStatusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [
    payments,
    search,
    paymentStatusFilter,
  ]);

  // =====================================================
  // RECEIVED AMOUNT ONLY
  // =====================================================

  const receivedAmount = useMemo(() => {
    return payments.reduce((total, payment) => {
      const status = getStatus(payment);

      // ONLY RECEIVED PAYMENT WILL BE ADDED
      if (status !== "received") {
        return total;
      }

      return total + getAmount(payment);
    }, 0);
  }, [payments]);

  // =====================================================
  // RECEIVED COUNT
  // =====================================================

  const receivedCount = useMemo(() => {
    return payments.filter(
      (payment) =>
        getStatus(payment) === "received"
    ).length;
  }, [payments]);

  // =====================================================
  // PENDING COUNT
  // =====================================================

  const pendingCount = useMemo(() => {
    return payments.filter(
      (payment) =>
        getStatus(payment) === "pending"
    ).length;
  }, [payments]);

  // =====================================================
  // PAYMENT CHECK COUNT
  // =====================================================

  const paymentChecksCount = payments.length;

  // =====================================================
  // VIEW PAYMENT
  // =====================================================

  const viewPayment = (payment) => {
    const transaction =
      getTransactionId(payment);

    const order =
      getOrderNumber(payment);

    const amount =
      getAmount(payment);

    const status =
      getStatus(payment);

    const customer =
      getCustomerName(payment);

    const paymentType =
      getPaymentType(payment);

    window.alert(
      `Payment Details\n\n` +
        `Payment ID: ${payment.id}\n` +
        `Transaction: ${transaction}\n` +
        `Order: ${order}\n` +
        `Customer: ${customer}\n` +
        `Payment Type: ${paymentType}\n` +
        `Amount: ${formatMoney(amount)}\n` +
        `Status: ${status}`
    );
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="payments-page">
      <style>{`
        .payments-page {
          min-height: 100%;
          background: #f8fafc;
          padding: 16px;
          box-sizing: border-box;
        }

        .payments-header {
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .payments-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .payments-icon-badge {
          display: flex;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: #dcfce7;
          color: #16a34a;
        }

        .payments-title {
          margin: 0;
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
        }

        .payments-subtitle {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        .refresh-btn {
          display: inline-flex;
          width: fit-content;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #ffffff;
          padding: 12px 16px;
          font-size: 14px;
          font-weight: 700;
          color: #334155;
        }

        .refresh-btn:hover {
          border-color: #86efac;
          background: #f0fdf4;
          color: #15803d;
        }

        .refresh-btn:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .spin {
          animation: payment-spin 1s linear infinite;
        }

        @keyframes payment-spin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        .error-box {
          margin-bottom: 24px;
          border: 1px solid #fecaca;
          border-radius: 16px;
          background: #fef2f2;
          padding: 16px;
        }

        .error-text {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          color: #b91c1c;
        }

        .error-retry {
          margin-top: 8px;
          border: 0;
          background: transparent;
          padding: 0;
          cursor: pointer;
          font-size: 14px;
          font-weight: 700;
          color: #dc2626;
          text-decoration: underline;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-bottom: 24px;
        }

        .summary-card {
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          padding: 20px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .summary-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .summary-label {
          margin: 0;
          font-size: 13px;
          font-weight: 700;
          color: #64748b;
        }

        .summary-value {
          margin: 8px 0 0;
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
        }

        .summary-icon {
          display: flex;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #f1f5f9;
          color: #475569;
        }

        .filter-card {
          margin-bottom: 24px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          padding: 16px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .filter-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .search-wrap,
        .filter-select-wrap {
          position: relative;
        }

        .search-icon,
        .filter-icon {
          position: absolute;
          top: 50%;
          left: 14px;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .search-input,
        .filter-select {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          outline: none;
          background: #f8fafc;
          padding: 12px 40px;
          font-size: 14px;
        }

        .search-input:focus,
        .filter-select:focus {
          border-color: #3b82f6;
          background: #ffffff;
          box-shadow: 0 0 0 4px #eff6ff;
        }

        .filter-select {
          appearance: none;
          cursor: pointer;
          color: #334155;
          font-weight: 500;
        }

        .filter-chevron {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .loading-box,
        .empty-box {
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          padding: 48px;
          text-align: center;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .loading-text {
          margin: 16px 0 0;
          font-size: 14px;
          font-weight: 700;
          color: #475569;
        }

        .empty-icon-wrap {
          display: flex;
          width: 56px;
          height: 56px;
          margin: 0 auto;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          background: #f1f5f9;
          color: #94a3b8;
        }

        .empty-title {
          margin: 16px 0 0;
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .empty-sub {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        .table-wrap {
          overflow: hidden;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        /* Fallback horizontal scroll only kicks in on very narrow
           screens now, because the table itself is set to fill
           100% of the wrapper width instead of forcing 1250px. */
        .table-scroll {
          overflow-x: auto;
          width: 100%;
        }

        .payments-table {
          width: 100%;
          table-layout: fixed;
          border-collapse: collapse;
        }

        /* Column widths so every column stays visible inside the
           card without needing to scroll right on normal screens. */
        .col-transaction { width: 12%; }
        .col-order { width: 12%; }
        .col-customer { width: 18%; }
        .col-type { width: 12%; }
        .col-date { width: 10%; }
        .col-amount { width: 10%; }
        .col-status { width: 9%; }
        .col-action { width: 17%; }

        .payments-table thead tr {
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .payments-table th {
          padding: 12px 10px;
          text-align: left;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          color: #64748b;
          overflow: hidden;
          text-overflow: ellMobileis;
          white-space: nowrap;
        }

        .payments-table tbody tr {
          border-bottom: 1px solid #f1f5f9;
        }

        .payments-table tbody tr:last-child {
          border-bottom: none;
        }

        .payments-table tbody tr:hover {
          background: #f8fafc;
        }

        .payments-table td {
          padding: 12px 10px;
          vertical-align: top;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .cell-strong {
          margin: 0;
          font-weight: 800;
          color: #1e293b;
          font-size: 13px;
          overflow-wrap: break-word;
        }

        .cell-name {
          margin: 0;
          font-weight: 700;
          color: #1e293b;
          font-size: 13px;
          overflow-wrap: break-word;
        }

        .cell-sub {
          margin: 4px 0 0;
          font-size: 11px;
          color: #94a3b8;
          overflow-wrap: break-word;
        }

        .cell-date {
          margin: 0;
          font-size: 13px;
          color: #475569;
        }

        .badge {
          display: inline-flex;
          width: fit-content;
          max-width: 100%;
          border: 1px solid;
          border-radius: 9999px;
          padding: 4px 9px;
          font-size: 11px;
          font-weight: 800;
          text-transform: capitalize;
          white-space: nowrap;
        }

        .badge-green {
          border-color: #86efac;
          background: #dcfce7;
          color: #166534;
        }

        .badge-amber {
          border-color: #fcd34d;
          background: #fef3c7;
          color: #b45309;
        }

        .badge-blue {
          border-color: #93c5fd;
          background: #dbeafe;
          color: #1d4ed8;
        }

        .badge-gray {
          border-color: #cbd5e1;
          background: #f1f5f9;
          color: #475569;
        }

        .payment-type-badge {
          display: inline-flex;
          width: fit-content;
          max-width: 100%;
          border: 1px solid;
          border-radius: 9999px;
          padding: 4px 9px;
          font-size: 11px;
          font-weight: 800;
          white-space: normal;
          text-align: center;
        }

        .payment-type-cod {
          border-color: #fdba74;
          background: #ffedd5;
          color: #c2410c;
        }

        .payment-type-online {
          border-color: #93c5fd;
          background: #dbeafe;
          color: #1d4ed8;
        }

        .payment-type-unknown {
          border-color: #cbd5e1;
          background: #f1f5f9;
          color: #475569;
        }

        .action-stack {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 6px;
          flex-wrap: wrap;
        }

        .action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
          border-radius: 10px;
          padding: 7px 10px;
          font-size: 12px;
          font-weight: 800;
          white-space: nowrap;
        }

        .action-btn:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .view-btn {
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #334155;
        }

        .view-btn:hover {
          background: #f8fafc;
        }

        .confirm-btn {
          border: 1px solid #86efac;
          background: #dcfce7;
          color: #166534;
        }

        .confirm-btn:hover {
          background: #bbf7d0;
        }

        @media (min-width: 640px) {
          .payments-page {
            padding: 24px;
          }

          .filter-card {
            padding: 20px;
          }

          .summary-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .payments-page {
            padding: 32px;
          }

          .payments-header {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }

          .summary-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .filter-grid {
            grid-template-columns: 1fr 220px;
          }

          .payments-table th,
          .payments-table td {
            padding: 16px 14px;
          }

          .cell-strong,
          .cell-name,
          .cell-date {
            font-size: 14px;
          }

          .payments-table th {
            font-size: 12px;
          }
        }

        /* Only very small screens (phones) fall back to horizontal
           scroll, since 8 columns can't realistically fit under
           ~640px without becoming unreadable. */
        @media (max-width: 640px) {
          .payments-table {
            min-width: 720px;
          }
        }
      `}</style>

      {/* HEADER */}

      <div className="payments-header">
        <div className="payments-header-left">
          <div className="payments-icon-badge">
            <CreditCard size={25} />
          </div>

          <div>
            <h1 className="payments-title">
              Payments
            </h1>

            <p className="payments-subtitle">
              Check customer payments.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchPayments}
          disabled={loading}
          className="refresh-btn"
        >
          <RefreshCw
            size={17}
            className={loading ? "spin" : ""}
          />

          Refresh
        </button>
      </div>

      {/* ERROR */}

      {error && (
        <div className="error-box">
          <p className="error-text">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchPayments}
            className="error-retry"
          >
            Try Again
          </button>
        </div>
      )}

      {/* SUMMARY */}

      {!loading && (
        <div className="summary-grid">

          {/* RECEIVED AMOUNT ONLY */}

          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  Received Amount
                </p>

                <p className="summary-value">
                  {formatMoney(receivedAmount)}
                </p>
              </div>

              <div className="summary-icon">
                <Wallet size={20} />
              </div>
            </div>
          </div>

          {/* RECEIVED COUNT */}

          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  Received
                </p>

                <p className="summary-value">
                  {receivedCount}
                </p>
              </div>

              <div className="summary-icon">
                <CheckCircle size={20} />
              </div>
            </div>
          </div>

          {/* PENDING COUNT */}

          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  Pending
                </p>

                <p className="summary-value">
                  {pendingCount}
                </p>
              </div>

              <div className="summary-icon">
                <CreditCard size={20} />
              </div>
            </div>
          </div>

          {/* PAYMENT CHECKS */}

          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  Payment Checks
                </p>

                <p className="summary-value">
                  {paymentChecksCount}
                </p>
              </div>

              <div className="summary-icon">
                <CreditCard size={20} />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* FILTERS */}

      <div className="filter-card">
        <div className="filter-grid">

          <div className="search-wrap">
            <Search
              size={19}
              className="search-icon"
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search transaction, order, customer..."
              className="search-input"
            />
          </div>

          <div className="filter-select-wrap">
            <Filter
              size={17}
              className="filter-icon"
            />

            <select
              value={paymentStatusFilter}
              onChange={(event) =>
                setPaymentStatusFilter(
                  event.target.value
                )
              }
              className="filter-select"
            >
              <option value="all">
                All Status
              </option>

              <option value="pending">
                Pending
              </option>

              <option value="received">
                Received
              </option>

              <option value="refunded">
                Refunded
              </option>
            </select>

            <ChevronDown
              size={17}
              className="filter-chevron"
            />
          </div>

        </div>
      </div>

      {/* CONTENT */}

      {loading ? (
        <div className="loading-box">
          <RefreshCw
            size={30}
            className="spin"
            style={{
              margin: "0 auto",
              color: "#2563eb",
              display: "block",
            }}
          />

          <p className="loading-text">
            Loading payments...
          </p>
        </div>
      ) : filteredPayments.length === 0 ? (
        <div className="empty-box">
          <div className="empty-icon-wrap">
            <CreditCard size={27} />
          </div>

          <h2 className="empty-title">
            No Payments Found
          </h2>

          <p className="empty-sub">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="table-wrap">
          <div className="table-scroll">
            <table className="payments-table">

              <colgroup>
                <col className="col-transaction" />
                <col className="col-order" />
                <col className="col-customer" />
                <col className="col-type" />
                <col className="col-date" />
                <col className="col-amount" />
                <col className="col-status" />
                <col className="col-action" />
              </colgroup>

              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Payment Type</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map((payment) => {
                  const status =
                    getStatus(payment);

                  const isPending =
                    status === "pending";

                  const isOnline =
                    isOnlinePayment(payment);

                  const isProcessing =
                    processingId === payment.id;

                  return (
                    <tr key={payment.id}>

                      {/* TRANSACTION */}

                      <td>
                        <p className="cell-strong">
                          {getTransactionId(payment)}
                        </p>

                        <p className="cell-sub">
                          ID: {payment.id}
                        </p>
                      </td>

                      {/* ORDER */}

                      <td>
                        <p className="cell-strong">
                          {getOrderNumber(payment)}
                        </p>
                      </td>

                      {/* CUSTOMER */}

                      <td>
                        <p className="cell-name">
                          {getCustomerName(payment)}
                        </p>

                        <p className="cell-sub">
                          {getCustomerEmail(payment)}
                        </p>
                      </td>

                      {/* PAYMENT TYPE */}

                      <td>
                        <span
                          className={getPaymentTypeStyle(
                            payment
                          )}
                        >
                          {getPaymentType(payment)}
                        </span>
                      </td>

                      {/* DATE */}

                      <td>
                        <p className="cell-date">
                          {formatDate(
                            getPaymentDate(payment)
                          )}
                        </p>
                      </td>

                      {/* AMOUNT */}

                      <td>
                        <p className="cell-strong">
                          {formatMoney(
                            getAmount(payment)
                          )}
                        </p>
                      </td>

                      {/* STATUS */}

                      <td>
                        <span
                          className={getPaymentStatusStyle(
                            status
                          )}
                        >
                          {status}
                        </span>
                      </td>

                      {/* ACTION */}

                      <td>
                        <div className="action-stack">

                          {/* VIEW */}

                          <button
                            type="button"
                            className="action-btn view-btn"
                            onClick={() =>
                              viewPayment(payment)
                            }
                          >
                            <Eye size={15} />
                            View
                          </button>

                          {/* RECEIVE ONLINE PAYMENT */}

                          {isPending &&
                            isOnline && (
                              <button
                                type="button"
                                className="action-btn confirm-btn"
                                disabled={isProcessing}
                                onClick={() =>
                                  receivePayment(
                                    payment
                                  )
                                }
                              >
                                {isProcessing ? (
                                  <>
                                    <RefreshCw
                                      size={15}
                                      className="spin"
                                    />
                                    Receiving...
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle
                                      size={15}
                                    />
                                    Received
                                  </>
                                )}
                              </button>
                            )}

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </div>
      )}
    </div>
  );
}