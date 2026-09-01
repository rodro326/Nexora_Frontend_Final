import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  FiArrowLeft,
  FiCalendar,
  FiCheck,
  FiClipboard,
  FiClock,
  FiMapPin,
  FiPackage,
  FiPhone,
  FiPlay,
  FiUser,
  FiX,
} from "react-icons/fi";

export default function MyAssignmentView() {
  const navigate = useNavigate();
  const { id } = useParams();

  const API_BASE_URL = "http://127.0.0.1:8000/api";

  const [assignment, setAssignment] = useState(null);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ============================================================
  // TOKEN
  // ============================================================

  const getToken = () => {
    return localStorage.getItem("technician_token");
  };

  // ============================================================
  // NORMALIZE BOOLEAN
  // ============================================================

  const toBoolean = (value) => {
    if (typeof value === "boolean") {
      return value;
    }

    if (typeof value === "number") {
      return value === 1;
    }

    if (typeof value === "string") {
      const normalized = value.trim().toLowerCase();

      if (
        normalized === "true" ||
        normalized === "1" ||
        normalized === "yes" ||
        normalized === "received"
      ) {
        return true;
      }

      if (
        normalized === "false" ||
        normalized === "0" ||
        normalized === "no" ||
        normalized === "not_received"
      ) {
        return false;
      }
    }

    return Boolean(value);
  };

  // ============================================================
  // NORMALIZE STATUS
  // ============================================================

  const normalizeStatus = (status) => {
    if (!status) {
      return "assigned";
    }

    return String(status)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "_");
  };

  // ============================================================
  // GET ASSIGNMENT FROM API RESPONSE
  // ============================================================

  const extractAssignment = (data) => {
    if (!data) {
      return null;
    }

    if (data.assignment) {
      return data.assignment;
    }

    if (data.data?.assignment) {
      return data.data.assignment;
    }

    if (data.data?.order) {
      return data.data.order;
    }

    if (data.data) {
      return data.data;
    }

    if (data.order) {
      return data.order;
    }

    return data;
  };

  // ============================================================
  // FETCH ASSIGNMENT
  // ============================================================

  const fetchAssignment = async () => {
    try {
      setLoading(true);
      setError("");

      const token = getToken();

      if (!token) {
        setError("Technician authentication token not found.");
        return;
      }

      if (!id) {
        setError("Assignment ID not found.");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/technician/orders/${id}`,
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
          data?.message ||
            data?.error ||
            "Unable to load assignment details."
        );
      }

      const assignmentData = extractAssignment(data);

      if (!assignmentData) {
        throw new Error("Assignment details not found.");
      }

      console.log(
        "FULL ASSIGNMENT RESPONSE:",
        assignmentData
      );

      console.log(
        "technician_received:",
        assignmentData.technician_received
      );

      console.log(
        "order_status:",
        assignmentData.order_status
      );

      console.log(
        "status:",
        assignmentData.status
      );

      setAssignment(assignmentData);
    } catch (err) {
      console.error(
        "Unable to fetch assignment details:",
        err
      );

      setError(
        err?.message ||
          "Unable to load assignment details."
      );
    } finally {
      setLoading(false);
    }
  };

  // ============================================================
  // INITIAL FETCH
  // ============================================================

  useEffect(() => {
    fetchAssignment();
  }, [id]);

  // ============================================================
  // STATUS
  // ============================================================

  const currentStatus = normalizeStatus(
    assignment?.order_status ||
      assignment?.status ||
      assignment?.order?.order_status ||
      "assigned"
  );

  // ============================================================
  // TECHNICIAN RECEIVED
  // ============================================================

  const technicianReceived = toBoolean(
    assignment?.technician_received ??
      assignment?.technicianReceived ??
      assignment?.received ??
      assignment?.is_received ??
      false
  );

  // ============================================================
  // STATUS LABEL
  // ============================================================

  const getStatusLabel = (status) => {
    if (!status) {
      return "Unknown";
    }

    return String(status)
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );
  };

  // ============================================================
  // STATUS COLOR
  // ============================================================

  const getStatusColor = (status) => {
    switch (normalizeStatus(status)) {
      case "assigned":
        return {
          color: "#b45309",
          backgroundColor: "#fef3c7",
        };

      case "processing":
        return {
          color: "#1d4ed8",
          backgroundColor: "#dbeafe",
        };

      case "completed":
        return {
          color: "#15803d",
          backgroundColor: "#dcfce7",
        };

      case "cancelled":
        return {
          color: "#b91c1c",
          backgroundColor: "#fee2e2",
        };

      case "pending":
        return {
          color: "#475569",
          backgroundColor: "#f1f5f9",
        };

      case "confirmed":
        return {
          color: "#0369a1",
          backgroundColor: "#e0f2fe",
        };

      default:
        return {
          color: "#475569",
          backgroundColor: "#f1f5f9",
        };
    }
  };

  // ============================================================
  // DATE
  // ============================================================

  const formatDate = (date) => {
    if (!date) {
      return "Not available";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // ============================================================
  // DATE TIME
  // ============================================================

  const formatDateTime = (date) => {
    if (!date) {
      return "Not available";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ============================================================
  // CUSTOMER
  // ============================================================

  const getCustomerName = () => {
    return (
      assignment?.customer?.name ||
      assignment?.customer?.full_name ||
      assignment?.customer?.fullName ||
      assignment?.customer_name ||
      assignment?.user?.name ||
      "Customer"
    );
  };

  const getCustomerPhone = () => {
    return (
      assignment?.customer?.phone ||
      assignment?.customer?.mobile ||
      assignment?.phone ||
      assignment?.customer_phone ||
      "Not available"
    );
  };

  const getCustomerEmail = () => {
    return (
      assignment?.customer?.email ||
      assignment?.email ||
      assignment?.customer_email ||
      "Not available"
    );
  };

  // ============================================================
  // ORDER NUMBER
  // ============================================================

  const getOrderNumber = () => {
    return (
      assignment?.order_number ||
      assignment?.order_no ||
      assignment?.orderNumber ||
      assignment?.number ||
      assignment?.order?.order_number ||
      `Order #${assignment?.id || id}`
    );
  };

  // ============================================================
  // ADDRESS
  // ============================================================

  const getAddress = () => {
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

    return "Address not available";
  };

  // ============================================================
  // ITEMS
  // ============================================================

  const getItems = () => {
    if (
      !Array.isArray(assignment?.items)
    ) {
      return [];
    }

    return assignment.items;
  };

  // ============================================================
  // PRODUCT NAME
  // ============================================================

  const getProductName = (item) => {
    return (
      item?.product?.name ||
      item?.product?.title ||
      item?.name ||
      item?.product_name ||
      item?.product?.product_name ||
      "Product"
    );
  };

  // ============================================================
  // PRODUCT PRICE
  // ============================================================

  const getProductPrice = (item) => {
    return (
      item?.unit_price ??
      item?.price ??
      item?.product?.price ??
      null
    );
  };

  // ============================================================
  // QUANTITY
  // ============================================================

  const getQuantity = (item) => {
    return (
      item?.quantity ??
      item?.qty ??
      1
    );
  };

  // ============================================================
  // TOTAL
  // ============================================================

  const getTotalAmount = () => {
    if (!assignment) {
      return null;
    }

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

    if (
      assignment.order?.total_amount !== undefined &&
      assignment.order?.total_amount !== null
    ) {
      return assignment.order.total_amount;
    }

    return null;
  };

  // ============================================================
  // UPDATE STATUS
  // ============================================================

  const updateStatus = async (newStatus) => {
    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const token = getToken();

      if (!token) {
        throw new Error(
          "Technician authentication token not found."
        );
      }

      const normalizedNewStatus =
        normalizeStatus(newStatus);

      const allowedStatuses = [
        "pending",
        "confirmed",
        "processing",
        "assigned",
        "completed",
        "cancelled",
      ];

      if (
        !allowedStatuses.includes(
          normalizedNewStatus
        )
      ) {
        throw new Error(
          `Invalid order status: ${normalizedNewStatus}`
        );
      }

      if (
        currentStatus === normalizedNewStatus
      ) {
        setSuccess(
          `Order is already ${getStatusLabel(
            normalizedNewStatus
          )}.`
        );

        return;
      }

      console.log(
        "UPDATING STATUS:",
        normalizedNewStatus
      );

      const response = await fetch(
        `${API_BASE_URL}/technician/orders/${id}/status`,
        {
          method: "PATCH",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: normalizedNewStatus,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "STATUS UPDATE RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Unable to update order status."
        );
      }

      const updatedAssignment =
        extractAssignment(data);

      if (updatedAssignment) {
        setAssignment(updatedAssignment);
      } else {
        setAssignment((previous) => {
          if (!previous) {
            return previous;
          }

          return {
            ...previous,

            order_status:
              normalizedNewStatus,

            status:
              normalizedNewStatus,
          };
        });
      }

      setSuccess(
        `Order status updated to ${getStatusLabel(
          normalizedNewStatus
        )}.`
      );

      // Get latest database state
      await fetchAssignment();
    } catch (err) {
      console.error(
        "Unable to update technician order status:",
        err
      );

      setError(
        err?.message ||
          "Unable to update order status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  // ============================================================
  // RECEIVE ASSIGNMENT
  // ============================================================

  const handleReceived = async () => {
    try {
      setActionLoading(true);
      setError("");
      setSuccess("");

      const token = getToken();

      if (!token) {
        throw new Error(
          "Technician authentication token not found."
        );
      }

      console.log(
        "RECEIVING ASSIGNMENT:",
        id
      );

      const response = await fetch(
        `${API_BASE_URL}/technician/orders/${id}/received`,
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

      console.log(
        "RECEIVED RESPONSE:",
        data
      );

      if (!response.ok) {
        /*
         * Backend may say:
         * "You have already received this task."
         *
         * That means database is already received.
         * So instead of keeping frontend stale,
         * fetch latest assignment.
         */

        const message =
          data?.message ||
          data?.error ||
          "Unable to mark assignment as received.";

        if (
          String(message)
            .toLowerCase()
            .includes("already received")
        ) {
          setSuccess(
            "Assignment was already received."
          );

          await fetchAssignment();

          return;
        }

        throw new Error(message);
      }

      const updatedAssignment =
        extractAssignment(data);

      if (updatedAssignment) {
        setAssignment(updatedAssignment);
      }

      setSuccess(
        data?.message ||
          "Assignment received successfully."
      );

      await fetchAssignment();
    } catch (err) {
      console.error(
        "Unable to receive assignment:",
        err
      );

      setError(
        err?.message ||
          "Unable to mark assignment as received."
      );

      /*
       * Even if receive endpoint gives an error,
       * refresh backend state.
       */
      try {
        await fetchAssignment();
      } catch (refreshError) {
        console.error(
          "Refresh after receive error:",
          refreshError
        );
      }
    } finally {
      setActionLoading(false);
    }
  };

  // ============================================================
  // START WORK
  // ============================================================

  const handleStartWork = async () => {
    setError("");
    setSuccess("");

    console.log(
      "START WORK CLICKED",
      {
        currentStatus,
        technicianReceived,
        assignment,
      }
    );

    if (!technicianReceived) {
      setError(
        "Please receive the assignment first."
      );

      return;
    }

    if (currentStatus !== "assigned") {
      setError(
        `Start Work is only available when the order status is Assigned. Current status: ${getStatusLabel(
          currentStatus
        )}`
      );

      return;
    }

    await updateStatus("processing");
  };

  // ============================================================
  // COMPLETE
  // ============================================================

  const handleComplete = async () => {
    setError("");
    setSuccess("");

    console.log(
      "COMPLETE CLICKED",
      {
        currentStatus,
        technicianReceived,
        assignment,
      }
    );

    if (currentStatus !== "processing") {
      setError(
        `The order must be Processing before it can be completed. Current status: ${getStatusLabel(
          currentStatus
        )}`
      );

      return;
    }

    await updateStatus("completed");
  };

  // ============================================================
  // CANCEL
  // ============================================================

  const handleCancel = () => {
    setError(
      "Cancel is not available yet because the backend does not have a technician cancel API route."
    );
  };

  // ============================================================
  // WORKFLOW
  // ============================================================

  const workflowSteps = [
    {
      key: "assigned",
      label: "Assigned",
      description:
        "Order assigned to technician.",
    },
    {
      key: "received",
      label: "Received",
      description:
        "Technician received the assignment.",
    },
    {
      key: "processing",
      label: "Processing",
      description:
        "Technician is working on the order.",
    },
    {
      key: "completed",
      label: "Completed",
      description:
        "Order work has been completed.",
    },
  ];

  // ============================================================
  // WORKFLOW STATE
  // ============================================================

  const getWorkflowStepState = (
    stepKey
  ) => {
    if (stepKey === "assigned") {
      if (
        currentStatus === "assigned" ||
        currentStatus === "processing" ||
        currentStatus === "completed"
      ) {
        return "completed";
      }

      return "pending";
    }

    if (stepKey === "received") {
      if (technicianReceived) {
        return "completed";
      }

      if (currentStatus === "assigned") {
        return "current";
      }

      return "pending";
    }

    if (stepKey === "processing") {
      if (currentStatus === "completed") {
        return "completed";
      }

      if (currentStatus === "processing") {
        return "current";
      }

      return "pending";
    }

    if (stepKey === "completed") {
      if (currentStatus === "completed") {
        return "current";
      }

      return "pending";
    }

    return "pending";
  };

  // ============================================================
  // LOADING
  // ============================================================

  if (loading) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8fafc",
          padding: "30px",
        }}
      >
        <div
          style={{
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "4px solid #dbeafe",
              borderTopColor: "#2563eb",
              margin: "0 auto 15px",
              animation:
                "spin 0.8s linear infinite",
            }}
          />

          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#475569",
            }}
          >
            Loading assignment details...
          </div>

          <style>
            {`
              @keyframes spin {
                from {
                  transform: rotate(0deg);
                }

                to {
                  transform: rotate(360deg);
                }
              }
            `}
          </style>
        </div>
      </div>
    );
  }

  // ============================================================
  // ERROR WITHOUT ASSIGNMENT
  // ============================================================

  if (error && !assignment) {
    return (
      <div
        style={{
          minHeight: "70vh",
          backgroundColor: "#f8fafc",
          padding: "30px",
        }}
      >
        <button
          type="button"
          onClick={() =>
            navigate("/technician/assignments")
          }
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            border: "none",
            background: "transparent",
            color: "#2563eb",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            padding: 0,
            marginBottom: "22px",
          }}
        >
          <FiArrowLeft size={16} />
          Back to My Assignments
        </button>

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #fecaca",
            borderRadius: "16px",
            padding: "24px",
            color: "#b91c1c",
          }}
        >
          <div
            style={{
              fontSize: "16px",
              fontWeight: 800,
              marginBottom: "7px",
            }}
          >
            Unable to load assignment
          </div>

          <div style={{ fontSize: "13px" }}>
            {error}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // NOT FOUND
  // ============================================================

  if (!assignment) {
    return (
      <div
        style={{
          minHeight: "70vh",
          backgroundColor: "#f8fafc",
          padding: "30px",
        }}
      >
        <button
          type="button"
          onClick={() =>
            navigate("/technician/assignments")
          }
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            border: "none",
            background: "transparent",
            color: "#2563eb",
            fontSize: "13px",
            fontWeight: 700,
            cursor: "pointer",
            padding: 0,
          }}
        >
          <FiArrowLeft size={16} />
          Back to My Assignments
        </button>

        <div
          style={{
            marginTop: "22px",
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            padding: "30px",
            textAlign: "center",
          }}
        >
          <FiClipboard
            size={30}
            color="#94a3b8"
          />

          <div
            style={{
              marginTop: "12px",
              fontSize: "16px",
              fontWeight: 800,
              color: "#475569",
            }}
          >
            Assignment not found
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // PAGE DATA
  // ============================================================

  const statusStyle =
    getStatusColor(currentStatus);

  const items = getItems();

  const totalAmount = getTotalAmount();

  // ============================================================
  // BUTTON AVAILABILITY
  // ============================================================

  /*
   * IMPORTANT WORKFLOW
   *
   * assigned + not received
   *      => Receive active
   *
   * assigned + received
   *      => Start Work active
   *
   * processing
   *      => Complete active
   *
   * completed
   *      => all workflow action buttons disabled
   */

  const canReceive =
    currentStatus === "assigned" &&
    !technicianReceived;

  const canStart =
    currentStatus === "assigned" &&
    technicianReceived;

  const canComplete =
    currentStatus === "processing";

  const isCompleted =
    currentStatus === "completed";

  console.log("BUTTON STATE:", {
    currentStatus,
    technicianReceived,
    canReceive,
    canStart,
    canComplete,
    actionLoading,
  });

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        padding: "28px",
        boxSizing: "border-box",
      }}
    >
      {/* ======================================================
          BACK
      ====================================================== */}

      <button
        type="button"
        onClick={() =>
          navigate("/technician/assignments")
        }
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          border: "none",
          backgroundColor: "transparent",
          color: "#2563eb",
          fontSize: "13px",
          fontWeight: 700,
          cursor: "pointer",
          padding: 0,
          marginBottom: "22px",
        }}
      >
        <FiArrowLeft size={16} />
        Back to My Assignments
      </button>

      {/* ======================================================
          SUCCESS
      ====================================================== */}

      {success && (
        <div
          style={{
            marginBottom: "18px",
            padding: "14px 16px",
            borderRadius: "12px",
            backgroundColor: "#f0fdf4",
            border: "1px solid #bbf7d0",
            color: "#15803d",
            fontSize: "13px",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "9px",
          }}
        >
          <FiCheck size={17} />

          <span>{success}</span>

          <button
            type="button"
            onClick={() => setSuccess("")}
            style={{
              marginLeft: "auto",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "#15803d",
            }}
          >
            <FiX size={16} />
          </button>
        </div>
      )}

      {/* ======================================================
          ERROR
      ====================================================== */}

      {error && assignment && (
        <div
          style={{
            marginBottom: "18px",
            padding: "14px 16px",
            borderRadius: "12px",
            backgroundColor: "#fef2f2",
            border: "1px solid #fecaca",
            color: "#b91c1c",
            fontSize: "13px",
            fontWeight: 700,
            display: "flex",
            alignItems: "flex-start",
            gap: "9px",
          }}
        >
          <FiX
            size={17}
            style={{
              marginTop: "1px",
              flexShrink: 0,
            }}
          />

          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            style={{
              marginLeft: "auto",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "#b91c1c",
            }}
          >
            <FiX size={16} />
          </button>
        </div>
      )}

      {/* ======================================================
          HEADER
      ====================================================== */}

      <div
        style={{
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "28px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Assignment Details
            </h1>

            <p
              style={{
                margin: "7px 0 0",
                fontSize: "14px",
                color: "#64748b",
              }}
            >
              View and manage your assigned order.
            </p>
          </div>

          <span
            style={{
              padding: "8px 14px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              color: statusStyle.color,
              backgroundColor:
                statusStyle.backgroundColor,
            }}
          >
            {getStatusLabel(currentStatus)}
          </span>
        </div>
      </div>

      {/* ======================================================
          ORDER HEADER
      ====================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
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
              }}
            >
              <FiClipboard size={22} />
            </div>

            <div>
              <div
                style={{
                  fontSize: "19px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                {getOrderNumber()}
              </div>

              <div
                style={{
                  marginTop: "4px",
                  fontSize: "12px",
                  color: "#94a3b8",
                }}
              >
                Order ID: #{assignment.id || id}
              </div>
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "4px",
              }}
            >
              Created
            </div>

            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {formatDate(
                assignment.created_at
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          TECHNICIAN ACTIONS
      ====================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            fontSize: "17px",
            fontWeight: 800,
            color: "#0f172a",
            marginBottom: "7px",
          }}
        >
          Technician Actions
        </div>

        <div
          style={{
            fontSize: "13px",
            color: "#64748b",
            marginBottom: "18px",
          }}
        >
          Update the assignment as you work on the order.
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          {/* ==================================================
              RECEIVE
          ================================================== */}

          <button
            type="button"
            onClick={handleReceived}
            disabled={
              actionLoading ||
              !canReceive
            }
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px 17px",
              border: "none",
              borderRadius: "10px",
              backgroundColor:
                canReceive && !actionLoading
                  ? "#16a34a"
                  : "#cbd5e1",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 700,
              cursor:
                canReceive && !actionLoading
                  ? "pointer"
                  : "not-allowed",
              opacity:
                canReceive && !actionLoading
                  ? 1
                  : 0.7,
            }}
          >
            <FiCheck size={16} />

            {actionLoading && canReceive
              ? "Receiving..."
              : technicianReceived
              ? "Already Received"
              : "Receive Assignment"}
          </button>

          {/* ==================================================
              START WORK
          ================================================== */}

          <button
            type="button"
            onClick={handleStartWork}
            disabled={
              actionLoading ||
              !canStart
            }
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px 17px",
              border: "none",
              borderRadius: "10px",
              backgroundColor:
                canStart && !actionLoading
                  ? "#7c3aed"
                  : "#cbd5e1",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 700,
              cursor:
                canStart && !actionLoading
                  ? "pointer"
                  : "not-allowed",
              opacity:
                canStart && !actionLoading
                  ? 1
                  : 0.7,
            }}
          >
            <FiPlay size={16} />

            {actionLoading && canStart
              ? "Starting..."
              : "Start Work"}
          </button>

          {/* ==================================================
              COMPLETE
          ================================================== */}

          <button
            type="button"
            onClick={handleComplete}
            disabled={
              actionLoading ||
              !canComplete
            }
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px 17px",
              border: "none",
              borderRadius: "10px",
              backgroundColor:
                canComplete && !actionLoading
                  ? "#15803d"
                  : "#cbd5e1",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 700,
              cursor:
                canComplete && !actionLoading
                  ? "pointer"
                  : "not-allowed",
              opacity:
                canComplete && !actionLoading
                  ? 1
                  : 0.7,
            }}
          >
            <FiCheck size={16} />

            {actionLoading && canComplete
              ? "Completing..."
              : "Complete"}
          </button>

          {/* ==================================================
              CANCEL
          ================================================== */}

          <button
            type="button"
            onClick={handleCancel}
            disabled={actionLoading}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "11px 17px",
              border: "1px solid #fecaca",
              borderRadius: "10px",
              backgroundColor: "#ffffff",
              color: "#dc2626",
              fontSize: "13px",
              fontWeight: 700,
              cursor: actionLoading
                ? "not-allowed"
                : "pointer",
              opacity: actionLoading
                ? 0.7
                : 1,
            }}
          >
            <FiX size={16} />
            Cancel
          </button>
        </div>

        {/* ====================================================
            RECEIVED MESSAGE
        ==================================================== */}

        {technicianReceived &&
          currentStatus === "assigned" && (
            <div
              style={{
                marginTop: "16px",
                padding: "12px 14px",
                borderRadius: "10px",
                backgroundColor: "#f0fdf4",
                border: "1px solid #bbf7d0",
                color: "#15803d",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              Assignment received. You can now start work.
            </div>
          )}

        {/* ====================================================
            PROCESSING MESSAGE
        ==================================================== */}

        {currentStatus === "processing" && (
          <div
            style={{
              marginTop: "16px",
              padding: "12px 14px",
              borderRadius: "10px",
              backgroundColor: "#eff6ff",
              border: "1px solid #bfdbfe",
              color: "#1d4ed8",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            Work is currently in progress. Complete the assignment when finished.
          </div>
        )}

        {/* ====================================================
            COMPLETED MESSAGE
        ==================================================== */}

        {isCompleted && (
          <div
            style={{
              marginTop: "16px",
              padding: "12px 14px",
              borderRadius: "10px",
              backgroundColor: "#f0fdf4",
              border: "1px solid #bbf7d0",
              color: "#15803d",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            This assignment has been completed.
          </div>
        )}
      </div>

      {/* ======================================================
          CUSTOMER + ORDER
      ====================================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* CUSTOMER */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "24px",
          }}
        >
          <div
            style={{
              fontSize: "17px",
              fontWeight: 800,
              color: "#0f172a",
              marginBottom: "20px",
            }}
          >
            Customer Information
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "11px",
              }}
            >
              <FiUser
                size={17}
                color="#64748b"
              />

              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                  }}
                >
                  Customer Name
                </div>

                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#334155",
                  }}
                >
                  {getCustomerName()}
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "11px",
              }}
            >
              <FiPhone
                size={17}
                color="#64748b"
              />

              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                  }}
                >
                  Phone
                </div>

                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#334155",
                  }}
                >
                  {getCustomerPhone()}
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "11px",
              }}
            >
              <FiUser
                size={17}
                color="#64748b"
              />

              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                  }}
                >
                  Email
                </div>

                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#334155",
                    wordBreak: "break-word",
                  }}
                >
                  {getCustomerEmail()}
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "11px",
              }}
            >
              <FiMapPin
                size={17}
                color="#64748b"
              />

              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#94a3b8",
                    marginBottom: "4px",
                  }}
                >
                  Address
                </div>

                <div
                  style={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#334155",
                    lineHeight: 1.5,
                  }}
                >
                  {getAddress()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ORDER INFORMATION */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "24px",
          }}
        >
          <div
            style={{
              fontSize: "17px",
              fontWeight: 800,
              color: "#0f172a",
              marginBottom: "20px",
            }}
          >
            Order Information
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "5px",
                }}
              >
                Order Number
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                {getOrderNumber()}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "5px",
                }}
              >
                Created Date
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                {formatDate(
                  assignment.created_at
                )}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "5px",
                }}
              >
                Last Updated
              </div>

              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "#334155",
                }}
              >
                {formatDateTime(
                  assignment.updated_at
                )}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                Technician Received
              </div>

              <span
                style={{
                  display: "inline-flex",
                  padding: "7px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: technicianReceived
                    ? "#15803d"
                    : "#b45309",
                  backgroundColor:
                    technicianReceived
                      ? "#dcfce7"
                      : "#fef3c7",
                }}
              >
                {technicianReceived
                  ? "Received"
                  : "Not Received"}
              </span>
            </div>

            <div>
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "7px",
                }}
              >
                Current Status
              </div>

              <span
                style={{
                  display: "inline-flex",
                  padding: "7px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: statusStyle.color,
                  backgroundColor:
                    statusStyle.backgroundColor,
                }}
              >
                {getStatusLabel(
                  currentStatus
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          ORDER ITEMS
      ====================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            marginBottom: "18px",
          }}
        >
          <FiPackage
            size={19}
            color="#2563eb"
          />

          <div
            style={{
              fontSize: "17px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Order Items
          </div>
        </div>

        {items.length === 0 ? (
          <div
            style={{
              padding: "20px",
              borderRadius: "10px",
              backgroundColor: "#f8fafc",
              color: "#94a3b8",
              fontSize: "13px",
              textAlign: "center",
            }}
          >
            No order items available.
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "9px",
            }}
          >
            {items.map((item, index) => {
              const price =
                getProductPrice(item);

              return (
                <div
                  key={
                    item.id ||
                    item.product_id ||
                    index
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      "space-between",
                    gap: "15px",
                    padding: "14px",
                    backgroundColor:
                      "#f8fafc",
                    borderRadius: "10px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "8px",
                        backgroundColor:
                          "#ffffff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent:
                          "center",
                      }}
                    >
                      <FiPackage
                        size={16}
                        color="#64748b"
                      />
                    </div>

                    <div
                      style={{
                        minWidth: 0,
                      }}
                    >
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#334155",
                          overflow: "hidden",
                          textOverflow:
                            "ellipsis",
                          whiteSpace:
                            "nowrap",
                        }}
                      >
                        {getProductName(
                          item
                        )}
                      </div>

                      {price !== null && (
                        <div
                          style={{
                            marginTop: "3px",
                            fontSize: "11px",
                            color: "#94a3b8",
                          }}
                        >
                          Unit Price:{" "}
                          {Number(
                            price
                          ).toLocaleString(
                            "en-BD",
                            {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            }
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <span
                    style={{
                      flexShrink: 0,
                      padding: "6px 10px",
                      borderRadius: "8px",
                      backgroundColor:
                        "#ffffff",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#64748b",
                    }}
                  >
                    Qty:{" "}
                    {getQuantity(item)}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {totalAmount !== null && (
          <div
            style={{
              display: "flex",
              justifyContent:
                "flex-end",
              marginTop: "20px",
              paddingTop: "18px",
              borderTop:
                "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                textAlign: "right",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  color: "#94a3b8",
                  marginBottom: "5px",
                }}
              >
                Order Total
              </div>

              <div
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                {Number(
                  totalAmount
                ).toLocaleString(
                  "en-BD",
                  {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ======================================================
          ASSIGNMENT INFORMATION
      ====================================================== */}

      <div
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        <div
          style={{
            fontSize: "17px",
            fontWeight: 800,
            color: "#0f172a",
            marginBottom: "18px",
          }}
        >
          Assignment Information
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "5px",
              }}
            >
              Assignment ID
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              #{assignment.id || id}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "5px",
              }}
            >
              Order Status
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {getStatusLabel(
                currentStatus
              )}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "5px",
              }}
            >
              Technician Received
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: technicianReceived
                  ? "#15803d"
                  : "#b45309",
              }}
            >
              {technicianReceived
                ? "Yes"
                : "No"}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "5px",
              }}
            >
              Created
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {formatDate(
                assignment.created_at
              )}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                marginBottom: "5px",
              }}
            >
              Last Updated
            </div>

            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#334155",
              }}
            >
              {formatDateTime(
                assignment.updated_at
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}