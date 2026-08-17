import { useEffect, useMemo, useState } from "react";

import {
  CreditCard,
  RefreshCw,
  Search,
  Filter,
  ChevronDown,
  Eye,
  CheckCircle,
  RotateCcw,
  Wallet,
} from "lucide-react";

import { useSearchParams } from "react-router-dom";

// =====================================================
// ADMIN PAYMENTS & REFUNDS
// =====================================================

export default function PaymentsRefunds() {
  // ===================================================
  // URL QUERY
  // ===================================================

  const [searchParams] = useSearchParams();

  const currentTab = searchParams.get("tab") || "payments";

  const isRefundTab = currentTab === "refunds";

  // ===================================================
  // STATES
  // ===================================================

  const [payments, setPayments] = useState([]);

  const [search, setSearch] = useState("");

  const [paymentStatusFilter, setPaymentStatusFilter] =
    useState("all");

  const [paymentMethodFilter, setPaymentMethodFilter] =
    useState("all");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [processingId, setProcessingId] = useState(null);

  const [processingAction, setProcessingAction] = useState("");

  // ===================================================
  // API URL
  // ===================================================

  const API_URL = "http://127.0.0.1:8003/api";

  // ===================================================
  // GET ADMIN TOKEN
  // ===================================================

  const getAdminToken = () => {
    const token = localStorage.getItem("admin_token");

    if (!token) {
      throw new Error(
        "Admin authentication token not found."
      );
    }

    return token;
  };

  // ===================================================
  // API REQUEST HELPER
  // ===================================================

  const apiRequest = async (endpoint, options = {}) => {
    const token = getAdminToken();

    const response = await fetch(
      `${API_URL}${endpoint}`,
      {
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
      }
    );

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

  // ===================================================
  // GET ARRAY FROM API RESPONSE
  // ===================================================

  const extractArray = (data) => {
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.payments)) {
      return data.payments;
    }

    if (Array.isArray(data?.refunds)) {
      return data.refunds;
    }

    if (Array.isArray(data?.refundRequests)) {
      return data.refundRequests;
    }

    if (Array.isArray(data?.refund_requests)) {
      return data.refund_requests;
    }

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    if (Array.isArray(data?.data?.payments)) {
      return data.data.payments;
    }

    if (Array.isArray(data?.data?.refunds)) {
      return data.data.refunds;
    }

    if (Array.isArray(data?.data?.refundRequests)) {
      return data.data.refundRequests;
    }

    if (Array.isArray(data?.data?.refund_requests)) {
      return data.data.refund_requests;
    }

    if (Array.isArray(data?.results)) {
      return data.results;
    }

    return [];
  };

  // ===================================================
  // FETCH PAYMENTS / REFUNDS
  // ===================================================

  const fetchPayments = async () => {
    try {
      setLoading(true);
      setError("");

      // =================================================
      // REFUNDS TAB
      // =================================================

      if (isRefundTab) {
        const result = await apiRequest(
          "/admin/payments-refunds",
          {
            method: "GET",
          }
        );

        if (!result.response.ok) {
          throw new Error(
            result.data?.message ||
              result.data?.error ||
              `Unable to load refunds. Server returned ${result.response.status}.`
          );
        }

        if (result.data?.success === false) {
          throw new Error(
            result.data?.message ||
              "Failed to load refunds."
          );
        }

        const refundData = extractArray(result.data);

        setPayments(refundData);

        return;
      }

      // =================================================
      // PAYMENTS TAB
      // =================================================

      const result = await apiRequest(
        "/admin/payments",
        {
          method: "GET",
        }
      );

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
      console.error(
        "Admin payments/refunds error:",
        err
      );

      setPayments([]);

      setError(
        err?.message ||
          (
            isRefundTab
              ? "Something went wrong while loading refunds."
              : "Something went wrong while loading payments."
          )
      );
    } finally {
      setLoading(false);
    }
  };

  // ===================================================
  // INITIAL LOAD
  // ===================================================

  useEffect(() => {
    fetchPayments();
  }, [currentTab]);

  // ===================================================
  // GET STATUS
  // ===================================================

  const getStatus = (payment) => {
    return String(
      payment.refund_status ||
        payment.refundStatus ||
        payment.payment_status ||
        payment.paymentStatus ||
        payment.status ||
        "pending"
    ).toLowerCase();
  };

  // ===================================================
  // GET AMOUNT
  // ===================================================

  const getAmount = (payment) => {
    return Number(
      payment.refund_amount ??
        payment.refundAmount ??
        payment.amount ??
        payment.total_amount ??
        payment.totalAmount ??
        0
    );
  };

  // ===================================================
  // GET TRANSACTION ID
  // ===================================================

  const getTransactionId = (payment) => {
    return (
      payment.transaction_id ||
      payment.transactionId ||
      payment.payment_transaction_id ||
      payment.paymentTransactionId ||
      `PAY-${payment.id}`
    );
  };

  // ===================================================
  // GET ORDER NUMBER
  // ===================================================

  const getOrderNumber = (payment) => {
    return (
      payment.order?.order_number ||
      payment.order?.orderNumber ||
      payment.order_number ||
      payment.orderNumber ||
      payment.order?.number ||
      "-"
    );
  };

  // ===================================================
  // GET CUSTOMER NAME
  // ===================================================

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

  // ===================================================
  // GET CUSTOMER EMAIL
  // ===================================================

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

  // ===================================================
  // GET PAYMENT METHOD
  // ===================================================

  const getPaymentMethod = (payment) => {
    return (
      payment.payment_method ||
      payment.paymentMethod ||
      payment.method ||
      "Unknown"
    );
  };

  // ===================================================
  // GET DATE
  // ===================================================

  const getPaymentDate = (payment) => {
    return (
      payment.refunded_at ||
      payment.refundedAt ||
      payment.created_at ||
      payment.createdAt ||
      payment.updated_at ||
      payment.updatedAt
    );
  };

  // ===================================================
  // CONFIRM PAYMENT
  // ===================================================

  const confirmPayment = async (paymentId) => {
    try {
      setProcessingId(paymentId);
      setProcessingAction("confirm");
      setError("");

      let result = await apiRequest(
        `/admin/payments/${paymentId}/confirm`,
        {
          method: "PATCH",
        }
      );

      // -------------------------------------------------
      // FALLBACK TO POST
      // -------------------------------------------------

      if (
        result.response.status === 405
      ) {
        result = await apiRequest(
          `/admin/payments/${paymentId}/confirm`,
          {
            method: "POST",
          }
        );
      }

      if (!result.response.ok) {
        throw new Error(
          result.data?.message ||
            "Failed to confirm payment."
        );
      }

      if (result.data?.success === false) {
        throw new Error(
          result.data?.message ||
            "Failed to confirm payment."
        );
      }

      // -------------------------------------------------
      // UPDATE UI
      // -------------------------------------------------

      setPayments((currentPayments) =>
        currentPayments.map((payment) =>
          payment.id === paymentId
            ? {
                ...payment,
                payment_status: "paid",
                paymentStatus: "paid",
                status: "paid",
              }
            : payment
        )
      );
    } catch (err) {
      console.error(
        "Confirm payment error:",
        err
      );

      setError(
        err?.message ||
          "Failed to confirm payment."
      );
    } finally {
      setProcessingId(null);
      setProcessingAction("");
    }
  };

  // ===================================================
  // FIND REFUND REQUEST
  // ===================================================

  const findRefundRequest = async (payment) => {
    const result = await apiRequest(
      "/admin/payments-refunds",
      {
        method: "GET",
      }
    );

    if (!result.response.ok) {
      throw new Error(
        result.data?.message ||
          result.data?.error ||
          "Unable to load refund requests."
      );
    }

    const refundRequests = extractArray(
      result.data
    );

    // -------------------------------------------------
    // PAYMENT INFORMATION
    // -------------------------------------------------

    const paymentId = String(
      payment.id ?? ""
    );

    const paymentOrderId = String(
      payment.order_id ??
        payment.orderId ??
        payment.order?.id ??
        ""
    );

    const paymentOrderNumber = String(
      payment.order?.order_number ??
        payment.order?.orderNumber ??
        payment.order_number ??
        payment.orderNumber ??
        ""
    );

    // -------------------------------------------------
    // FIND MATCHING REFUND REQUEST
    // -------------------------------------------------

    const refundRequest =
      refundRequests.find((refund) => {
        const refundPaymentId = String(
          refund.payment_id ??
            refund.paymentId ??
            refund.payment?.id ??
            ""
        );

        const refundOrderId = String(
          refund.order_id ??
            refund.orderId ??
            refund.order?.id ??
            ""
        );

        const refundOrderNumber = String(
          refund.order?.order_number ??
            refund.order?.orderNumber ??
            refund.order_number ??
            refund.orderNumber ??
            ""
        );

        return (
          (
            paymentId &&
            refundPaymentId === paymentId
          ) ||
          (
            paymentOrderId &&
            refundOrderId === paymentOrderId
          ) ||
          (
            paymentOrderNumber &&
            refundOrderNumber === paymentOrderNumber
          )
        );
      });

    return refundRequest || null;
  };

  // ===================================================
  // REFUND PAYMENT
  // ===================================================

  const refundPayment = async (payment) => {
    const confirmed = window.confirm(
      "Are you sure you want to refund this payment?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setProcessingId(payment.id);
      setProcessingAction("refund");
      setError("");

      // =================================================
      // STEP 1
      // FIND REFUND REQUEST
      // =================================================

      const refundRequest =
        await findRefundRequest(payment);

      if (!refundRequest) {
        throw new Error(
          "Refund request not found for this payment."
        );
      }

      // =================================================
      // STEP 2
      // GET REFUND REQUEST ID
      // =================================================

      const refundRequestId =
        refundRequest.id ??
        refundRequest.refund_request_id ??
        refundRequest.refundRequestId;

      if (!refundRequestId) {
        throw new Error(
          "Refund request ID was not found."
        );
      }

      // =================================================
      // STEP 3
      // GET REFUND STATUS
      // =================================================

      let refundStatus = String(
        refundRequest.refund_status ??
          refundRequest.refundStatus ??
          refundRequest.status ??
          ""
      ).toLowerCase();

      // =================================================
      // STEP 4
      // APPROVE IF NEEDED
      // =================================================

      if (
        refundStatus === "pending" ||
        refundStatus === "refund_requested" ||
        refundStatus === "refund_pending" ||
        refundStatus === "pending_refund" ||
        refundStatus === "requested"
      ) {
        let approveResult =
          await apiRequest(
            `/admin/payments/${refundRequestId}/approve`,
            {
              method: "PATCH",
            }
          );

        // -------------------------------------------------
        // FALLBACK TO POST
        // -------------------------------------------------

        if (
          approveResult.response.status ===
          405
        ) {
          approveResult =
            await apiRequest(
              `/admin/payments/${refundRequestId}/approve`,
              {
                method: "POST",
              }
            );
        }

        if (!approveResult.response.ok) {
          throw new Error(
            approveResult.data?.message ||
              "Unable to approve refund request."
          );
        }

        if (
          approveResult.data?.success === false
        ) {
          throw new Error(
            approveResult.data?.message ||
              "Unable to approve refund request."
          );
        }

        // -------------------------------------------------
        // UPDATE LOCAL STATUS
        // -------------------------------------------------

        refundStatus = "approved";
      }

      // =================================================
      // STEP 5
      // COMPLETE REFUND
      // =================================================

      let refundResult =
        await apiRequest(
          `/admin/payments/${refundRequestId}/refund`,
          {
            method: "PATCH",
          }
        );

      // -------------------------------------------------
      // FALLBACK TO POST
      // -------------------------------------------------

      if (
        refundResult.response.status ===
        405
      ) {
        refundResult =
          await apiRequest(
            `/admin/payments/${refundRequestId}/refund`,
            {
              method: "POST",
            }
          );
      }

      if (!refundResult.response.ok) {
        throw new Error(
          refundResult.data?.message ||
            "Failed to refund payment."
        );
      }

      if (
        refundResult.data?.success === false
      ) {
        throw new Error(
          refundResult.data?.message ||
            "Failed to refund payment."
        );
      }

      // =================================================
      // STEP 6
      // UPDATE PAYMENT IN UI
      // =================================================

      setPayments((currentPayments) =>
        currentPayments.map((item) =>
          item.id === payment.id
            ? {
                ...item,
                payment_status: "refunded",
                paymentStatus: "refunded",
                refund_status: "refunded",
                refundStatus: "refunded",
                status: "refunded",
                refunded_at:
                  new Date().toISOString(),
                refundedAt:
                  new Date().toISOString(),
              }
            : item
        )
      );

      // =================================================
      // STEP 7
      // REFRESH FROM BACKEND
      // =================================================

      await fetchPayments();
    } catch (err) {
      console.error(
        "Refund payment error:",
        err
      );

      setError(
        err?.message ||
          "Failed to refund payment."
      );
    } finally {
      setProcessingId(null);
      setProcessingAction("");
    }
  };

  // ===================================================
  // FORMAT MONEY
  // ===================================================

  const formatMoney = (amount) => {
    return `৳${Number(
      amount || 0
    ).toLocaleString("en-BD")}`;
  };

  // ===================================================
  // FORMAT DATE
  // ===================================================

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const parsedDate = new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return "-";
    }

    return parsedDate.toLocaleDateString(
      "en-BD",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // ===================================================
  // STATUS STYLE
  // ===================================================

  const getPaymentStatusStyle = (status) => {
    switch (
      String(status || "").toLowerCase()
    ) {
      case "paid":
        return "badge badge-green";

      case "refunded":
        return "badge badge-purple";

      case "failed":
        return "badge badge-red";

      case "pending":
      case "refund_pending":
      case "refund_requested":
      case "pending_refund":
      case "requested":
        return "badge badge-amber";

      case "approved":
        return "badge badge-green";

      default:
        return "badge badge-gray";
    }
  };

  // ===================================================
  // FILTER
  // ===================================================

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const searchValue =
        search.trim().toLowerCase();

      const transactionId =
        String(
          getTransactionId(payment)
        ).toLowerCase();

      const orderNumber =
        String(
          getOrderNumber(payment)
        ).toLowerCase();

      const customerName =
        String(
          getCustomerName(payment)
        ).toLowerCase();

      const customerEmail =
        String(
          getCustomerEmail(payment)
        ).toLowerCase();

      const matchesSearch =
        searchValue === "" ||
        transactionId.includes(searchValue) ||
        orderNumber.includes(searchValue) ||
        customerName.includes(searchValue) ||
        customerEmail.includes(searchValue);

      const status =
        getStatus(payment);

      const method =
        String(
          getPaymentMethod(payment)
        ).toLowerCase();

      const matchesStatus =
        paymentStatusFilter === "all" ||
        status === paymentStatusFilter;

      const matchesMethod =
        paymentMethodFilter === "all" ||
        method === paymentMethodFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesMethod
      );
    });
  }, [
    payments,
    search,
    paymentStatusFilter,
    paymentMethodFilter,
  ]);

  // ===================================================
  // SUMMARY
  // ===================================================

  const totalAmount = useMemo(() => {
    return filteredPayments.reduce(
      (total, payment) =>
        total + getAmount(payment),
      0
    );
  }, [filteredPayments]);

  const paidCount = useMemo(() => {
    return filteredPayments.filter(
      (payment) =>
        getStatus(payment) === "paid"
    ).length;
  }, [filteredPayments]);

  const pendingCount = useMemo(() => {
    return filteredPayments.filter(
      (payment) => {
        const status =
          getStatus(payment);

        return (
          status === "pending" ||
          status === "refund_pending" ||
          status === "refund_requested" ||
          status === "pending_refund" ||
          status === "requested"
        );
      }
    ).length;
  }, [filteredPayments]);

  const refundedCount = useMemo(() => {
    return filteredPayments.filter(
      (payment) =>
        getStatus(payment) === "refunded"
    ).length;
  }, [filteredPayments]);

  // ===================================================
  // VIEW PAYMENT
  // ===================================================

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

    const method =
      getPaymentMethod(payment);

    window.alert(
      `Payment Details\n\n` +
        `Payment ID: ${payment.id}\n` +
        `Transaction: ${transaction}\n` +
        `Order: ${order}\n` +
        `Customer: ${customer}\n` +
        `Amount: ${formatMoney(amount)}\n` +
        `Method: ${method}\n` +
        `Status: ${status}`
    );
  };

  // ===================================================
  // PAGE
  // ===================================================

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
          line-height: 1.5;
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

        .table-scroll {
          overflow-x: auto;
        }

        .payments-table {
          width: 100%;
          min-width: 1250px;
          border-collapse: collapse;
        }

        .payments-table thead tr {
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .payments-table th {
          padding: 16px 20px;
          text-align: left;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #64748b;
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
          padding: 16px 20px;
          vertical-align: top;
        }

        .cell-strong {
          margin: 0;
          font-weight: 800;
          color: #1e293b;
        }

        .cell-name {
          margin: 0;
          font-weight: 700;
          color: #1e293b;
        }

        .cell-sub {
          margin: 4px 0 0;
          font-size: 12px;
          color: #94a3b8;
        }

        .cell-date {
          margin: 0;
          font-size: 14px;
          color: #475569;
        }

        .payment-method {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          text-transform: capitalize;
          color: #334155;
        }

        .badge {
          display: inline-flex;
          width: fit-content;
          border: 1px solid;
          border-radius: 9999px;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 700;
          text-transform: capitalize;
        }

        .badge-green {
          border-color: #bbf7d0;
          background: #f0fdf4;
          color: #15803d;
        }

        .badge-purple {
          border-color: #e9d5ff;
          background: #faf5ff;
          color: #7e22ce;
        }

        .badge-red {
          border-color: #fecaca;
          background: #fef2f2;
          color: #b91c1c;
        }

        .badge-amber {
          border-color: #fde68a;
          background: #fffbeb;
          color: #b45309;
        }

        .badge-gray {
          border-color: #e2e8f0;
          background: #f8fafc;
          color: #64748b;
        }

        .action-stack {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 8px;
          flex-wrap: wrap;
        }

        .action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          cursor: pointer;
          border-radius: 10px;
          padding: 9px 13px;
          font-size: 13px;
          font-weight: 800;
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
          border: 1px solid #bbf7d0;
          background: #f0fdf4;
          color: #15803d;
        }

        .confirm-btn:hover {
          background: #dcfce7;
        }

        .refund-btn {
          border: 1px solid #e9d5ff;
          background: #faf5ff;
          color: #7e22ce;
        }

        .refund-btn:hover {
          background: #f3e8ff;
        }

        .current-tab {
          margin-bottom: 18px;
          display: inline-flex;
          align-items: center;
          border-radius: 9999px;
          background: #eff6ff;
          padding: 6px 12px;
          font-size: 12px;
          font-weight: 800;
          color: #2563eb;
          text-transform: capitalize;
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
            grid-template-columns: 1fr 220px 220px;
          }
        }
      `}</style>

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="payments-header">
        <div className="payments-header-left">
          <div className="payments-icon-badge">
            {isRefundTab ? (
              <RotateCcw size={25} />
            ) : (
              <CreditCard size={25} />
            )}
          </div>

          <div>
            <h1 className="payments-title">
              {isRefundTab
                ? "Refunds"
                : "Payments & Refunds"}
            </h1>

            <p className="payments-subtitle">
              {isRefundTab
                ? "Manage customer refunds and refund requests."
                : "Manage customer payments, confirmations and refunds."}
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
            className={
              loading ? "spin" : ""
            }
          />

          Refresh
        </button>
      </div>

      {/* =================================================
          CURRENT TAB
      ================================================= */}

      {isRefundTab && (
        <div className="current-tab">
          Refunds
        </div>
      )}

      {/* =================================================
          ERROR
      ================================================= */}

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

      {/* =================================================
          SUMMARY
      ================================================= */}

      {!loading && (
        <div className="summary-grid">
          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  {isRefundTab
                    ? "Total Refund Amount"
                    : "Total Amount"}
                </p>

                <p className="summary-value">
                  {formatMoney(
                    totalAmount
                  )}
                </p>
              </div>

              <div className="summary-icon">
                <Wallet size={20} />
              </div>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  Paid
                </p>

                <p className="summary-value">
                  {paidCount}
                </p>
              </div>

              <div className="summary-icon">
                <CheckCircle size={20} />
              </div>
            </div>
          </div>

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

          <div className="summary-card">
            <div className="summary-card-top">
              <div>
                <p className="summary-label">
                  Refunded
                </p>

                <p className="summary-value">
                  {refundedCount}
                </p>
              </div>

              <div className="summary-icon">
                <RotateCcw size={20} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          FILTERS
      ================================================= */}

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
                setSearch(
                  event.target.value
                )
              }
              placeholder={
                isRefundTab
                  ? "Search refund, order, customer..."
                  : "Search transaction, order, customer..."
              }
              className="search-input"
            />
          </div>

          <div className="filter-select-wrap">
            <Filter
              size={17}
              className="filter-icon"
            />

            <select
              value={
                paymentStatusFilter
              }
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

              <option value="paid">
                Paid
              </option>

              <option value="failed">
                Failed
              </option>

              <option value="refunded">
                Refunded
              </option>

              <option value="refund_pending">
                Refund Pending
              </option>

              <option value="refund_requested">
                Refund Requested
              </option>

              <option value="approved">
                Approved
              </option>
            </select>

            <ChevronDown
              size={17}
              className="filter-chevron"
            />
          </div>

          <div className="filter-select-wrap">
            <CreditCard
              size={17}
              className="filter-icon"
            />

            <select
              value={
                paymentMethodFilter
              }
              onChange={(event) =>
                setPaymentMethodFilter(
                  event.target.value
                )
              }
              className="filter-select"
            >
              <option value="all">
                All Methods
              </option>

              <option value="cod">
                Cash on Delivery
              </option>

              <option value="online">
                Online Payment
              </option>

              <option value="card">
                Card
              </option>

              <option value="mobile_banking">
                Mobile Banking
              </option>
            </select>

            <ChevronDown
              size={17}
              className="filter-chevron"
            />
          </div>
        </div>
      </div>

      {/* =================================================
          CONTENT
      ================================================= */}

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
            {isRefundTab
              ? "Loading refunds..."
              : "Loading payments..."}
          </p>
        </div>
      ) : filteredPayments.length === 0 ? (
        <div className="empty-box">
          <div className="empty-icon-wrap">
            {isRefundTab ? (
              <RotateCcw size={27} />
            ) : (
              <CreditCard size={27} />
            )}
          </div>

          <h2 className="empty-title">
            {isRefundTab
              ? "No Refunds Found"
              : "No Payments Found"}
          </h2>

          <p className="empty-sub">
            {isRefundTab
              ? "There are no refund records matching your search or filters."
              : "Try changing your search or filters."}
          </p>
        </div>
      ) : (
        <div className="table-wrap">
          <div className="table-scroll">
            <table className="payments-table">
              <thead>
                <tr>
                  <th>
                    Transaction
                  </th>

                  <th>
                    Order
                  </th>

                  <th>
                    Customer
                  </th>

                  <th>
                    Date
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Method
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredPayments.map(
                  (payment) => {
                    const status =
                      getStatus(
                        payment
                      );

                    const isPending =
                      status ===
                      "pending";

                    const isPaid =
                      status ===
                      "paid";

                    const isProcessing =
                      processingId ===
                      payment.id;

                    const orderNumber =
                      getOrderNumber(
                        payment
                      );

                    const customerName =
                      getCustomerName(
                        payment
                      );

                    const customerEmail =
                      getCustomerEmail(
                        payment
                      );

                    const amount =
                      getAmount(
                        payment
                      );

                    const transactionId =
                      getTransactionId(
                        payment
                      );

                    const method =
                      getPaymentMethod(
                        payment
                      );

                    const date =
                      getPaymentDate(
                        payment
                      );

                    return (
                      <tr
                        key={
                          payment.id
                        }
                      >
                        {/* TRANSACTION */}

                        <td>
                          <p className="cell-strong">
                            {transactionId}
                          </p>

                          <p className="cell-sub">
                            ID: {payment.id}
                          </p>
                        </td>

                        {/* ORDER */}

                        <td>
                          <p className="cell-strong">
                            {orderNumber}
                          </p>
                        </td>

                        {/* CUSTOMER */}

                        <td>
                          <p className="cell-name">
                            {customerName}
                          </p>

                          <p className="cell-sub">
                            {customerEmail}
                          </p>
                        </td>

                        {/* DATE */}

                        <td>
                          <p className="cell-date">
                            {formatDate(
                              date
                            )}
                          </p>
                        </td>

                        {/* AMOUNT */}

                        <td>
                          <p className="cell-strong">
                            {formatMoney(
                              amount
                            )}
                          </p>
                        </td>

                        {/* METHOD */}

                        <td>
                          <p className="payment-method">
                            {String(
                              method
                            ).replace(
                              /_/g,
                              " "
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
                            {status.replace(
                              /_/g,
                              " "
                            )}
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
                                viewPayment(
                                  payment
                                )
                              }
                            >
                              <Eye
                                size={15}
                              />

                              View
                            </button>

                            {/* CONFIRM PAYMENT */}

                            {!isRefundTab &&
                              isPending && (
                                <button
                                  type="button"
                                  className="action-btn confirm-btn"
                                  disabled={
                                    isProcessing
                                  }
                                  onClick={() =>
                                    confirmPayment(
                                      payment.id
                                    )
                                  }
                                >
                                  {isProcessing &&
                                  processingAction ===
                                    "confirm" ? (
                                    <>
                                      <RefreshCw
                                        size={
                                          15
                                        }
                                        className="spin"
                                      />

                                      Confirming...
                                    </>
                                  ) : (
                                    <>
                                      <CheckCircle
                                        size={
                                          15
                                        }
                                      />

                                      Confirm
                                    </>
                                  )}
                                </button>
                              )}

                            {/* REFUND */}

                            {!isRefundTab &&
                              isPaid && (
                                <button
                                  type="button"
                                  className="action-btn refund-btn"
                                  disabled={
                                    isProcessing
                                  }
                                  onClick={() =>
                                    refundPayment(
                                      payment
                                    )
                                  }
                                >
                                  {isProcessing &&
                                  processingAction ===
                                    "refund" ? (
                                    <>
                                      <RefreshCw
                                        size={
                                          15
                                        }
                                        className="spin"
                                      />

                                      Refunding...
                                    </>
                                  ) : (
                                    <>
                                      <RotateCcw
                                        size={
                                          15
                                        }
                                      />

                                      Refund
                                    </>
                                  )}
                                </button>
                              )}
                          </div>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}