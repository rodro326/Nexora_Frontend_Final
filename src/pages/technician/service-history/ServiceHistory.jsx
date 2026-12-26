import { useEffect, useState } from "react";

import {
  FiTool,
  FiCalendar,
  FiMapPin,
  FiUser,
  FiEye,
  FiCheckCircle,
  FiPackage,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

export default function ServiceHistory() {
  const navigate = useNavigate();

  // =========================================================
  // STATE
  // =========================================================

  const [serviceHistory, setServiceHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // FETCH COMPLETED TECHNICIAN SERVICES
  // =========================================================

  useEffect(() => {
    const fetchServiceHistory = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem(
          "technician_token"
        );

        if (!token) {
          setError(
            "Technician authentication token not found."
          );

          setLoading(false);
          return;
        }

        const response = await fetch(
          "http://127.0.0.1:8000/api/technician/assignments",
          {
            method: "GET",

            headers: {
              Accept: "application/json",

              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        console.log(
          "SERVICE HISTORY API RESPONSE:",
          data
        );

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to load service history."
          );
        }

        // ===================================================
        // API ASSIGNMENTS
        // ===================================================

        const assignments = Array.isArray(
          data.assignments
        )
          ? data.assignments
          : [];

        console.log(
          "TECHNICIAN ASSIGNMENTS FOR HISTORY:",
          assignments
        );

        // ===================================================
        // ONLY COMPLETED SERVICES
        // ===================================================

        const completedServices =
          assignments.filter((assignment) => {
            const status = normalizeStatus(
              assignment.order_status ||
                assignment.status ||
                assignment.assignment_status ||
                assignment.assignmentStatus ||
                assignment.job_status ||
                assignment.jobStatus
            );

            return [
              "completed",
              "complete",
              "done",
              "finished",
              "resolved",
            ].includes(status);
          });

        console.log(
          "COMPLETED SERVICE HISTORY:",
          completedServices
        );

        setServiceHistory(completedServices);
      } catch (err) {
        console.error(
          "Unable to fetch technician service history:",
          err
        );

        setError(
          err.message ||
            "Unable to load service history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServiceHistory();
  }, []);

  // =========================================================
  // NORMALIZE STATUS
  // =========================================================

  function normalizeStatus(status) {
    if (!status) {
      return "";
    }

    return String(status)
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, "_");
  }

  // =========================================================
  // CUSTOMER NAME
  // =========================================================

  const getCustomerName = (assignment) => {
    return (
      assignment.customer?.name ||
      assignment.customer?.full_name ||
      assignment.customer?.fullName ||
      assignment.customer_name ||
      assignment.customerName ||
      "Customer"
    );
  };

  // =========================================================
  // CUSTOMER PHONE
  // =========================================================

  const getCustomerPhone = (assignment) => {
    return (
      assignment.customer?.phone ||
      assignment.customer?.mobile ||
      assignment.phone ||
      assignment.customer_phone ||
      "Not available"
    );
  };

  // =========================================================
  // ORDER NUMBER
  // =========================================================

  const getOrderNumber = (assignment) => {
    return (
      assignment.order_number ||
      assignment.order_no ||
      assignment.orderNumber ||
      assignment.number ||
      `Order #${assignment.id}`
    );
  };

  // =========================================================
  // ADDRESS
  // =========================================================

  const getAddress = (assignment) => {
    return (
      assignment.address ||
      assignment.delivery_address ||
      assignment.shipping_address ||
      assignment.delivery_location ||
      assignment.customer?.address ||
      assignment.customer?.full_address ||
      "Address not available"
    );
  };

  // =========================================================
  // SERVICE NAME
  // =========================================================

  const getServiceName = (assignment) => {
    return (
      assignment.service_name ||
      assignment.serviceName ||
      assignment.service_type ||
      assignment.serviceType ||
      assignment.service ||
      assignment.order?.service_name ||
      "Completed Service"
    );
  };

  // =========================================================
  // ITEMS
  // =========================================================

  const getItems = (assignment) => {
    if (
      !Array.isArray(assignment.items) ||
      assignment.items.length === 0
    ) {
      return [];
    }

    return assignment.items;
  };

  // =========================================================
  // PRODUCT NAME
  // =========================================================

  const getProductName = (item) => {
    return (
      item.product?.name ||
      item.product?.title ||
      item.name ||
      item.product_name ||
      "Product"
    );
  };

  // =========================================================
  // QUANTITY
  // =========================================================

  const getQuantity = (item) => {
    return (
      item.quantity ||
      item.qty ||
      1
    );
  };

  // =========================================================
  // SERVICE DATE
  // =========================================================

  const getServiceDate = (assignment) => {
    return (
      assignment.completed_at ||
      assignment.completedAt ||
      assignment.service_date ||
      assignment.serviceDate ||
      assignment.updated_at ||
      assignment.updatedAt ||
      assignment.created_at ||
      assignment.createdAt ||
      null
    );
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDate = (date) => {
    if (!date) {
      return "Not available";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  // =========================================================
  // TOTAL
  // =========================================================

  const getTotalAmount = (assignment) => {
    if (
      assignment.total_amount !== undefined &&
      assignment.total_amount !== null
    ) {
      return assignment.total_amount;
    }

    if (
      assignment.grand_total !== undefined &&
      assignment.grand_total !== null
    ) {
      return assignment.grand_total;
    }

    if (
      assignment.total !== undefined &&
      assignment.total !== null
    ) {
      return assignment.total;
    }

    return null;
  };

  // =========================================================
  // VIEW DETAILS
  // =========================================================

  const handleViewDetails = (assignment) => {
    navigate(
      `/technician/assignments/view/${assignment.id}`
    );
  };

  // =========================================================
  // STATISTICS
  // =========================================================

  const totalServices =
    serviceHistory.length;

  const completedServices =
    serviceHistory.length;

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <>
      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div
        style={{
          marginBottom: "28px",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            fontWeight: 800,
            color: "#0f172a",
          }}
        >
          Service History
        </h1>

        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          View your previously completed service jobs.
        </p>
      </div>

      {/* =====================================================
          SUMMARY CARDS
      ===================================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* ===================================================
            TOTAL SERVICES
        =================================================== */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor: "#eff6ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiTool size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Total Services
            </span>
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            {loading ? "..." : totalServices}
          </div>
        </div>

        {/* ===================================================
            COMPLETED
        =================================================== */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor: "#dcfce7",
                color: "#16a34a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiCheckCircle size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Completed
            </span>
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#16a34a",
            }}
          >
            {loading ? "..." : completedServices}
          </div>
        </div>
      </div>

      {/* =====================================================
          HISTORY SECTION
      ===================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        {/* ===================================================
            SECTION HEADER
        =================================================== */}

        <div
          style={{
            marginBottom: "22px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "19px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Completed Services
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            A record of your completed customer services.
          </p>
        </div>

        {/* ===================================================
            ERROR
        =================================================== */}

        {error && (
          <div
            style={{
              padding: "14px 16px",
              marginBottom: "18px",
              borderRadius: "10px",
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            {error}
          </div>
        )}

        {/* ===================================================
            LOADING
        =================================================== */}

        {loading && (
          <div
            style={{
              minHeight: "180px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#64748b",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Loading service history...
          </div>
        )}

        {/* ===================================================
            EMPTY
        =================================================== */}

        {!loading &&
          !error &&
          serviceHistory.length === 0 && (
            <div
              style={{
                minHeight: "180px",
                border: "1px dashed #cbd5e1",
                borderRadius: "14px",
                backgroundColor: "#f8fafc",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "30px",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    backgroundColor: "#eff6ff",
                    color: "#2563eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                  }}
                >
                  <FiTool size={22} />
                </div>

                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#475569",
                    marginBottom: "7px",
                  }}
                >
                  No completed services yet
                </div>

                <div
                  style={{
                    fontSize: "13px",
                    color: "#94a3b8",
                  }}
                >
                  Your completed service jobs will appear here.
                </div>
              </div>
            </div>
          )}

        {/* ===================================================
            SERVICE LIST
        =================================================== */}

        {!loading &&
          !error &&
          serviceHistory.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {serviceHistory.map(
                (service) => {
                  const items =
                    getItems(service);

                  const total =
                    getTotalAmount(service);

                  return (
                    <div
                      key={service.id}
                      style={{
                        border:
                          "1px solid #e2e8f0",
                        borderRadius: "14px",
                        padding: "20px",
                        backgroundColor:
                          "#ffffff",
                      }}
                    >
                      {/* =====================================
                          TOP ROW
                      ====================================== */}

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent:
                            "space-between",
                          gap: "15px",
                          flexWrap: "wrap",
                          marginBottom: "18px",
                        }}
                      >
                        {/* Order Information */}

                        <div
                          style={{
                            display: "flex",
                            alignItems:
                              "center",
                            gap: "12px",
                          }}
                        >
                          <div
                            style={{
                              width: "42px",
                              height: "42px",
                              borderRadius:
                                "11px",
                              backgroundColor:
                                "#eff6ff",
                              color:
                                "#2563eb",
                              display: "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                            }}
                          >
                            <FiTool
                              size={20}
                            />
                          </div>

                          <div>
                            <div
                              style={{
                                fontSize:
                                  "15px",
                                fontWeight:
                                  800,
                                color:
                                  "#0f172a",
                              }}
                            >
                              {getOrderNumber(
                                service
                              )}
                            </div>

                            <div
                              style={{
                                marginTop:
                                  "3px",
                                fontSize:
                                  "12px",
                                color:
                                  "#64748b",
                              }}
                            >
                              {getServiceName(
                                service
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Completed Badge */}

                        <span
                          style={{
                            display:
                              "inline-flex",
                            alignItems:
                              "center",
                            gap: "5px",
                            padding:
                              "6px 11px",
                            borderRadius:
                              "999px",
                            fontSize:
                              "12px",
                            fontWeight:
                              700,
                            color:
                              "#15803d",
                            backgroundColor:
                              "#dcfce7",
                          }}
                        >
                          <FiCheckCircle
                            size={13}
                          />

                          Completed
                        </span>
                      </div>

                      {/* =====================================
                          DETAILS
                      ====================================== */}

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(180px, 1fr))",
                          gap: "18px",
                          paddingTop: "16px",
                          borderTop:
                            "1px solid #f1f5f9",
                        }}
                      >
                        {/* Customer */}

                        <div>
                          <div
                            style={{
                              fontSize:
                                "11px",
                              color:
                                "#94a3b8",
                              marginBottom:
                                "5px",
                            }}
                          >
                            Customer
                          </div>

                          <div
                            style={{
                              display:
                                "flex",
                              alignItems:
                                "center",
                              gap: "6px",
                              fontSize:
                                "13px",
                              fontWeight:
                                700,
                              color:
                                "#334155",
                            }}
                          >
                            <FiUser
                              size={15}
                            />

                            {getCustomerName(
                              service
                            )}
                          </div>
                        </div>

                        {/* Phone */}

                        <div>
                          <div
                            style={{
                              fontSize:
                                "11px",
                              color:
                                "#94a3b8",
                              marginBottom:
                                "5px",
                            }}
                          >
                            Phone
                          </div>

                          <div
                            style={{
                              fontSize:
                                "13px",
                              fontWeight:
                                700,
                              color:
                                "#334155",
                            }}
                          >
                            {getCustomerPhone(
                              service
                            )}
                          </div>
                        </div>

                        {/* Service Date */}

                        <div>
                          <div
                            style={{
                              fontSize:
                                "11px",
                              color:
                                "#94a3b8",
                              marginBottom:
                                "5px",
                            }}
                          >
                            Service Date
                          </div>

                          <div
                            style={{
                              display:
                                "flex",
                              alignItems:
                                "center",
                              gap: "6px",
                              fontSize:
                                "13px",
                              fontWeight:
                                700,
                              color:
                                "#334155",
                            }}
                          >
                            <FiCalendar
                              size={15}
                            />

                            {formatDate(
                              getServiceDate(
                                service
                              )
                            )}
                          </div>
                        </div>

                        {/* Location */}

                        <div>
                          <div
                            style={{
                              fontSize:
                                "11px",
                              color:
                                "#94a3b8",
                              marginBottom:
                                "5px",
                            }}
                          >
                            Location
                          </div>

                          <div
                            style={{
                              display:
                                "flex",
                              alignItems:
                                "flex-start",
                              gap: "6px",
                              fontSize:
                                "13px",
                              fontWeight:
                                700,
                              color:
                                "#334155",
                              lineHeight:
                                1.5,
                            }}
                          >
                            <FiMapPin
                              size={15}
                              style={{
                                flexShrink: 0,
                                marginTop:
                                  "2px",
                              }}
                            />

                            <span>
                              {getAddress(
                                service
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* =====================================
                          PRODUCTS
                      ====================================== */}

                      {items.length > 0 && (
                        <div
                          style={{
                            marginTop:
                              "18px",
                            paddingTop:
                              "16px",
                            borderTop:
                              "1px solid #f1f5f9",
                          }}
                        >
                          <div
                            style={{
                              fontSize:
                                "11px",
                              color:
                                "#94a3b8",
                              marginBottom:
                                "10px",
                            }}
                          >
                            Service Items
                          </div>

                          <div
                            style={{
                              display:
                                "flex",
                              flexDirection:
                                "column",
                              gap: "8px",
                            }}
                          >
                            {items.map(
                              (
                                item,
                                index
                              ) => (
                                <div
                                  key={
                                    item.id ||
                                    item.product_id ||
                                    index
                                  }
                                  style={{
                                    display:
                                      "flex",
                                    alignItems:
                                      "center",
                                    justifyContent:
                                      "space-between",
                                    gap: "12px",
                                    padding:
                                      "10px 12px",
                                    backgroundColor:
                                      "#f8fafc",
                                    borderRadius:
                                      "9px",
                                  }}
                                >
                                  <div
                                    style={{
                                      display:
                                        "flex",
                                      alignItems:
                                        "center",
                                      gap: "9px",
                                      minWidth: 0,
                                    }}
                                  >
                                    <FiPackage
                                      size={
                                        15
                                      }
                                      color="#64748b"
                                    />

                                    <span
                                      style={{
                                        fontSize:
                                          "13px",
                                        fontWeight:
                                          700,
                                        color:
                                          "#334155",
                                        overflow:
                                          "hidden",
                                        textOverflow:
                                          "ellMobileis",
                                        whiteSpace:
                                          "nowrap",
                                      }}
                                    >
                                      {getProductName(
                                        item
                                      )}
                                    </span>
                                  </div>

                                  <span
                                    style={{
                                      flexShrink:
                                        0,
                                      fontSize:
                                        "12px",
                                      fontWeight:
                                        700,
                                      color:
                                        "#64748b",
                                    }}
                                  >
                                    Qty:{" "}
                                    {getQuantity(
                                      item
                                    )}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      )}

                      {/* =====================================
                          TOTAL
                      ====================================== */}

                      {total !== null && (
                        <div
                          style={{
                            display:
                              "flex",
                            justifyContent:
                              "flex-end",
                            marginTop:
                              "14px",
                          }}
                        >
                          <div
                            style={{
                              fontSize:
                                "14px",
                              fontWeight:
                                800,
                              color:
                                "#0f172a",
                            }}
                          >
                            Total: {total}
                          </div>
                        </div>
                      )}

                      {/* =====================================
                          ACTION
                      ====================================== */}

                      <div
                        style={{
                          display:
                            "flex",
                          justifyContent:
                            "flex-end",
                          marginTop:
                            "18px",
                          paddingTop:
                            "16px",
                          borderTop:
                            "1px solid #f1f5f9",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            handleViewDetails(
                              service
                            )
                          }
                          style={{
                            display:
                              "flex",
                            alignItems:
                              "center",
                            gap: "7px",
                            padding:
                              "9px 14px",
                            border:
                              "none",
                            borderRadius:
                              "9px",
                            backgroundColor:
                              "#eff6ff",
                            color:
                              "#2563eb",
                            fontSize:
                              "12px",
                            fontWeight:
                              700,
                            cursor:
                              "pointer",
                          }}
                        >
                          <FiEye
                            size={15}
                          />

                          View Details
                        </button>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
      </div>
    </>
  );
}