import { useEffect, useState } from "react";

import {
  FiClipboard,
  FiCalendar,
  FiMapPin,
  FiEye,
  FiPackage,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

export default function MyAssignments() {
  const navigate = useNavigate();

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // GET STATUS
  // =========================================================

  const getAssignmentStatus = (assignment) => {
    return String(
      assignment?.order_status ??
        assignment?.status ??
        assignment?.orderStatus ??
        assignment?.assignment_status ??
        assignment?.assignmentStatus ??
        ""
    )
      .trim()
      .toLowerCase();
  };

  // =========================================================
  // CHECK COMPLETED
  // =========================================================

  const isCompleted = (assignment) => {
    const status = getAssignmentStatus(assignment);

    return (
      status === "completed" ||
      status === "complete" ||
      status === "finished"
    );
  };

  // =========================================================
  // GET ASSIGNMENT DATE
  //
  // IMPORTANT:
  // updated_at is intentionally NOT used.
  // =========================================================

  const getAssignmentDate = (assignment) => {
    return (
      assignment?.assigned_at ||
      assignment?.assignment_created_at ||
      assignment?.assignment_createdAt ||
      assignment?.created_at ||
      assignment?.createdAt ||
      assignment?.order_created_at ||
      assignment?.orderCreatedAt ||
      null
    );
  };

  // =========================================================
  // GET SORT TIME
  // =========================================================

  const getSortTime = (assignment) => {
    const date = getAssignmentDate(assignment);

    if (!date) {
      return 0;
    }

    const time = new Date(date).getTime();

    if (Number.isNaN(time)) {
      return 0;
    }

    return time;
  };

  // =========================================================
  // SORT ASSIGNMENTS
  //
  // RULE:
  //
  // ACTIVE TASKS
  //       ↓
  //       ↓ newest first
  //
  // COMPLETED TASKS
  //       ↓
  //       ↓ newest completed first
  //
  // NEVER mix completed with active.
  // =========================================================

  const sortAssignments = (list) => {
    return [...list].sort((a, b) => {
      const aCompleted = isCompleted(a);
      const bCompleted = isCompleted(b);

      // -----------------------------------------------------
      // 1. ACTIVE ALWAYS COMES BEFORE COMPLETED
      // -----------------------------------------------------

      if (!aCompleted && bCompleted) {
        return -1;
      }

      if (aCompleted && !bCompleted) {
        return 1;
      }

      // -----------------------------------------------------
      // 2. SAME GROUP:
      // NEWEST FIRST
      // -----------------------------------------------------

      const aTime = getSortTime(a);
      const bTime = getSortTime(b);

      if (aTime !== bTime) {
        return bTime - aTime;
      }

      // -----------------------------------------------------
      // 3. FINAL FALLBACK:
      // HIGHER ID = NEWER
      // -----------------------------------------------------

      const aId = Number(a?.id) || 0;
      const bId = Number(b?.id) || 0;

      return bId - aId;
    });
  };

  // =========================================================
  // FETCH ASSIGNMENTS
  // =========================================================

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        setLoading(true);
        setError("");

        const token =
          localStorage.getItem("technician_token");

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
          "TECHNICIAN ASSIGNMENTS API RESPONSE:",
          data
        );

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to load assignments."
          );
        }

        // ===================================================
        // GET ARRAY FROM API
        // ===================================================

        let receivedAssignments = [];

        if (Array.isArray(data?.assignments)) {
          receivedAssignments = data.assignments;
        } else if (Array.isArray(data?.data)) {
          receivedAssignments = data.data;
        } else if (Array.isArray(data)) {
          receivedAssignments = data;
        }

        console.log(
          "TECHNICIAN ASSIGNMENTS BEFORE SORT:",
          receivedAssignments
        );

        // ===================================================
        // DEBUG EACH TASK
        // ===================================================

        receivedAssignments.forEach(
          (assignment, index) => {
            console.log(
              `TASK ${index + 1}:`,
              assignment
            );

            console.log(
              `TASK ${index + 1} STATUS:`,
              getAssignmentStatus(assignment)
            );

            console.log(
              `TASK ${index + 1} DATE:`,
              getAssignmentDate(assignment)
            );

            console.log(
              `TASK ${index + 1} COMPLETED:`,
              isCompleted(assignment)
            );
          }
        );

        // ===================================================
        // SORT
        //
        // ACTIVE FIRST
        // COMPLETED LAST
        // NEWEST FIRST INSIDE EACH GROUP
        // ===================================================

        const sortedAssignments =
          sortAssignments(receivedAssignments);

        console.log(
          "TECHNICIAN ASSIGNMENTS AFTER SORT:",
          sortedAssignments
        );

        // ===================================================
        // DEBUG FINAL ORDER
        // ===================================================

        sortedAssignments.forEach(
          (assignment, index) => {
            console.log(
              `FINAL POSITION ${index + 1}:`,
              {
                id: assignment?.id,
                order_number:
                  assignment?.order_number,
                status:
                  getAssignmentStatus(assignment),
                date:
                  getAssignmentDate(assignment),
                completed:
                  isCompleted(assignment),
              }
            );
          }
        );

        setAssignments(sortedAssignments);
      } catch (err) {
        console.error(
          "Unable to fetch technician assignments:",
          err
        );

        setError(
          err?.message ||
            "Unable to load technician assignments."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  // =========================================================
  // STATISTICS
  // =========================================================

  const totalAssignments =
    assignments.length;

  const pendingAssignments =
    assignments.filter((item) => {
      const status =
        getAssignmentStatus(item);

      return (
        status === "assigned" ||
        status === "pending"
      );
    }).length;

  const inProgressAssignments =
    assignments.filter((item) => {
      const status =
        getAssignmentStatus(item);

      return (
        status === "confirmed" ||
        status === "processing" ||
        status === "in_progress" ||
        status === "in-progress"
      );
    }).length;

  const completedAssignments =
    assignments.filter((item) =>
      isCompleted(item)
    ).length;

  // =========================================================
  // STATUS LABEL
  // =========================================================

  const getStatusLabel = (status) => {
    if (!status) {
      return "Unknown";
    }

    return String(status)
      .replaceAll("_", " ")
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );
  };

  // =========================================================
  // STATUS COLOR
  // =========================================================

  const getStatusColor = (status) => {
    const normalizedStatus =
      String(status || "")
        .trim()
        .toLowerCase();

    if (
      normalizedStatus === "pending" ||
      normalizedStatus === "assigned"
    ) {
      return {
        color: "#b45309",
        backgroundColor: "#fef3c7",
      };
    }

    if (
      normalizedStatus === "confirmed" ||
      normalizedStatus === "processing" ||
      normalizedStatus === "in_progress" ||
      normalizedStatus === "in-progress"
    ) {
      return {
        color: "#1d4ed8",
        backgroundColor: "#dbeafe",
      };
    }

    if (
      normalizedStatus === "completed" ||
      normalizedStatus === "complete" ||
      normalizedStatus === "finished"
    ) {
      return {
        color: "#15803d",
        backgroundColor: "#dcfce7",
      };
    }

    if (
      normalizedStatus === "cancelled" ||
      normalizedStatus === "canceled"
    ) {
      return {
        color: "#b91c1c",
        backgroundColor: "#fee2e2",
      };
    }

    return {
      color: "#475569",
      backgroundColor: "#f1f5f9",
    };
  };

  // =========================================================
  // DATE FORMAT
  // =========================================================

  const formatDate = (date) => {
    if (!date) {
      return "Not available";
    }

    const parsedDate = new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return String(date);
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
  // CUSTOMER NAME
  // =========================================================

  const getCustomerName = (assignment) => {
    return (
      assignment?.customer?.name ||
      assignment?.customer?.full_name ||
      assignment?.customer?.fullName ||
      assignment?.customer_name ||
      assignment?.customerName ||
      "Customer"
    );
  };

  // =========================================================
  // CUSTOMER PHONE
  // =========================================================

  const getCustomerPhone = (assignment) => {
    return (
      assignment?.customer?.phone ||
      assignment?.customer?.mobile ||
      assignment?.phone ||
      assignment?.customer_phone ||
      assignment?.customerPhone ||
      "Not available"
    );
  };

  // =========================================================
  // ORDER NUMBER
  // =========================================================

  const getOrderNumber = (assignment) => {
    return (
      assignment?.order_number ||
      assignment?.order_no ||
      assignment?.orderNumber ||
      assignment?.number ||
      assignment?.order?.order_number ||
      assignment?.order?.orderNumber ||
      `Order #${assignment?.id}`
    );
  };

  // =========================================================
  // ADDRESS
  // =========================================================

  const getAddress = (assignment) => {
    if (assignment?.address) {
      return assignment.address;
    }

    if (assignment?.delivery_address) {
      return assignment.delivery_address;
    }

    if (assignment?.shipping_address) {
      return assignment.shipping_address;
    }

    if (assignment?.customer?.address) {
      return assignment.customer.address;
    }

    if (assignment?.customer?.full_address) {
      return assignment.customer.full_address;
    }

    if (assignment?.location) {
      return assignment.location;
    }

    return "Address not available";
  };

  // =========================================================
  // ITEMS
  // =========================================================

  const getItems = (assignment) => {
    if (
      Array.isArray(assignment?.items)
    ) {
      return assignment.items;
    }

    if (
      Array.isArray(
        assignment?.order?.items
      )
    ) {
      return assignment.order.items;
    }

    return [];
  };

  // =========================================================
  // PRODUCT NAME
  // =========================================================

  const getProductName = (item) => {
    return (
      item?.product?.name ||
      item?.product?.title ||
      item?.name ||
      item?.product_name ||
      item?.productName ||
      "Product"
    );
  };

  // =========================================================
  // QUANTITY
  // =========================================================

  const getQuantity = (item) => {
    return (
      item?.quantity ??
      item?.qty ??
      1
    );
  };

  // =========================================================
  // TOTAL
  // =========================================================

  const getTotal = (assignment) => {
    return (
      assignment?.total_amount ??
      assignment?.grand_total ??
      assignment?.total ??
      assignment?.order?.total_amount ??
      assignment?.order?.grand_total ??
      assignment?.order?.total ??
      null
    );
  };

  // =========================================================
  // VIEW DETAILS
  // =========================================================

  const handleViewDetails = (
    assignment
  ) => {
    navigate(
      `/technician/assignments/view/${assignment.id}`
    );
  };

  // =========================================================
  // PAGE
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
          My Assignments
        </h1>

        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          View and manage your assigned orders.
        </p>
      </div>

      {/* =====================================================
          STATISTICS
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
        {/* TOTAL */}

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
              <FiClipboard size={19} />
            </div>

            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              Total Assignments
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
            {loading
              ? "..."
              : totalAssignments}
          </div>
        </div>

        {/* PENDING */}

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
              fontSize: "13px",
              fontWeight: 600,
              color: "#64748b",
            }}
          >
            Pending
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#f59e0b",
            }}
          >
            {loading
              ? "..."
              : pendingAssignments}
          </div>
        </div>

        {/* IN PROGRESS */}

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
              fontSize: "13px",
              fontWeight: 600,
              color: "#64748b",
            }}
          >
            In Progress
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#2563eb",
            }}
          >
            {loading
              ? "..."
              : inProgressAssignments}
          </div>
        </div>

        {/* COMPLETED */}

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
              fontSize: "13px",
              fontWeight: 600,
              color: "#64748b",
            }}
          >
            Completed
          </div>

          <div
            style={{
              marginTop: "14px",
              fontSize: "30px",
              fontWeight: 800,
              color: "#16a34a",
            }}
          >
            {loading
              ? "..."
              : completedAssignments}
          </div>
        </div>
      </div>

      {/* =====================================================
          ASSIGNED ORDERS
      ===================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            marginBottom: "20px",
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
            Assigned Orders
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            Active assignments appear first, followed by
            completed assignments.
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
            Loading your assignments...
          </div>
        )}

        {/* ===================================================
            EMPTY
        =================================================== */}

        {!loading &&
          !error &&
          assignments.length === 0 && (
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
                    margin:
                      "0 auto 12px",
                  }}
                >
                  <FiClipboard size={22} />
                </div>

                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#475569",
                    marginBottom: "7px",
                  }}
                >
                  No assignments yet
                </div>

                <div
                  style={{
                    fontSize: "13px",
                    color: "#94a3b8",
                  }}
                >
                  Orders assigned to you will appear here.
                </div>
              </div>
            </div>
          )}

        {/* ===================================================
            ASSIGNMENT LIST
        =================================================== */}

        {!loading &&
          !error &&
          assignments.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {assignments.map(
                (assignment) => {
                  const status =
                    getAssignmentStatus(
                      assignment
                    );

                  const statusStyle =
                    getStatusColor(status);

                  const items =
                    getItems(assignment);

                  const total =
                    getTotal(assignment);

                  return (
                    <div
                      key={
                        assignment.id
                      }
                      style={{
                        border:
                          "1px solid #e2e8f0",
                        borderRadius:
                          "14px",
                        padding:
                          "20px",
                        backgroundColor:
                          "#ffffff",
                      }}
                    >
                      {/* =================================================
                          HEADER
                      ================================================= */}

                      <div
                        style={{
                          display: "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "space-between",
                          gap: "15px",
                          flexWrap:
                            "wrap",
                          marginBottom:
                            "18px",
                        }}
                      >
                        <div
                          style={{
                            display:
                              "flex",
                            alignItems:
                              "center",
                            gap: "12px",
                          }}
                        >
                          <div
                            style={{
                              width:
                                "42px",
                              height:
                                "42px",
                              borderRadius:
                                "11px",
                              backgroundColor:
                                "#eff6ff",
                              color:
                                "#2563eb",
                              display:
                                "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                            }}
                          >
                            <FiClipboard
                              size={
                                20
                              }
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
                                assignment
                              )}
                            </div>

                            <div
                              style={{
                                marginTop:
                                  "3px",
                                fontSize:
                                  "12px",
                                color:
                                  "#94a3b8",
                              }}
                            >
                              Order ID: #
                              {
                                assignment.id
                              }
                            </div>
                          </div>
                        </div>

                        {/* STATUS */}

                        <span
                          style={{
                            padding:
                              "6px 11px",
                            borderRadius:
                              "999px",
                            fontSize:
                              "12px",
                            fontWeight:
                              700,
                            color:
                              statusStyle.color,
                            backgroundColor:
                              statusStyle.backgroundColor,
                          }}
                        >
                          {getStatusLabel(
                            status
                          )}
                        </span>
                      </div>

                      {/* =================================================
                          INFORMATION
                      ================================================= */}

                      <div
                        style={{
                          display:
                            "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(180px, 1fr))",
                          gap: "18px",
                          paddingTop:
                            "16px",
                          borderTop:
                            "1px solid #f1f5f9",
                        }}
                      >
                        {/* CUSTOMER */}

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
                              fontSize:
                                "13px",
                              fontWeight:
                                700,
                              color:
                                "#334155",
                            }}
                          >
                            {getCustomerName(
                              assignment
                            )}
                          </div>
                        </div>

                        {/* PHONE */}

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
                              assignment
                            )}
                          </div>
                        </div>

                        {/* CREATED */}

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
                            Created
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
                              size={
                                15
                              }
                            />

                            {formatDate(
                              getAssignmentDate(
                                assignment
                              )
                            )}
                          </div>
                        </div>

                        {/* LOCATION */}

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
                              size={
                                15
                              }
                              style={{
                                flexShrink:
                                  0,
                                marginTop:
                                  "2px",
                              }}
                            />

                            <span>
                              {getAddress(
                                assignment
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* =================================================
                          ORDER ITEMS
                      ================================================= */}

                      {items.length >
                        0 && (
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
                            Order Items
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
                                    item?.id ||
                                    item?.product_id ||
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
                                      minWidth:
                                        0,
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
                                          "ellipsis",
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

                      {/* =================================================
                          TOTAL
                      ================================================= */}

                      {total !==
                        null &&
                        total !==
                          undefined && (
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
                              Total:{" "}
                              {total}
                            </div>
                          </div>
                        )}

                      {/* =================================================
                          VIEW DETAILS
                      ================================================= */}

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
                              assignment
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
                              "#2563eb",
                            color:
                              "#ffffff",
                            fontSize:
                              "12px",
                            fontWeight:
                              700,
                            cursor:
                              "pointer",
                          }}
                        >
                          <FiEye
                            size={
                              15
                            }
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