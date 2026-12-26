import React, { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

const Refunds = () => {
  const [refunds, setRefunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchRefunds = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/payments-refunds");

      const data = response.data;

      if (data?.success) {
        setRefunds(data.refunds || []);
      } else {
        setRefunds([]);
        setError(
          data?.message || "Failed to load refund requests."
        );
      }
    } catch (err) {
      console.error("Refund loading error:", err);

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load refund requests.";

      setError(message);
      setRefunds([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRefunds();
  }, []);

  const approveRefund = async (refundId) => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this refund request?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setProcessingId(refundId);
      setError("");

      const response = await api.patch(
        `/admin/payments/${refundId}/approve`
      );

      const data = response.data;

      if (!data?.success) {
        throw new Error(
          data?.message || "Failed to approve refund."
        );
      }

      await fetchRefunds();
    } catch (err) {
      console.error("Refund approval error:", err);

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to approve refund.";

      setError(message);
    } finally {
      setProcessingId(null);
    }
  };

  const completeRefund = async (refundId) => {
    const confirmed = window.confirm(
      "Are you sure you want to complete this refund?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setProcessingId(refundId);
      setError("");

      const response = await api.patch(
        `/admin/payments/${refundId}/refund`
      );

      const data = response.data;

      if (!data?.success) {
        throw new Error(
          data?.message || "Failed to complete refund."
        );
      }

      await fetchRefunds();
    } catch (err) {
      console.error("Refund completion error:", err);

      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to complete refund.";

      setError(message);
    } finally {
      setProcessingId(null);
    }
  };

  const getStatusStyle = (status) => {
    if (status === "pending") {
      return {
        backgroundColor: "#fef3c7",
        color: "#92400e",
      };
    }

    if (status === "approved") {
      return {
        backgroundColor: "#dbeafe",
        color: "#1d4ed8",
      };
    }

    if (status === "completed") {
      return {
        backgroundColor: "#dcfce7",
        color: "#166534",
      };
    }

    if (status === "rejected") {
      return {
        backgroundColor: "#fee2e2",
        color: "#991b1b",
      };
    }

    return {
      backgroundColor: "#f1f5f9",
      color: "#475569",
    };
  };

  const formatStatus = (status) => {
    if (!status) {
      return "-";
    }

    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  /*
  |--------------------------------------------------------------------------
  | Refund Summary
  |--------------------------------------------------------------------------
  */

  const completedRefunds = useMemo(() => {
    return refunds.filter(
      (refund) => refund.status === "completed"
    );
  }, [refunds]);

  const totalRefundAmount = useMemo(() => {
    return completedRefunds.reduce(
      (total, refund) =>
        total + Number(refund.refund_amount || 0),
      0
    );
  }, [completedRefunds]);

  const isToday = (dateValue) => {
    if (!dateValue) {
      return false;
    }

    const date = new Date(dateValue);
    const today = new Date();

    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const todaysRefunds = useMemo(() => {
    return completedRefunds.filter((refund) =>
      isToday(refund.created_at)
    );
  }, [completedRefunds]);

  const todaysRefundAmount = useMemo(() => {
    return todaysRefunds.reduce(
      (total, refund) =>
        total + Number(refund.refund_amount || 0),
      0
    );
  }, [todaysRefunds]);

  const totalRefundCount = completedRefunds.length;

  /*
  |--------------------------------------------------------------------------
  | Search
  |--------------------------------------------------------------------------
  */

  const filteredRefunds = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) {
      return refunds;
    }

    return refunds.filter((refund) => {
      const orderNumber = String(
        refund.order_number || ""
      ).toLowerCase();

      const orderId = String(
        refund.order_id || ""
      ).toLowerCase();

      const customerName = String(
        refund.customer?.name || ""
      ).toLowerCase();

      const customerEmail = String(
        refund.customer?.email || ""
      ).toLowerCase();

      const reason = String(
        refund.reason || ""
      ).toLowerCase();

      const description = String(
        refund.description || ""
      ).toLowerCase();

      return (
        orderNumber.includes(keyword) ||
        orderId.includes(keyword) ||
        customerName.includes(keyword) ||
        customerEmail.includes(keyword) ||
        reason.includes(keyword) ||
        description.includes(keyword)
      );
    });
  }, [refunds, search]);

  return (
    <div
      style={{
        padding: "28px",
        minHeight: "100%",
        backgroundColor: "#f8fafc",
        boxSizing: "border-box",
      }}
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "24px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Refunds
          </h1>

          <p
            style={{
              margin: "6px 0 0",
              fontSize: "14px",
              color: "#64748b",
            }}
          >
            Manage online payment refund requests.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchRefunds}
          disabled={loading}
          style={{
            border: "1px solid #cbd5e1",
            backgroundColor: "#ffffff",
            color: "#334155",
            padding: "9px 14px",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "13px",
            fontWeight: 700,
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* =====================================================
          ERROR
      ===================================================== */}

      {error && (
        <div
          style={{
            marginBottom: "18px",
            padding: "12px 14px",
            borderRadius: "8px",
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          {error}
        </div>
      )}

      {/* =====================================================
          SUMMARY CARDS
      ===================================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
          marginBottom: "24px",
        }}
      >
        {/* Total Refund Amount */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#64748b",
              marginBottom: "10px",
            }}
          >
            Total Refund Amount
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            ৳{totalRefundAmount.toFixed(2)}
          </div>

          <div
            style={{
              marginTop: "6px",
              fontSize: "12px",
              color: "#94a3b8",
            }}
          >
            Total completed refund amount
          </div>
        </div>

        {/* Today's Refund */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#64748b",
              marginBottom: "10px",
            }}
          >
            Today's Refund
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            ৳{todaysRefundAmount.toFixed(2)}
          </div>

          <div
            style={{
              marginTop: "6px",
              fontSize: "12px",
              color: "#94a3b8",
            }}
          >
            Refund completed today
          </div>
        </div>

        {/* Total Refunds */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "#64748b",
              marginBottom: "10px",
            }}
          >
            Total Refunds
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            {totalRefundCount}
          </div>

          <div
            style={{
              marginTop: "6px",
              fontSize: "12px",
              color: "#94a3b8",
            }}
          >
            Completed refund transactions
          </div>
        </div>
      </div>

      {/* =====================================================
          SEARCH BAR
      ===================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "16px",
          marginBottom: "18px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
          }}
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order, customer, email, reason..."
            style={{
              width: "100%",
              height: "42px",
              boxSizing: "border-box",
              border: "1px solid #cbd5e1",
              borderRadius: "8px",
              padding: "0 42px 0 14px",
              outline: "none",
              fontSize: "13px",
              color: "#334155",
              backgroundColor: "#ffffff",
            }}
          />

          <span
            style={{
              position: "absolute",
              right: "14px",
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "17px",
              color: "#94a3b8",
              pointerEvents: "none",
            }}
          >
            🔍
          </span>
        </div>

        {search.trim() && (
          <div
            style={{
              marginTop: "8px",
              fontSize: "12px",
              color: "#64748b",
            }}
          >
            Showing {filteredRefunds.length} result
            {filteredRefunds.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>

      {/* =====================================================
          REFUND TABLE
      ===================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        {loading ? (
          <div
            style={{
              padding: "50px",
              textAlign: "center",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Loading refund requests...
          </div>
        ) : refunds.length === 0 ? (
          <div
            style={{
              padding: "60px 20px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              No refund requests found.
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#94a3b8",
              }}
            >
              Online refund requests will appear here.
            </div>
          </div>
        ) : filteredRefunds.length === 0 ? (
          <div
            style={{
              padding: "60px 20px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              No matching refunds found.
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#94a3b8",
              }}
            >
              Try searching with a different keyword.
            </div>
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              overflowX: "auto",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "1050px",
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: "#f8fafc",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  <th style={thStyle}>Order</th>
                  <th style={thStyle}>Customer</th>
                  <th style={thStyle}>Original Amount</th>
                  <th style={thStyle}>Fine</th>
                  <th style={thStyle}>Refund Amount</th>
                  <th style={thStyle}>Reason</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredRefunds.map((refund) => {
                  const statusStyle =
                    getStatusStyle(refund.status);

                  const isProcessing =
                    processingId === refund.id;

                  return (
                    <tr
                      key={refund.id}
                      style={{
                        borderBottom:
                          "1px solid #f1f5f9",
                      }}
                    >
                      {/* Order */}
                      <td style={tdStyle}>
                        <div
                          style={{
                            fontWeight: 700,
                            color: "#0f172a",
                          }}
                        >
                          {refund.order_number ||
                            `ORD-${refund.order_id}`}
                        </div>

                        <div
                          style={{
                            marginTop: "3px",
                            fontSize: "12px",
                            color: "#94a3b8",
                          }}
                        >
                          Refund #{refund.id}
                        </div>
                      </td>

                      {/* Customer */}
                      <td style={tdStyle}>
                        <div
                          style={{
                            fontWeight: 600,
                            color: "#334155",
                          }}
                        >
                          {refund.customer?.name ||
                            "Unknown Customer"}
                        </div>

                        <div
                          style={{
                            marginTop: "3px",
                            fontSize: "12px",
                            color: "#94a3b8",
                          }}
                        >
                          {refund.customer?.email || "-"}
                        </div>
                      </td>

                      {/* Original Amount */}
                      <td style={tdStyle}>
                        <span
                          style={{
                            fontWeight: 700,
                            color: "#334155",
                          }}
                        >
                          ৳
                          {Number(
                            refund.original_amount || 0
                          ).toFixed(2)}
                        </span>
                      </td>

                      {/* Fine */}
                      <td style={tdStyle}>
                        <div
                          style={{
                            fontWeight: 600,
                            color: "#64748b",
                          }}
                        >
                          {Number(
                            refund.fine_percent || 0
                          ).toFixed(2)}
                          %
                        </div>

                        <div
                          style={{
                            marginTop: "3px",
                            fontSize: "12px",
                            color: "#94a3b8",
                          }}
                        >
                          ৳
                          {Number(
                            refund.fine_amount || 0
                          ).toFixed(2)}
                        </div>
                      </td>

                      {/* Refund Amount */}
                      <td style={tdStyle}>
                        <span
                          style={{
                            fontWeight: 800,
                            color: "#16a34a",
                          }}
                        >
                          ৳
                          {Number(
                            refund.refund_amount || 0
                          ).toFixed(2)}
                        </span>
                      </td>

                      {/* Reason */}
                      <td style={tdStyle}>
                        <div
                          style={{
                            maxWidth: "180px",
                            color: "#475569",
                            fontSize: "13px",
                          }}
                        >
                          {refund.reason || "-"}
                        </div>

                        {refund.description && (
                          <div
                            style={{
                              marginTop: "4px",
                              maxWidth: "180px",
                              fontSize: "12px",
                              color: "#94a3b8",
                              overflow: "hidden",
                              textOverflow: "ellMobileis",
                              whiteSpace: "nowrap",
                            }}
                            title={refund.description}
                          >
                            {refund.description}
                          </div>
                        )}
                      </td>

                      {/* Status */}
                      <td style={tdStyle}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            padding: "5px 9px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 800,
                            ...statusStyle,
                          }}
                        >
                          {formatStatus(
                            refund.status
                          )}
                        </span>
                      </td>

                      {/* Action */}
                      <td style={tdStyle}>
                        {refund.status === "pending" && (
                          <button
                            type="button"
                            onClick={() =>
                              approveRefund(refund.id)
                            }
                            disabled={isProcessing}
                            style={{
                              border: "none",
                              backgroundColor:
                                "#2563eb",
                              color: "#ffffff",
                              padding: "8px 12px",
                              borderRadius: "7px",
                              cursor: isProcessing
                                ? "not-allowed"
                                : "pointer",
                              fontSize: "12px",
                              fontWeight: 800,
                              opacity: isProcessing
                                ? 0.6
                                : 1,
                            }}
                          >
                            {isProcessing
                              ? "Processing..."
                              : "Approve"}
                          </button>
                        )}

                        {refund.status === "approved" && (
                          <button
                            type="button"
                            onClick={() =>
                              completeRefund(refund.id)
                            }
                            disabled={isProcessing}
                            style={{
                              border: "none",
                              backgroundColor:
                                "#16a34a",
                              color: "#ffffff",
                              padding: "8px 12px",
                              borderRadius: "7px",
                              cursor: isProcessing
                                ? "not-allowed"
                                : "pointer",
                              fontSize: "12px",
                              fontWeight: 800,
                              opacity: isProcessing
                                ? 0.6
                                : 1,
                            }}
                          >
                            {isProcessing
                              ? "Processing..."
                              : "Complete Refund"}
                          </button>
                        )}

                        {refund.status === "completed" && (
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: 700,
                              color: "#16a34a",
                            }}
                          >
                            Refund Completed
                          </span>
                        )}

                        {refund.status === "rejected" && (
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: 700,
                              color: "#dc2626",
                            }}
                          >
                            Rejected
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const thStyle = {
  padding: "13px 14px",
  textAlign: "left",
  fontSize: "12px",
  fontWeight: 800,
  color: "#64748b",
  whiteSpace: "nowrap",
};

const tdStyle = {
  padding: "14px",
  verticalAlign: "middle",
  fontSize: "13px",
  color: "#475569",
};

export default Refunds;