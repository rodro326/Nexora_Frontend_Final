import { useEffect, useMemo, useState } from "react";

import {
  FiClipboard,
  FiCalendar,
  FiMapPin,
  FiEye,
  FiPackage,
  FiDollarSign,
  FiCheckCircle,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";

export default function MyAssignments() {
  const navigate = useNavigate();

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [receivingId, setReceivingId] = useState(null);

  // Status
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

  // Completed
  const isCompleted = (assignment) => {
    const status = getAssignmentStatus(assignment);

    return (
      status === "completed" ||
      status === "complete" ||
      status === "finished"
    );
  };

  // Date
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

  // Received date
  const getReceivedDate = (assignment) => {
    return (
      assignment?.technician_received_at ||
      assignment?.technicianReceivedAt ||
      null
    );
  };

  // Sort time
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

  // Sort
  const sortAssignments = (list) => {
    return [...list].sort((a, b) => {
      const aCompleted = isCompleted(a);
      const bCompleted = isCompleted(b);

      if (!aCompleted && bCompleted) {
        return -1;
      }

      if (aCompleted && !bCompleted) {
        return 1;
      }

      const aTime = getSortTime(a);
      const bTime = getSortTime(b);

      if (aTime !== bTime) {
        return bTime - aTime;
      }

      const aId = Number(a?.id) || 0;
      const bId = Number(b?.id) || 0;

      return bId - aId;
    });
  };

  // Payment method
  const getPaymentMethod = (assignment) => {
    const method = String(
      assignment?.payment_method ??
        assignment?.paymentMethod ??
        assignment?.payment_type ??
        assignment?.paymentType ??
        assignment?.order?.payment_method ??
        ""
    )
      .trim()
      .toLowerCase();

    if (
      method === "cod" ||
      method === "cash" ||
      method === "cash_on_delivery" ||
      method === "cash-on-delivery" ||
      method === "cash on delivery"
    ) {
      return "cod";
    }

    if (
      method === "online" ||
      method === "online_banking" ||
      method === "online-banking" ||
      method === "online banking" ||
      method === "card"
    ) {
      return "online";
    }

    return method;
  };

  // COD
  const isCOD = (assignment) => {
    return getPaymentMethod(assignment) === "cod";
  };

  // Online
  const isOnline = (assignment) => {
    return getPaymentMethod(assignment) === "online";
  };

  // Received
  const isTechnicianReceived = (assignment) => {
    const value =
      assignment?.technician_received ??
      assignment?.technicianReceived ??
      false;

    return (
      value === true ||
      value === 1 ||
      value === "1" ||
      value === "true"
    );
  };

  // Fetch assignments
  useEffect(() => {
    const fetchAssignments = async () => {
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
          "TECHNICIAN ASSIGNMENTS API RESPONSE:",
          data
        );

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to load assignments."
          );
        }

        let receivedAssignments = [];

        if (Array.isArray(data?.assignments)) {
          receivedAssignments = data.assignments;
        } else if (Array.isArray(data?.data)) {
          receivedAssignments = data.data;
        } else if (Array.isArray(data)) {
          receivedAssignments = data;
        }

        const sortedAssignments =
          sortAssignments(receivedAssignments);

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

  // Statistics
  const totalAssignments = assignments.length;

  const pendingAssignments = assignments.filter(
    (item) => {
      const status = getAssignmentStatus(item);

      return (
        status === "assigned" ||
        status === "pending"
      );
    }
  ).length;

  const inProgressAssignments =
    assignments.filter((item) => {
      const status = getAssignmentStatus(item);

      return (
        status === "confirmed" ||
        status === "started" ||
        status === "processing" ||
        status === "in_progress" ||
        status === "in-progress"
      );
    }).length;

  const completedAssignments =
    assignments.filter((item) =>
      isCompleted(item)
    ).length;

  // Total
  const getTotal = (assignment) => {
    const value =
      assignment?.total_amount ??
      assignment?.grand_total ??
      assignment?.total ??
      assignment?.order?.total_amount ??
      assignment?.order?.grand_total ??
      assignment?.order?.total ??
      0;

    const number = Number(value);

    return Number.isNaN(number) ? 0 : number;
  };

  // Check today
  const isToday = (date) => {
    if (!date) {
      return false;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return false;
    }

    const today = new Date();

    return (
      parsedDate.getFullYear() ===
        today.getFullYear() &&
      parsedDate.getMonth() ===
        today.getMonth() &&
      parsedDate.getDate() ===
        today.getDate()
    );
  };

  // Collection
  const collection = useMemo(() => {
    let today = 0;
    let total = 0;

    assignments.forEach((assignment) => {
      if (!isCOD(assignment)) {
        return;
      }

      if (!isTechnicianReceived(assignment)) {
        return;
      }

      const amount = getTotal(assignment);

      total += amount;

      const receivedDate =
        getReceivedDate(assignment);

      if (isToday(receivedDate)) {
        today += amount;
      }
    });

    return {
      today,
      total,
    };
  }, [assignments]);

  // Filter
  const filteredAssignments = useMemo(() => {
    if (activeFilter === "cod") {
      return assignments.filter((item) =>
        isCOD(item)
      );
    }

    if (activeFilter === "online") {
      return assignments.filter((item) =>
        isOnline(item)
      );
    }

    return assignments;
  }, [assignments, activeFilter]);

  // Status label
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

  // Status color
  const getStatusColor = (status) => {
    const normalizedStatus = String(status || "")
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
      normalizedStatus === "started" ||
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

  // Date format
  const formatDate = (date) => {
    if (!date) {
      return "Not available";
    }

    const parsedDate = new Date(date);

    if (
      Number.isNaN(parsedDate.getTime())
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

  // Customer name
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

  // Customer phone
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

  // Order number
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

  // Address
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

  // Items
  const getItems = (assignment) => {
    if (Array.isArray(assignment?.items)) {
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

  // Product name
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

  // Quantity
  const getQuantity = (item) => {
    return (
      item?.quantity ??
      item?.qty ??
      1
    );
  };

  // View details
  const handleViewDetails = (assignment) => {
    navigate(
      `/technician/assignments/view/${assignment.id}`
    );
  };

  // Receive cash
  const handleReceiveCash = async (assignment) => {
    if (!isCOD(assignment)) {
      return;
    }

    if (
      isTechnicianReceived(assignment)
    ) {
      return;
    }

    try {
      setReceivingId(assignment.id);
      setError("");

      const token = localStorage.getItem(
        "technician_token"
      );

      if (!token) {
        throw new Error(
          "Technician authentication token not found."
        );
      }

      const response = await fetch(
        `http://127.0.0.1:8000/api/technician/orders/${assignment.id}/received`,
        {
          method: "PATCH",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Unable to receive cash."
        );
      }

      console.log(
        "CASH RECEIVED RESPONSE:",
        data
      );

      // Update assignment
      setAssignments((previous) => {
        const updated = previous.map(
          (item) => {
            if (item.id !== assignment.id) {
              return item;
            }

            return {
              ...item,
              technician_received: true,
              technician_received_at:
                data?.technician_received_at ||
                new Date().toISOString(),
            };
          }
        );

        return sortAssignments(updated);
      });
    } catch (err) {
      console.error(
        "Unable to receive cash:",
        err
      );

      setError(
        err?.message ||
          "Unable to receive cash."
      );
    } finally {
      setReceivingId(null);
    }
  };

  return (
    <>
      {/* Header */}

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

      {/* Collection Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
          marginBottom: "24px",
        }}
      >
        {/* Today's Collection */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
            boxShadow:
              "0 2px 8px rgba(15, 23, 42, 0.04)",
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
                width: "42px",
                height: "42px",
                borderRadius: "11px",
                backgroundColor: "#ecfdf5",
                color: "#16a34a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiDollarSign size={21} />
            </div>

            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#64748b",
                }}
              >
                Today's Collection
              </div>

              <div
                style={{
                  marginTop: "4px",
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                ৳ {collection.today.toLocaleString(
                  "en-BD"
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Total Collection */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "22px",
            boxShadow:
              "0 2px 8px rgba(15, 23, 42, 0.04)",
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
                width: "42px",
                height: "42px",
                borderRadius: "11px",
                backgroundColor: "#eff6ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FiCheckCircle size={21} />
            </div>

            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#64748b",
                }}
              >
                Total Collection
              </div>

              <div
                style={{
                  marginTop: "4px",
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                ৳ {collection.total.toLocaleString(
                  "en-BD"
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {/* Total */}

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

        {/* Pending */}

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

        {/* In Progress */}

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

        {/* Completed */}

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

      {/* Assigned Orders */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        {/* Header */}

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
            Active assignments appear first,
            followed by completed assignments.
          </p>
        </div>

        {/* Filters */}

        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <button
            type="button"
            onClick={() =>
              setActiveFilter("all")
            }
            style={{
              padding: "9px 16px",
              border: "none",
              borderRadius: "9px",
              backgroundColor:
                activeFilter === "all"
                  ? "#2563eb"
                  : "#f1f5f9",
              color:
                activeFilter === "all"
                  ? "#ffffff"
                  : "#475569",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            All
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveFilter("cod")
            }
            style={{
              padding: "9px 16px",
              border: "none",
              borderRadius: "9px",
              backgroundColor:
                activeFilter === "cod"
                  ? "#16a34a"
                  : "#f1f5f9",
              color:
                activeFilter === "cod"
                  ? "#ffffff"
                  : "#475569",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            COD
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveFilter("online")
            }
            style={{
              padding: "9px 16px",
              border: "none",
              borderRadius: "9px",
              backgroundColor:
                activeFilter === "online"
                  ? "#7c3aed"
                  : "#f1f5f9",
              color:
                activeFilter === "online"
                  ? "#ffffff"
                  : "#475569",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Online Banking
          </button>
        </div>

        {/* Error */}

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

        {/* Loading */}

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

        {/* Empty */}

        {!loading &&
          !error &&
          filteredAssignments.length === 0 && (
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
                  No assignments found
                </div>

                <div
                  style={{
                    fontSize: "13px",
                    color: "#94a3b8",
                  }}
                >
                  Orders assigned to you will
                  appear here.
                </div>
              </div>
            </div>
          )}

        {/* Assignment List */}

        {!loading &&
          !error &&
          filteredAssignments.length > 0 && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {filteredAssignments.map(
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

                  const cod =
                    isCOD(assignment);

                  const online =
                    isOnline(assignment);

                  const received =
                    isTechnicianReceived(
                      assignment
                    );

                  return (
                    <div
                      key={assignment.id}
                      style={{
                        border:
                          "1px solid #e2e8f0",
                        borderRadius:
                          "14px",
                        padding: "20px",
                        backgroundColor:
                          "#ffffff",
                      }}
                    >
                      {/* Header */}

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

                        <div
                          style={{
                            display: "flex",
                            alignItems:
                              "center",
                            gap: "8px",
                            flexWrap:
                              "wrap",
                          }}
                        >
                          {/* Payment */}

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
                              color: cod
                                ? "#166534"
                                : "#6d28d9",
                              backgroundColor:
                                cod
                                  ? "#dcfce7"
                                  : "#ede9fe",
                            }}
                          >
                            {cod
                              ? "Cash on Delivery"
                              : online
                              ? "Online Banking"
                              : "Payment"}
                          </span>

                          {/* Status */}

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
                      </div>

                      {/* Information */}

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(180px, 1fr))",
                          gap: "18px",
                          paddingTop:
                            "16px",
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
                              assignment
                            )}
                          </div>
                        </div>

                        {/* Created */}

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
                              size={15}
                            />

                            {formatDate(
                              getAssignmentDate(
                                assignment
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

                      {/* Collection */}

                      {cod && (
                        <div
                          style={{
                            marginTop:
                              "18px",
                            padding:
                              "14px",
                            borderRadius:
                              "10px",
                            backgroundColor:
                              received
                                ? "#ecfdf5"
                                : "#fffbeb",
                            border:
                              received
                                ? "1px solid #bbf7d0"
                                : "1px solid #fde68a",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "space-between",
                            gap: "12px",
                            flexWrap:
                              "wrap",
                          }}
                        >
                          <div>
                            <div
                              style={{
                                fontSize:
                                  "11px",
                                color:
                                  "#64748b",
                                marginBottom:
                                  "4px",
                              }}
                            >
                              COD Amount
                            </div>

                            <div
                              style={{
                                fontSize:
                                  "17px",
                                fontWeight:
                                  800,
                                color:
                                  "#0f172a",
                              }}
                            >
                              ৳{" "}
                              {total.toLocaleString(
                                "en-BD"
                              )}
                            </div>
                          </div>

                          {received ? (
                            <div
                              style={{
                                display:
                                  "flex",
                                alignItems:
                                  "center",
                                gap: "7px",
                                padding:
                                  "9px 13px",
                                borderRadius:
                                  "9px",
                                backgroundColor:
                                  "#dcfce7",
                                color:
                                  "#15803d",
                                fontSize:
                                  "12px",
                                fontWeight:
                                  700,
                              }}
                            >
                              <FiCheckCircle
                                size={15}
                              />

                              Cash Received
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handleReceiveCash(
                                  assignment
                                )
                              }
                              disabled={
                                receivingId ===
                                assignment.id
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
                                  "#16a34a",
                                color:
                                  "#ffffff",
                                fontSize:
                                  "12px",
                                fontWeight:
                                  700,
                                cursor:
                                  receivingId ===
                                  assignment.id
                                    ? "not-allowed"
                                    : "pointer",
                                opacity:
                                  receivingId ===
                                  assignment.id
                                    ? 0.7
                                    : 1,
                              }}
                            >
                              <FiDollarSign
                                size={15}
                              />

                              {receivingId ===
                              assignment.id
                                ? "Receiving..."
                                : "Received Cash"}
                            </button>
                          )}
                        </div>
                      )}

                      {/* Online Info */}

                      {online && (
                        <div
                          style={{
                            marginTop:
                              "18px",
                            padding:
                              "12px 14px",
                            borderRadius:
                              "9px",
                            backgroundColor:
                              "#f5f3ff",
                            color:
                              "#6d28d9",
                            fontSize:
                              "12px",
                            fontWeight:
                              600,
                          }}
                        >
                          Online payment. No cash
                          collection required.
                        </div>
                      )}

                      {/* Items */}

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

                      {/* Total */}

                      {total > 0 && (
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
                            Total: ৳{" "}
                            {total.toLocaleString(
                              "en-BD"
                            )}
                          </div>
                        </div>
                      )}

                      {/* Buttons */}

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