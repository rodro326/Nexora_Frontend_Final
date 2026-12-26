import { useEffect, useState } from "react";

import {
  TrendingUp,
  ShoppingBag,
  CheckCircle,
  Clock,
  XCircle,
  RotateCcw,
  CalendarDays,
  RefreshCw,
  IndianRupee,
  Package,
  BarChart3,
  Printer,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8003/api";

function getDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDateRange(type) {
  const today = new Date();
  const endDate = getDateString(today);
  const start = new Date(today);

  if (type === "7days") {
    start.setDate(today.getDate() - 6);
  } else if (type === "30days") {
    start.setDate(today.getDate() - 29);
  } else if (type === "month") {
    start.setDate(1);
  }

  return {
    startDate: getDateString(start),
    endDate,
  };
}

function formatCurrency(value) {
  return `৳${Number(value || 0).toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

function formatReportDate(date) {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="sr-stat-card">
      <div className={`sr-stat-icon ${color}`}>
        <Icon size={20} />
      </div>

      <div>
        <p className="sr-stat-label">{label}</p>
        <h2 className="sr-stat-value">{value}</h2>
      </div>
    </div>
  );
}

export default function SalesReport() {
  const initialRange = getDateRange("7days");

  const [filter, setFilter] = useState("7days");
  const [startDate, setStartDate] = useState(initialRange.startDate);
  const [endDate, setEndDate] = useState(initialRange.endDate);

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [printing, setPrinting] = useState(false);

  // Applied report period (used in printed report)
  const [appliedFilter, setAppliedFilter] = useState("7days");
  const [appliedStartDate, setAppliedStartDate] = useState(
    initialRange.startDate
  );
  const [appliedEndDate, setAppliedEndDate] = useState(
    initialRange.endDate
  );

  const fetchSalesReport = async (
    start,
    end,
    rangeType = "custom"
  ) => {
    try {
      setLoading(true);
      setErrorMessage("");

      const token = localStorage.getItem("admin_token");

      if (!token) {
        setErrorMessage(
          "Admin token not found. Please login again."
        );
        return;
      }

      const query = new URLSearchParams({
        start_date: start,
        end_date: end,
      });

      const response = await fetch(
        `${API_URL}/admin/sales-report?${query.toString()}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            `Sales Report API Error: ${response.status}`
        );
      }

      if (!data.success) {
        throw new Error(
          data.message || "Failed to load sales report."
        );
      }

      setReport(data);

      // Save the exact period used for the loaded report
      setAppliedFilter(rangeType);
      setAppliedStartDate(start);
      setAppliedEndDate(end);
    } catch (error) {
      console.error("SALES REPORT ERROR:", error);

      setErrorMessage(
        error.message ||
          "Failed to connect to Sales Report API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesReport(startDate, endDate, "7days");
  }, []);

  const handleFilterChange = (value) => {
    setFilter(value);

    if (value === "custom") {
      return;
    }

    const range = getDateRange(value);

    setStartDate(range.startDate);
    setEndDate(range.endDate);

    fetchSalesReport(
      range.startDate,
      range.endDate,
      value
    );
  };

  const handleCustomDateSubmit = (e) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      setErrorMessage("Please select both dates.");
      return;
    }

    if (startDate > endDate) {
      setErrorMessage(
        "Start date cannot be after end date."
      );
      return;
    }

    fetchSalesReport(startDate, endDate, "custom");
  };

  // Same browser print preview system as Invoice page
  const handlePrint = () => {
    if (!report || printing) return;

    setPrinting(true);
    window.print();
    setPrinting(false);
  };

  const summary = report?.summary || {};
  const dailySales = report?.daily_sales || [];
  const productSales = report?.product_sales || [];

  const maxSales = Math.max(
    ...dailySales.map((item) => Number(item.sales || 0)),
    1
  );

  const cards = [
    {
      label: "Total Revenue",
      value: formatCurrency(summary.total_revenue),
      icon: TrendingUp,
      color: "blue",
    },
    {
      label: "Total Orders",
      value: Number(summary.total_orders || 0).toLocaleString(),
      icon: ShoppingBag,
      color: "purple",
    },
    {
      label: "Completed Orders",
      value: Number(summary.completed_orders || 0).toLocaleString(),
      icon: CheckCircle,
      color: "green",
    },
    {
      label: "Pending Orders",
      value: Number(summary.pending_orders || 0).toLocaleString(),
      icon: Clock,
      color: "orange",
    },
    {
      label: "Cancelled Orders",
      value: Number(summary.cancelled_orders || 0).toLocaleString(),
      icon: XCircle,
      color: "red",
    },
    {
      label: "Refunded Orders",
      value: Number(summary.refunded_orders || 0).toLocaleString(),
      icon: RotateCcw,
      color: "pink",
    },
  ];

  // Report period text for PDF / Print
  const reportPeriod =
    appliedFilter === "custom"
      ? `: ${formatReportDate(
          appliedStartDate
        )} - ${formatReportDate(appliedEndDate)}`
      : appliedFilter === "30days"
      ? `Last 30 Days (${formatReportDate(
          appliedStartDate
        )} - ${formatReportDate(appliedEndDate)})`
      : `Last 7 Days (${formatReportDate(
          appliedStartDate
        )} - ${formatReportDate(appliedEndDate)})`;

  return (
    <div className="sales-report-page">
      <style>{`
        .sales-report-page {
          width: 100%;
          color: #0f172a;
          font-family: inherit;
        }

        .sr-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .sr-title {
          font-size: 25px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }

        .sr-subtitle {
          font-size: 13px;
          color: #64748b;
          margin-top: 6px;
        }

        .sr-refresh-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 16px;
          border: 1px solid #e2e8f0;
          background: white;
          border-radius: 9px;
          color: #334155;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s;
        }

        .sr-refresh-btn:hover {
          background: #f8fafc;
          border-color: #2563eb;
          color: #2563eb;
        }

        .sr-refresh-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .sr-filter-box {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 18px;
          margin-bottom: 22px;
        }

        .sr-filter-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .sr-filter-title {
          font-size: 14px;
          font-weight: 700;
          color: #334155;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sr-filter-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sr-filter-btn {
          padding: 9px 14px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s;
        }

        .sr-filter-btn:hover {
          border-color: #2563eb;
          color: #2563eb;
        }

        .sr-filter-btn.active {
          background: #2563eb;
          border-color: #2563eb;
          color: white;
        }

        .sr-date-form {
          display: flex;
          align-items: end;
          gap: 12px;
          flex-wrap: wrap;
        }

        .sr-date-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          min-width: 160px;
        }

        .sr-date-field label {
          font-size: 12px;
          font-weight: 600;
          color: #475569;
        }

        .sr-date-field input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 13px;
          color: #334155;
          outline: none;
          background: white;
        }

        .sr-date-field input:focus {
          border-color: #2563eb;
        }

        .sr-apply-btn {
          background: #2563eb;
          color: white;
          padding: 11px 18px;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .sr-apply-btn:hover {
          background: #1d4ed8;
        }

        .sr-apply-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .sr-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 22px;
        }

        .sr-stat-card {
          min-height: 120px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: 0.2s;
        }

        .sr-stat-card:hover {
          box-shadow: 0 5px 18px rgba(15, 23, 42, 0.06);
          transform: translateY(-2px);
        }

        .sr-stat-icon {
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sr-stat-icon.blue {
          background: #eff6ff;
          color: #2563eb;
        }

        .sr-stat-icon.purple {
          background: #f5f3ff;
          color: #7c3aed;
        }

        .sr-stat-icon.green {
          background: #ecfdf5;
          color: #059669;
        }

        .sr-stat-icon.orange {
          background: #fff7ed;
          color: #ea580c;
        }

        .sr-stat-icon.red {
          background: #fef2f2;
          color: #dc2626;
        }

        .sr-stat-icon.pink {
          background: #fdf2f8;
          color: #db2777;
        }

        .sr-stat-label {
          color: #64748b;
          font-size: 12px;
          font-weight: 500;
          margin: 0 0 8px;
        }

        .sr-stat-value {
          font-size: 23px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .sr-content-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 18px;
          margin-bottom: 22px;
        }

        .sr-panel {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          min-width: 0;
        }

        .sr-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
        }

        .sr-panel-title {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
        }

        .sr-panel-subtitle {
          font-size: 11px;
          color: #94a3b8;
          margin-top: 5px;
        }

        .sr-chart {
          display: flex;
          align-items: end;
          gap: 12px;
          height: 220px;
          padding-top: 15px;
          overflow-x: auto;
        }

        .sr-chart-column {
          flex: 1;
          min-width: 35px;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: end;
          gap: 9px;
        }

        .sr-chart-value {
          font-size: 10px;
          color: #64748b;
          white-space: nowrap;
        }

        .sr-chart-bar-wrapper {
          height: 165px;
          width: 100%;
          display: flex;
          align-items: end;
          justify-content: center;
        }

        .sr-chart-bar {
          width: 65%;
          min-width: 14px;
          max-width: 35px;
          background: #3b82f6;
          border-radius: 5px 5px 0 0;
          transition: height 0.3s ease;
        }

        .sr-chart-bar:hover {
          background: #1d4ed8;
        }

        .sr-chart-date {
          font-size: 10px;
          color: #64748b;
          white-space: nowrap;
        }

        .sr-average-box {
          margin-top: 20px;
          padding: 16px;
          background: #f8fafc;
          border-radius: 9px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .sr-average-label {
          font-size: 12px;
          color: #64748b;
        }

        .sr-average-value {
          font-size: 18px;
          font-weight: 700;
          color: #2563eb;
        }

        .sr-table-panel {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          overflow: hidden;
        }

        .sr-table-wrapper {
          width: 100%;
          overflow-x: auto;
        }

        .sr-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 550px;
        }

        .sr-table th {
          padding: 13px 14px;
          background: #f8fafc;
          color: #64748b;
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .sr-table td {
          padding: 15px 14px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13px;
          color: #475569;
        }

        .sr-table tbody tr:hover {
          background: #f8fafc;
        }

        .sr-product-name {
          font-weight: 600;
          color: #0f172a !important;
        }

        .sr-product-sales {
          color: #059669 !important;
          font-weight: 700;
        }

        .sr-empty {
          padding: 35px 15px;
          text-align: center;
          color: #94a3b8;
          font-size: 13px;
        }

        .sr-error {
          background: white;
          border: 1px solid #fecaca;
          border-radius: 12px;
          padding: 25px;
          text-align: center;
          color: #dc2626;
          font-size: 14px;
        }

        .sr-loading {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .sr-skeleton {
          height: 120px;
          border-radius: 12px;
          background: #e2e8f0;
          animation: sr-pulse 1.5s infinite;
        }

        @keyframes sr-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }

        @media (max-width: 1000px) {
          .sr-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .sr-content-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Report period: visible only in print */
        .sr-print-header {
          display: none;
        }

        /* Same browser Print Preview workflow as Invoice page */
        @media print {
          @page {
            size: A4 portrait;
            margin: 10mm;
          }

          .sr-print-header {
            display: block !important;
            margin-bottom: 20px !important;
            padding-bottom: 14px !important;
            border-bottom: 2px solid #2563eb !important;
            break-after: avoid;
          }

          .sr-print-header h1 {
            font-size: 22px !important;
            font-weight: 800 !important;
            color: #0f172a !important;
            margin: 0 0 10px !important;
          }

          .sr-print-header p {
            font-size: 12px !important;
            color: #475569 !important;
            margin: 5px 0 !important;
          }

          body * {
            visibility: hidden !important;
          }

          .sales-report-page,
          .sales-report-page * {
            visibility: visible !important;
          }

          .sales-report-page {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }

          .sr-header {
            margin-bottom: 16px !important;
          }

          .sr-header > div:last-child,
          .sr-filter-box {
            display: none !important;
          }

          .sr-stats-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            gap: 10px !important;
          }

          .sr-stat-card,
          .sr-panel,
          .sr-table-panel {
            break-inside: avoid;
            box-shadow: none !important;
          }

          .sr-content-grid {
            grid-template-columns: 1.5fr 1fr !important;
            gap: 12px !important;
          }

          .sr-table-wrapper {
            overflow: visible !important;
          }

          .sr-table {
            min-width: 0 !important;
            width: 100% !important;
          }

          .sr-table th,
          .sr-table td {
            padding: 8px !important;
            font-size: 10px !important;
          }

          .sr-chart {
            overflow: visible !important;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }

        @media (max-width: 600px) {
          .sr-title {
            font-size: 21px;
          }

          .sr-stats-grid {
            grid-template-columns: 1fr;
          }

          .sr-stat-card {
            min-height: 100px;
          }

          .sr-filter-box,
          .sr-panel,
          .sr-table-panel {
            padding: 14px;
          }

          .sr-date-field {
            width: 100%;
          }

          .sr-date-form {
            align-items: stretch;
          }

          .sr-apply-btn {
            width: 100%;
          }

          .sr-loading {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* HEADER */}
      <div className="sr-header">
        <div>
          <h1 className="sr-title">Sales Report</h1>

          <p className="sr-subtitle">
            Monitor your sales performance and order statistics.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="sr-refresh-btn"
            onClick={() =>
              fetchSalesReport(startDate, endDate, appliedFilter)
            }
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh Report
          </button>

          <button
            className="sr-refresh-btn"
            onClick={handlePrint}
            disabled={loading || !report || printing}
          >
            <Printer size={15} />
            {printing ? "Opening Print Preview..." : "Print Report"}
          </button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="sr-filter-box">
        <div className="sr-filter-top">
          <div className="sr-filter-title">
            <CalendarDays size={17} />
            Filter Sales Report
          </div>

          <div className="sr-filter-buttons">
            <button
              className={`sr-filter-btn ${
                filter === "7days" ? "active" : ""
              }`}
              onClick={() => handleFilterChange("7days")}
            >
              Last 7 Days
            </button>

            <button
              className={`sr-filter-btn ${
                filter === "30days" ? "active" : ""
              }`}
              onClick={() => handleFilterChange("30days")}
            >
              Last 30 Days
            </button>

            <button
              className={`sr-filter-btn ${
                filter === "custom" ? "active" : ""
              }`}
              onClick={() => handleFilterChange("custom")}
            >
              Custom Range
            </button>
          </div>
        </div>

        {filter === "custom" && (
          <form
            className="sr-date-form"
            onSubmit={handleCustomDateSubmit}
          >
            <div className="sr-date-field">
              <label>Start Date</label>

              <input
                type="date"
                value={startDate}
                onChange={(e) =>
                  setStartDate(e.target.value)
                }
                required
              />
            </div>

            <div className="sr-date-field">
              <label>End Date</label>

              <input
                type="date"
                value={endDate}
                min={startDate}
                onChange={(e) =>
                  setEndDate(e.target.value)
                }
                required
              />
            </div>

            <button
              type="submit"
              className="sr-apply-btn"
              disabled={loading}
            >
              Apply Filter
            </button>
          </form>
        )}
      </div>

      {/* LOADING */}
      {loading && (
        <div className="sr-loading">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="sr-skeleton"
            />
          ))}
        </div>
      )}

      {/* ERROR */}
      {!loading && errorMessage && (
        <div className="sr-error">
          <p>{errorMessage}</p>

          <button
            className="sr-apply-btn"
            style={{ marginTop: 15 }}
            onClick={() =>
              fetchSalesReport(
                startDate,
                endDate,
                appliedFilter
              )
            }
          >
            Try Again
          </button>
        </div>
      )}

      {/* REPORT DATA */}
      {!loading && !errorMessage && report && (
        <div className="sr-pdf-content">

          {/* PRINT REPORT PERIOD */}
          <div className="sr-print-header">
            <h1>NEXORA - SALES REPORT</h1>

            <p>
              <strong>Report Period:</strong> {reportPeriod}
            </p>

            <p>
              <strong>Generated On:</strong>{" "}
              {new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>

          {/* SUMMARY CARDS */}
          <div className="sr-stats-grid">
            {cards.map((card) => (
              <StatCard
                key={card.label}
                label={card.label}
                value={card.value}
                icon={card.icon}
                color={card.color}
              />
            ))}
          </div>

          {/* CHART AND SUMMARY */}
          <div className="sr-content-grid">
            <div className="sr-panel">
              <div className="sr-panel-header">
                <div>
                  <h3 className="sr-panel-title">
                    Daily Sales Overview
                  </h3>

                  <p className="sr-panel-subtitle">
                    Revenue from completed orders
                  </p>
                </div>

                <BarChart3
                  size={20}
                  color="#2563eb"
                />
              </div>

              {dailySales.length > 0 ? (
                <div className="sr-chart">
                  {dailySales.map((item, index) => {
                    const sales = Number(item.sales || 0);

                    const height =
                      sales > 0
                        ? Math.max(
                            (sales / maxSales) * 100,
                            5
                          )
                        : 0;

                    return (
                      <div
                        className="sr-chart-column"
                        key={`${item.date}-${index}`}
                        title={`${item.date}: ${formatCurrency(sales)}`}
                      >
                        <span className="sr-chart-value">
                          {sales > 0
                            ? formatCurrency(sales)
                            : "৳0"}
                        </span>

                        <div className="sr-chart-bar-wrapper">
                          <div
                            className="sr-chart-bar"
                            style={{
                              height: `${height}%`,
                            }}
                          />
                        </div>

                        <span className="sr-chart-date">
                          {new Date(
                            `${item.date}T00:00:00`
                          ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                          })}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="sr-empty">
                  No daily sales data available.
                </div>
              )}
            </div>

            {/* SALES SUMMARY */}
            <div className="sr-panel">
              <div className="sr-panel-header">
                <div>
                  <h3 className="sr-panel-title">
                    Sales Summary
                  </h3>

                  <p className="sr-panel-subtitle">
                    Average order performance
                  </p>
                </div>

                <IndianRupee
                  size={20}
                  color="#059669"
                />
              </div>

              <div className="sr-average-box">
                <span className="sr-average-label">
                  Average Order Value
                </span>

                <span className="sr-average-value">
                  {formatCurrency(
                    summary.average_order_value
                  )}
                </span>
              </div>

              <div className="sr-average-box">
                <span className="sr-average-label">
                  Completed Orders
                </span>

                <span className="sr-average-value">
                  {Number(
                    summary.completed_orders || 0
                  ).toLocaleString()}
                </span>
              </div>

              <div className="sr-average-box">
                <span className="sr-average-label">
                  Total Revenue
                </span>

                <span className="sr-average-value">
                  {formatCurrency(
                    summary.total_revenue
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* PRODUCT SALES TABLE */}
          <div className="sr-table-panel">
            <div className="sr-panel-header">
              <div>
                <h3 className="sr-panel-title">
                  Selling Products
                </h3>

                <p className="sr-panel-subtitle">
                  Product-wise sales performance
                </p>
              </div>

              <Package
                size={20}
                color="#2563eb"
              />
            </div>

            <div className="sr-table-wrapper">
              <table className="sr-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Product ID</th>
                    <th>Quantity Sold</th>
                    <th>Total Sales</th>
                  </tr>
                </thead>

                <tbody>
                  {productSales.length > 0 ? (
                    productSales.map((product, index) => (
                      <tr
                        key={
                          product.product_id || index
                        }
                      >
                        <td className="sr-product-name">
                          {product.product_name}
                        </td>

                        <td>
                          {product.product_id || "N/A"}
                        </td>

                        <td>
                          {Number(
                            product.total_quantity || 0
                          ).toLocaleString()}
                        </td>

                        <td className="sr-product-sales">
                          {formatCurrency(
                            product.total_sales
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">
                        <div className="sr-empty">
                          No product sales available for
                          this date range.
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}