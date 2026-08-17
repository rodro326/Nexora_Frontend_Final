import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Filter,
  Eye,
  Package,
  RefreshCw,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";

// =====================================================
// ADMIN ORDERS
// =====================================================

export default function Orders() {
  const navigate = useNavigate();

  // =====================================================
  // STATES
  // =====================================================

  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("all");

  const [paymentFilter, setPaymentFilter] =
    useState("all");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // =====================================================
  // API BASE URL
  // =====================================================

  const API_URL =
    "http://127.0.0.1:8003/api";

  // =====================================================
  // FETCH ADMIN ORDERS
  // =====================================================

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      // IMPORTANT:
      // Admin has a separate authentication token.
      const token =
        localStorage.getItem("admin_token");

      if (!token) {
        setError(
          "Admin authentication token not found."
        );

        setLoading(false);
        return;
      }

      const response = await fetch(
        `${API_URL}/admin/orders`,
        {
          method: "GET",

          headers: {
            Accept:
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
          "Failed to load orders."
        );
      }

      if (!data.success) {
        throw new Error(
          data?.message ||
          "Failed to load orders."
        );
      }

      setOrders(
        Array.isArray(data.orders)
          ? data.orders
          : []
      );

    } catch (err) {

      console.error(
        "Admin orders error:",
        err
      );

      setError(
        err.message ||
        "Something went wrong while loading orders."
      );

    } finally {

      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    fetchOrders();
  }, []);

  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (amount) => {
    return `৳${Number(
      amount || 0
    ).toLocaleString("en-BD")}`;
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {

    if (!date) {
      return "-";
    }

    return new Date(
      date
    ).toLocaleDateString(
      "en-BD",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getStatusStyle = (status) => {

    switch (status) {

      case "confirmed":
        return "badge badge-blue";

      case "processing":
        return "badge badge-indigo";

      case "assigned":
        return "badge badge-purple";

      case "completed":
        return "badge badge-green";

      case "cancelled":
        return "badge badge-red";

      default:
        return "badge badge-amber";
    }
  };

  // =====================================================
  // PAYMENT STATUS STYLE
  // =====================================================

  const getPaymentStatusStyle = (
    status
  ) => {

    switch (status) {

      case "paid":
        return "badge badge-green";

      case "refunded":
        return "badge badge-purple";

      case "failed":
        return "badge badge-red";

      default:
        return "badge badge-amber";
    }
  };

  // =====================================================
  // FILTER ORDERS
  // =====================================================

  const filteredOrders = useMemo(() => {

    return orders.filter(
      (order) => {

        const searchValue =
          search
            .trim()
            .toLowerCase();

        const orderNumber =
          String(
            order.order_number || ""
          ).toLowerCase();

        const customerName =
          String(
            order.customer?.name || ""
          ).toLowerCase();

        const customerEmail =
          String(
            order.customer?.email || ""
          ).toLowerCase();

        const matchesSearch =
          searchValue === "" ||
          orderNumber.includes(
            searchValue
          ) ||
          customerName.includes(
            searchValue
          ) ||
          customerEmail.includes(
            searchValue
          );

        const matchesStatus =
          statusFilter === "all" ||
          order.order_status ===
            statusFilter;

        const matchesPayment =
          paymentFilter === "all" ||
          order.payment_method ===
            paymentFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesPayment
        );
      }
    );

  }, [
    orders,
    search,
    statusFilter,
    paymentFilter,
  ]);

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="orders-page">

      {/* Raw CSS — replaces the old Tailwind utility classes, with responsive breakpoints */}
      <style>{`
        .orders-page {
          min-height: 100%;
          background-color: #f8fafc;
          padding: 16px;
          box-sizing: border-box;
        }

        /* ===================== HEADER ===================== */

        .orders-header {
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .orders-header-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .orders-icon-badge {
          display: flex;
          height: 48px;
          width: 48px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background-color: #dbeafe;
          color: #2563eb;
        }

        .orders-title {
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
        }

        .orders-subtitle {
          margin-top: 4px;
          font-size: 14px;
          color: #64748b;
        }

        .refresh-btn {
          display: inline-flex;
          width: fit-content;
          cursor: pointer;
          align-items: center;
          gap: 8px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 12px 16px;
          font-size: 14px;
          font-weight: 700;
          color: #334155;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
        }

        .refresh-btn:hover {
          border-color: #93c5fd;
          background-color: #eff6ff;
          color: #2563eb;
        }

        .refresh-btn:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        .spin {
          animation: orders-spin 1s linear infinite;
        }

        @keyframes orders-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ===================== ERROR ===================== */

        .error-box {
          margin-bottom: 24px;
          border-radius: 16px;
          border: 1px solid #fecaca;
          background-color: #fef2f2;
          padding: 16px;
        }

        .error-text {
          font-size: 14px;
          font-weight: 700;
          color: #b91c1c;
          margin: 0;
        }

        .error-retry {
          margin-top: 8px;
          font-size: 14px;
          font-weight: 700;
          color: #dc2626;
          text-decoration: underline;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }

        /* ===================== FILTER CARD ===================== */

        .filter-card {
          margin-bottom: 24px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 16px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          box-sizing: border-box;
        }

        .filter-grid {
          display: grid;
          gap: 16px;
          grid-template-columns: 1fr;
        }

        .search-wrap,
        .filter-select-wrap {
          position: relative;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .search-input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background-color: #f8fafc;
          padding: 12px 16px 12px 44px;
          font-size: 14px;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
        }

        .search-input:focus {
          border-color: #3b82f6;
          background-color: #ffffff;
          box-shadow: 0 0 0 4px #eff6ff;
        }

        .filter-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .filter-select {
          width: 100%;
          cursor: pointer;
          appearance: none;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background-color: #f8fafc;
          padding: 12px 40px 12px 40px;
          font-size: 14px;
          font-weight: 500;
          color: #334155;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .filter-select:focus {
          border-color: #3b82f6;
          background-color: #ffffff;
        }

        .filter-chevron {
          pointer-events: none;
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        /* ===================== LOADING ===================== */

        .loading-box {
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 48px;
          text-align: center;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .loading-text {
          margin-top: 16px;
          font-size: 14px;
          font-weight: 700;
          color: #475569;
        }

        /* ===================== SUMMARY ===================== */

        .summary-text {
          font-size: 14px;
          font-weight: 700;
          color: #2563eb;
          margin: 0;
        }

        .summary-sub {
          margin-top: 4px;
          font-size: 12px;
          color: #94a3b8;
        }

        /* ===================== EMPTY STATE ===================== */

        .empty-box {
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 48px;
          text-align: center;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .empty-icon-wrap {
          margin: 0 auto;
          display: flex;
          height: 56px;
          width: 56px;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          background-color: #f1f5f9;
        }

        .empty-title {
          margin-top: 16px;
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .empty-sub {
          margin-top: 4px;
          font-size: 14px;
          color: #64748b;
        }

        /* ===================== TABLE ===================== */

        .table-wrap {
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .table-scroll {
          overflow-x: auto;
        }

        .orders-table {
          width: 100%;
          min-width: 1050px;
          border-collapse: collapse;
        }

        .orders-table thead tr {
          border-bottom: 1px solid #e2e8f0;
          background-color: #f8fafc;
        }

        .orders-table th {
          padding: 16px 20px;
          text-align: left;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #64748b;
        }

        .orders-table th.text-right {
          text-align: right;
        }

        .orders-table tbody tr {
          border-bottom: 1px solid #f1f5f9;
          transition: background-color 0.2s ease;
        }

        .orders-table tbody tr:last-child {
          border-bottom: none;
        }

        .orders-table tbody tr:hover {
          background-color: #f8fafc;
        }

        .orders-table td {
          padding: 16px 20px;
          vertical-align: top;
        }

        .cell-strong {
          font-weight: 800;
          color: #1e293b;
          margin: 0;
        }

        .cell-sub {
          margin-top: 4px;
          font-size: 12px;
          color: #94a3b8;
        }

        .cell-name {
          font-weight: 700;
          color: #1e293b;
          margin: 0;
        }

        .cell-date {
          font-size: 14px;
          font-weight: 500;
          color: #475569;
          margin: 0;
        }

        .payment-stack {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .payment-method {
          font-size: 14px;
          font-weight: 700;
          text-transform: capitalize;
          color: #334155;
          margin: 0;
        }

        .badge {
          display: inline-flex;
          width: fit-content;
          border-radius: 9999px;
          border: 1px solid;
          padding: 4px 10px;
          font-size: 12px;
          font-weight: 700;
          text-transform: capitalize;
        }

        .badge-blue {
          border-color: #bfdbfe;
          background-color: #eff6ff;
          color: #1d4ed8;
        }

        .badge-indigo {
          border-color: #c7d2fe;
          background-color: #eef2ff;
          color: #4338ca;
        }

        .badge-purple {
          border-color: #e9d5ff;
          background-color: #faf5ff;
          color: #7e22ce;
        }

        .badge-green {
          border-color: #bbf7d0;
          background-color: #f0fdf4;
          color: #15803d;
        }

        .badge-red {
          border-color: #fecaca;
          background-color: #fef2f2;
          color: #b91c1c;
        }

        .badge-amber {
          border-color: #fde68a;
          background-color: #fffbeb;
          color: #b45309;
        }

        .view-btn {
          display: inline-flex;
          cursor: pointer;
          align-items: center;
          gap: 8px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 10px 16px;
          font-size: 14px;
          font-weight: 700;
          color: #334155;
          transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
        }

        .view-btn:hover {
          border-color: #93c5fd;
          background-color: #eff6ff;
          color: #2563eb;
        }

        /* ===================== RESPONSIVE ===================== */

        @media (min-width: 640px) {
          .orders-page {
            padding: 24px;
          }

          .filter-card {
            padding: 20px;
          }
        }

        @media (min-width: 1024px) {
          .orders-page {
            padding: 32px;
          }

          .orders-header {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }

          .filter-grid {
            grid-template-columns: 1fr 220px 220px;
          }
        }
      `}</style>

      {/* =================================================
          HEADER
      ================================================== */}

      <div className="orders-header">

        <div className="orders-header-left">

          <div className="orders-icon-badge">

            <ShoppingBag
              size={25}
            />

          </div>

          <div>

            <h1 className="orders-title">
              Orders
            </h1>

            <p className="orders-subtitle">
              Manage customer orders and assign technicians.
            </p>

          </div>

        </div>


        {/* REFRESH */}

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="refresh-btn"
        >

          <RefreshCw
            size={17}
            className={
              loading
                ? "spin"
                : ""
            }
          />

          Refresh

        </button>

      </div>


      {/* =================================================
          ERROR
      ================================================== */}

      {error && (

        <div className="error-box">

          <p className="error-text">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchOrders}
            className="error-retry"
          >
            Try Again
          </button>

        </div>

      )}


      {/* =================================================
          FILTER CARD
      ================================================== */}

      <div className="filter-card">

        <div className="filter-grid">

          {/* SEARCH */}

          <div className="search-wrap">

            <Search
              size={19}
              className="search-icon"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search order, customer or email..."
              className="search-input"
            />

          </div>


          {/* STATUS FILTER */}

          <div className="filter-select-wrap">

            <Filter
              size={17}
              className="filter-icon"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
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

            </select>

            <ChevronDown
              size={17}
              className="filter-chevron"
            />

          </div>


          {/* PAYMENT FILTER */}

          <div className="filter-select-wrap">

            <CreditCardIcon />

            <select
              value={paymentFilter}
              onChange={(e) =>
                setPaymentFilter(
                  e.target.value
                )
              }
              className="filter-select"
            >

              <option value="all">
                All Payments
              </option>

              <option value="cod">
                Cash on Delivery
              </option>

              <option value="online">
                Online Payment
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
          LOADING
      ================================================== */}

      {loading ? (

        <div className="loading-box">

          <RefreshCw
            size={30}
            className="spin"
            style={{ margin: "0 auto", color: "#2563eb", display: "block" }}
          />

          <p className="loading-text">
            Loading orders...
          </p>

        </div>

      ) : (

        <>

          {/* =================================================
              SUMMARY
          ================================================== */}

          <div style={{ marginBottom: "20px" }}>

            <p className="summary-text">

              {filteredOrders.length}{" "}

              {filteredOrders.length === 1
                ? "Order"
                : "Orders"}

            </p>

            <p className="summary-sub">
              Showing filtered orders
            </p>

          </div>


          {/* =================================================
              EMPTY STATE
          ================================================== */}

          {filteredOrders.length ===
          0 ? (

            <div className="empty-box">

              <div className="empty-icon-wrap">

                <Package
                  size={27}
                  style={{ color: "#94a3b8" }}
                />

              </div>

              <h2 className="empty-title">
                No Orders Found
              </h2>

              <p className="empty-sub">
                Try changing your search or filters.
              </p>

            </div>

          ) : (

            /* =================================================
               ORDERS TABLE
            ================================================== */

            <div className="table-wrap">

              <div className="table-scroll">

                <table className="orders-table">

                  <thead>

                    <tr>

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
                        Payment
                      </th>

                      <th>
                        Status
                      </th>

                      <th className="text-right">
                        Action
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {filteredOrders.map(
                      (order) => (

                        <tr
                          key={order.id}
                        >

                          {/* ORDER */}

                          <td>

                            <p className="cell-strong">
                              {order.order_number}
                            </p>

                            <p className="cell-sub">
                              ID: {order.id}
                            </p>

                          </td>


                          {/* CUSTOMER */}

                          <td>

                            <p className="cell-name">
                              {order.customer?.name ||
                                "Unknown Customer"}
                            </p>

                            <p className="cell-sub">
                              {order.customer?.email ||
                                "-"}
                            </p>

                          </td>


                          {/* DATE */}

                          <td>

                            <p className="cell-date">
                              {formatDate(
                                order.created_at
                              )}
                            </p>

                          </td>


                          {/* AMOUNT */}

                          <td>

                            <p className="cell-strong">
                              {formatMoney(
                                order.total_amount
                              )}
                            </p>

                          </td>


                          {/* PAYMENT */}

                          <td>

                            <p className="payment-method">

                              {order.payment_method ===
                              "online"
                                ? "Online"
                                : "COD"}

                            </p>

                          </td>


                          {/* STATUS */}

                          <td>

                            <span
                              className={getStatusStyle(
                                order.order_status
                              )}
                            >

                              {order.order_status ||
                                "pending"}

                            </span>

                          </td>


                          {/* VIEW */}

                          <td className="text-right" style={{ textAlign: "right" }}>

                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/admin/orders/view/${order.id}`
                                )
                              }
                              className="view-btn"
                            >

                              <Eye
                                size={16}
                              />

                              View

                            </button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

        </>

      )}

    </div>
  );
}


// =====================================================
// CREDIT CARD ICON
// =====================================================

function CreditCardIcon() {

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="filter-icon"
    >

      <rect
        width="20"
        height="14"
        x="2"
        y="5"
        rx="2"
      />

      <line
        x1="2"
        x2="22"
        y1="10"
        y2="10"
      />

    </svg>
  );
}