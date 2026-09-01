import { useEffect, useMemo, useState } from "react";

import {
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FiHome,
  FiClipboard,
  FiCalendar,
  FiTool,
  FiBell,
  FiUser,
  FiLogOut,
  FiZap,
  FiClock,
  FiCheckCircle,
  FiPlay,
} from "react-icons/fi";

import MyAssignments from "./assignments/MyAssignments";
import MySchedule from "./schedule/MySchedule";
import ServiceHistory from "./service-history/ServiceHistory";
import Notifications from "./notifications/Notifications";
import Profile from "./profile/Profile";

// =====================================================
// TECHNICIAN NAVIGATION
// =====================================================

const technicianLinks = [
  {
    name: "Dashboard",
    path: "/technician/dashboard",
    icon: FiHome,
  },
  {
    name: "My Assignments",
    path: "/technician/assignments",
    icon: FiClipboard,
  },
  {
    name: "My Schedule",
    path: "/technician/schedule",
    icon: FiCalendar,
  },
  {
    name: "Service History",
    path: "/technician/service-history",
    icon: FiTool,
  },
  {
    name: "Notifications",
    path: "/technician/notifications",
    icon: FiBell,
  },
  {
    name: "Profile",
    path: "/technician/profile",
    icon: FiUser,
  },
];

// =====================================================
// HELPERS
// =====================================================

const normalizeStatus = (status) => {
  if (status === null || status === undefined) {
    return "";
  }

  return String(status)
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");
};

// =====================================================
// GET LOGGED-IN TECHNICIAN
// =====================================================

const getLoggedInTechnician = () => {
  try {
    const storedUser =
      localStorage.getItem("technician_user");

    if (!storedUser) {
      return null;
    }

    return JSON.parse(storedUser);
  } catch (error) {
    console.error(
      "Failed to read technician user:",
      error
    );

    return null;
  }
};

// =====================================================
// GET VALUE FROM NESTED OBJECT
// =====================================================

const getNestedValue = (object, paths) => {
  if (!object || typeof object !== "object") {
    return null;
  }

  for (const path of paths) {
    const keys = path.split(".");

    let value = object;

    for (const key of keys) {
      if (
        value === null ||
        value === undefined ||
        typeof value !== "object"
      ) {
        value = undefined;
        break;
      }

      value = value[key];
    }

    if (
      value !== null &&
      value !== undefined &&
      value !== ""
    ) {
      return value;
    }
  }

  return null;
};

// =====================================================
// RECURSIVELY FIND VALUE BY KEY
// =====================================================

const findValueByKeyNames = (
  object,
  keyNames,
  maxDepth = 8
) => {
  if (
    object === null ||
    object === undefined ||
    maxDepth < 0
  ) {
    return null;
  }

  if (typeof object !== "object") {
    return null;
  }

  const normalizedKeyNames = keyNames.map((key) =>
    String(key).toLowerCase()
  );

  // First check direct keys
  for (const key of Object.keys(object)) {
    const normalizedKey = key.toLowerCase();

    if (
      normalizedKeyNames.includes(normalizedKey)
    ) {
      const value = object[key];

      if (
        value !== null &&
        value !== undefined &&
        value !== ""
      ) {
        return value;
      }
    }
  }

  // Then search nested objects
  for (const key of Object.keys(object)) {
    const value = object[key];

    if (
      value &&
      typeof value === "object"
    ) {
      const found = findValueByKeyNames(
        value,
        keyNames,
        maxDepth - 1
      );

      if (
        found !== null &&
        found !== undefined &&
        found !== ""
      ) {
        return found;
      }
    }
  }

  return null;
};

// =====================================================
// RECURSIVELY FIND VALUE WHERE KEY CONTAINS WORD
// =====================================================

const findValueByKeyContains = (
  object,
  words,
  maxDepth = 8
) => {
  if (
    object === null ||
    object === undefined ||
    maxDepth < 0
  ) {
    return null;
  }

  if (typeof object !== "object") {
    return null;
  }

  const normalizedWords = words.map((word) =>
    String(word).toLowerCase()
  );

  // Direct keys first
  for (const key of Object.keys(object)) {
    const normalizedKey = key.toLowerCase();

    const matches = normalizedWords.some((word) =>
      normalizedKey.includes(word)
    );

    if (matches) {
      const value = object[key];

      if (
        value !== null &&
        value !== undefined &&
        value !== "" &&
        typeof value !== "object"
      ) {
        return value;
      }
    }
  }

  // Nested search
  for (const key of Object.keys(object)) {
    const value = object[key];

    if (
      value &&
      typeof value === "object"
    ) {
      const found = findValueByKeyContains(
        value,
        words,
        maxDepth - 1
      );

      if (
        found !== null &&
        found !== undefined &&
        found !== ""
      ) {
        return found;
      }
    }
  }

  return null;
};

// =====================================================
// GET ASSIGNMENT STATUS
// =====================================================

const getAssignmentStatus = (assignment) => {
  const exactStatus = getNestedValue(
    assignment,
    [
      "status",
      "assignment_status",
      "assignmentStatus",
      "job_status",
      "jobStatus",
      "task_status",
      "taskStatus",
      "service_status",
      "serviceStatus",
      "work_status",
      "workStatus",

      "assignment.status",
      "assignment.assignment_status",
      "assignment.assignmentStatus",

      "job.status",
      "job.job_status",
      "job.jobStatus",

      "task.status",
      "task.task_status",
      "task.taskStatus",

      "order.status",
      "order.job_status",
      "order.jobStatus",

      "booking.status",
      "booking.job_status",
      "booking.jobStatus",
    ]
  );

  if (
    exactStatus !== null &&
    exactStatus !== undefined &&
    exactStatus !== ""
  ) {
    return exactStatus;
  }

  const recursiveStatus =
    findValueByKeyContains(
      assignment,
      ["status"],
      8
    );

  return recursiveStatus || "";
};

// =====================================================
// GET ASSIGNMENT DATE
// =====================================================

const getAssignmentDate = (assignment) => {
  const directDateTime =
    getNestedValue(
      assignment,
      [
        "scheduled_at",
        "scheduledAt",

        "scheduled_datetime",
        "scheduledDateTime",

        "service_datetime",
        "serviceDateTime",

        "appointment_datetime",
        "appointmentDateTime",

        "booking_datetime",
        "bookingDateTime",

        "date_time",
        "dateTime",

        "assignment.scheduled_at",
        "assignment.scheduledAt",

        "job.scheduled_at",
        "job.scheduledAt",

        "task.scheduled_at",
        "task.scheduledAt",

        "order.scheduled_at",
        "order.scheduledAt",

        "booking.scheduled_at",
        "booking.scheduledAt",
      ]
    );

  if (
    directDateTime !== null &&
    directDateTime !== undefined &&
    directDateTime !== ""
  ) {
    return directDateTime;
  }

  const dateValue =
    getNestedValue(
      assignment,
      [
        "scheduled_date",
        "scheduledDate",

        "service_date",
        "serviceDate",

        "appointment_date",
        "appointmentDate",

        "booking_date",
        "bookingDate",

        "task_date",
        "taskDate",

        "date",

        "assignment.scheduled_date",
        "assignment.scheduledDate",

        "assignment.service_date",
        "assignment.serviceDate",

        "assignment.appointment_date",
        "assignment.appointmentDate",

        "job.scheduled_date",
        "job.scheduledDate",

        "job.service_date",
        "job.serviceDate",

        "job.appointment_date",
        "job.appointmentDate",

        "task.scheduled_date",
        "task.scheduledDate",

        "task.service_date",
        "task.serviceDate",

        "order.scheduled_date",
        "order.scheduledDate",

        "order.service_date",
        "order.serviceDate",

        "booking.scheduled_date",
        "booking.scheduledDate",

        "booking.service_date",
        "booking.serviceDate",
      ]
    );

  const timeValue =
    getNestedValue(
      assignment,
      [
        "scheduled_time",
        "scheduledTime",

        "service_time",
        "serviceTime",

        "appointment_time",
        "appointmentTime",

        "booking_time",
        "bookingTime",

        "time",

        "assignment.scheduled_time",
        "assignment.scheduledTime",

        "assignment.service_time",
        "assignment.serviceTime",

        "job.scheduled_time",
        "job.scheduledTime",

        "job.service_time",
        "job.serviceTime",

        "task.scheduled_time",
        "task.scheduledTime",

        "order.scheduled_time",
        "order.scheduledTime",

        "booking.scheduled_time",
        "booking.scheduledTime",
      ]
    );

  if (
    dateValue !== null &&
    dateValue !== undefined &&
    dateValue !== ""
  ) {
    if (
      timeValue !== null &&
      timeValue !== undefined &&
      timeValue !== ""
    ) {
      return `${dateValue} ${timeValue}`;
    }

    return dateValue;
  }

  const recursiveDate =
    findValueByKeyContains(
      assignment,
      [
        "scheduled_at",
        "scheduled_date",
        "service_date",
        "appointment_date",
        "booking_date",
        "datetime",
      ],
      8
    );

  if (recursiveDate) {
    return recursiveDate;
  }

  return null;
};

// =====================================================
// VALID DATE
// =====================================================

const getValidDate = (dateValue) => {
  if (
    dateValue === null ||
    dateValue === undefined ||
    dateValue === ""
  ) {
    return null;
  }

  if (dateValue instanceof Date) {
    return Number.isNaN(dateValue.getTime())
      ? null
      : dateValue;
  }

  const value = String(dateValue).trim();

  if (!value) {
    return null;
  }

  // Timestamp
  if (/^\d{10,13}$/.test(value)) {
    const numericValue = Number(value);

    const timestamp =
      value.length === 10
        ? numericValue * 1000
        : numericValue;

    const date = new Date(timestamp);

    if (!Number.isNaN(date.getTime())) {
      return date;
    }
  }

  // YYYY-MM-DD / YYYY/MM/DD
  const yyyyMmDd = value.match(
    /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(.*)$/
  );

  if (yyyyMmDd) {
    const year = Number(yyyyMmDd[1]);
    const month = Number(yyyyMmDd[2]);
    const day = Number(yyyyMmDd[3]);
    const rest = yyyyMmDd[4] || "";

    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    const timeMatch = rest.match(
      /(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i
    );

    if (timeMatch) {
      hours = Number(timeMatch[1]);
      minutes = Number(timeMatch[2]);
      seconds = Number(timeMatch[3] || 0);

      const ampm = timeMatch[4]
        ? timeMatch[4].toUpperCase()
        : "";

      if (ampm === "PM" && hours < 12) {
        hours += 12;
      }

      if (ampm === "AM" && hours === 12) {
        hours = 0;
      }
    }

    const date = new Date(
      year,
      month - 1,
      day,
      hours,
      minutes,
      seconds
    );

    if (!Number.isNaN(date.getTime())) {
      return date;
    }
  }

  // DD-MM-YYYY / DD/MM/YYYY
  const ddMmYyyy = value.match(
    /^(\d{1,2})[-/](\d{1,2})[-/](\d{4})(.*)$/
  );

  if (ddMmYyyy) {
    const day = Number(ddMmYyyy[1]);
    const month = Number(ddMmYyyy[2]);
    const year = Number(ddMmYyyy[3]);
    const rest = ddMmYyyy[4] || "";

    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    const timeMatch = rest.match(
      /(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i
    );

    if (timeMatch) {
      hours = Number(timeMatch[1]);
      minutes = Number(timeMatch[2]);
      seconds = Number(timeMatch[3] || 0);

      const ampm = timeMatch[4]
        ? timeMatch[4].toUpperCase()
        : "";

      if (ampm === "PM" && hours < 12) {
        hours += 12;
      }

      if (ampm === "AM" && hours === 12) {
        hours = 0;
      }
    }

    const date = new Date(
      year,
      month - 1,
      day,
      hours,
      minutes,
      seconds
    );

    if (!Number.isNaN(date.getTime())) {
      return date;
    }
  }

  // Native parser
  const parsed = new Date(value);

  if (!Number.isNaN(parsed.getTime())) {
    return parsed;
  }

  return null;
};

// =====================================================
// GET JOB TITLE
// =====================================================

const getJobTitle = (job, index) => {
  const title = getNestedValue(
    job,
    [
      "title",
      "job_title",
      "jobTitle",
      "task_title",
      "taskTitle",
      "service_name",
      "serviceName",
      "service_type",
      "serviceType",

      "assignment.title",
      "assignment.job_title",
      "assignment.jobTitle",

      "job.title",
      "job.job_title",
      "job.jobTitle",
      "job.service_name",
      "job.serviceName",

      "task.title",
      "task.task_title",
      "task.taskTitle",
      "task.service_name",
      "task.serviceName",

      "order.service_name",
      "order.serviceName",
      "order.service_type",
      "order.serviceType",

      "booking.service_name",
      "booking.serviceName",
      "booking.service_type",
      "booking.serviceType",
    ]
  );

  return (
    title ||
    `Service Job #${job.id || index + 1}`
  );
};

// =====================================================
// GET CUSTOMER NAME
// =====================================================

const getCustomerName = (job) => {
  const customerName =
    getNestedValue(
      job,
      [
        "customer.name",
        "customer.full_name",
        "customer.fullName",

        "customer_name",
        "customerName",

        "client.name",
        "client.full_name",
        "client.fullName",

        "client_name",
        "clientName",

        "user.name",
        "user.full_name",
        "user.fullName",

        "order.customer.name",
        "order.customer.full_name",
        "order.customer.fullName",

        "booking.customer.name",
        "booking.customer.full_name",
        "booking.customer.fullName",
      ]
    );

  return customerName || "Customer";
};

// =====================================================
// STATUS CHECKS
// =====================================================

const isPendingStatus = (status) => {
  const normalized = normalizeStatus(status);

  return [
    "pending",
    "assigned",
    "new",
    "accepted",
    "scheduled",
    "waiting",
    "awaiting",
    "open",
  ].includes(normalized);
};

const isInProgressStatus = (status) => {
  const normalized = normalizeStatus(status);

  return [
    "in_progress",
    "inprogress",
    "processing",
    "started",
    "ongoing",
    "working",
    "active",
  ].includes(normalized);
};

const isCompletedStatus = (status) => {
  const normalized = normalizeStatus(status);

  return [
    "completed",
    "complete",
    "done",
    "finished",
    "resolved",
    "closed",
  ].includes(normalized);
};

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function TechnicianDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // =====================================================
  // LOGGED-IN TECHNICIAN
  // =====================================================

  const technicianUser = getLoggedInTechnician();

  const technicianEmail =
    technicianUser?.email ||
    technicianUser?.user?.email ||
    technicianUser?.technician?.email ||
    "";

  const technicianName =
    technicianUser?.name ||
    technicianUser?.full_name ||
    technicianUser?.fullName ||
    technicianUser?.user?.name ||
    technicianUser?.technician?.name ||
    "Technician";

  // =====================================================
  // LOGOUT
  // =====================================================

  const [showLogoutConfirm, setShowLogoutConfirm] =
    useState(false);

  // =====================================================
  // ASSIGNMENTS
  // =====================================================

  const [assignments, setAssignments] = useState([]);

  const [loadingAssignments, setLoadingAssignments] =
    useState(true);

  const [assignmentError, setAssignmentError] =
    useState("");

  // =====================================================
  // CURRENT TIME
  // =====================================================

  const [currentTime, setCurrentTime] =
    useState(new Date());

  // =====================================================
  // ROUTES
  // =====================================================

  const isDashboard =
    location.pathname ===
      "/technician/dashboard" ||
    location.pathname === "/technician";

  const isAssignments =
    location.pathname ===
    "/technician/assignments";

  const isSchedule =
    location.pathname === "/technician/schedule";

  const isServiceHistory =
    location.pathname ===
    "/technician/service-history";

  const isNotifications =
    location.pathname ===
    "/technician/notifications";

  const isProfile =
    location.pathname ===
    "/technician/profile";

  // =====================================================
  // FETCH TECHNICIAN ASSIGNMENTS
  // =====================================================

  useEffect(() => {
    if (!isDashboard) {
      return;
    }

    let isMounted = true;

    const fetchAssignments = async () => {
      try {
        setLoadingAssignments(true);
        setAssignmentError("");

        const token =
          localStorage.getItem(
            "technician_token"
          ) ||
          localStorage.getItem("token");

        if (!token) {
          if (!isMounted) return;

          setAssignmentError(
            "Technician authentication token not found."
          );

          setAssignments([]);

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
          "========== TECHNICIAN ASSIGNMENTS API RESPONSE =========="
        );

        console.log(
          JSON.stringify(data, null, 2)
        );

        console.log(
          "=========================================================="
        );

        if (!response.ok) {
          console.error(
            "Technician Assignments API Error:",
            data
          );

          if (!isMounted) return;

          setAssignmentError(
            data?.message ||
              "Unable to load technician assignments."
          );

          setAssignments([]);

          return;
        }

        const fetchedAssignments =
          Array.isArray(data?.assignments)
            ? data.assignments
            : Array.isArray(data?.data)
            ? data.data
            : Array.isArray(data?.results)
            ? data.results
            : Array.isArray(data?.tasks)
            ? data.tasks
            : Array.isArray(data?.jobs)
            ? data.jobs
            : Array.isArray(data)
            ? data
            : [];

        console.log(
          "========== TECHNICIAN ASSIGNMENTS =========="
        );

        console.log(
          JSON.stringify(
            fetchedAssignments,
            null,
            2
          )
        );

        fetchedAssignments.forEach(
          (task, index) => {
            console.log(
              `TASK ${index + 1} RAW:`,
              JSON.stringify(task, null, 2)
            );

            console.log(
              `TASK ${index + 1} STATUS:`,
              getAssignmentStatus(task)
            );

            console.log(
              `TASK ${
                index + 1
              } NORMALIZED STATUS:`,
              normalizeStatus(
                getAssignmentStatus(task)
              )
            );

            console.log(
              `TASK ${index + 1} DATE:`,
              getAssignmentDate(task)
            );
          }
        );

        console.log(
          "============================================"
        );

        if (!isMounted) return;

        setAssignments(fetchedAssignments);
      } catch (error) {
        console.error(
          "Failed to fetch technician assignments:",
          error
        );

        if (!isMounted) return;

        setAssignmentError(
          "Unable to load technician assignments."
        );

        setAssignments([]);
      } finally {
        if (isMounted) {
          setLoadingAssignments(false);
        }
      }
    };

    fetchAssignments();

    const refreshInterval = setInterval(() => {
      fetchAssignments();
    }, 30 * 1000);

    return () => {
      isMounted = false;
      clearInterval(refreshInterval);
    };
  }, [isDashboard]);

  // =====================================================
  // UPDATE CURRENT TIME
  // =====================================================

  useEffect(() => {
    if (!isDashboard) {
      return;
    }

    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60 * 1000);

    return () => {
      clearInterval(timeInterval);
    };
  }, [isDashboard]);

  // =====================================================
  // TOTAL ASSIGNMENTS
  // =====================================================

  const totalAssignments =
    assignments.length;

  // =====================================================
  // PENDING
  // =====================================================

  const pendingAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const status =
        getAssignmentStatus(item);

      return isPendingStatus(status);
    }).length;
  }, [assignments]);

  // =====================================================
  // IN PROGRESS
  // =====================================================

  const inProgressAssignments =
    useMemo(() => {
      return assignments.filter((item) => {
        const status =
          getAssignmentStatus(item);

        return isInProgressStatus(status);
      }).length;
    }, [assignments]);

  // =====================================================
  // COMPLETED
  // =====================================================

  const completedAssignments =
    useMemo(() => {
      return assignments.filter((item) => {
        const status =
          getAssignmentStatus(item);

        return isCompletedStatus(status);
      }).length;
    }, [assignments]);

  // =====================================================
  // NEXT 24 HOURS
  // =====================================================

  const next24HoursJobs = useMemo(() => {
    const now = currentTime;

    const twentyFourHoursLater =
      new Date(
        now.getTime() +
          24 * 60 * 60 * 1000
      );

    return assignments
      .map((assignment, originalIndex) => {
        const dateValue =
          getAssignmentDate(
            assignment
          );

        const validDate =
          getValidDate(dateValue);

        return {
          assignment,
          originalIndex,
          dateValue,
          validDate,
        };
      })
      .filter((item) => {
        if (!item.validDate) {
          return false;
        }

        return (
          item.validDate >= now &&
          item.validDate <=
            twentyFourHoursLater
        );
      })
      .sort((a, b) => {
        return (
          a.validDate.getTime() -
          b.validDate.getTime()
        );
      });
  }, [assignments, currentTime]);

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    console.log(
      "Technician logout clicked"
    );

    localStorage.removeItem(
      "technician_token"
    );

    localStorage.removeItem(
      "technician_user"
    );

    window.dispatchEvent(
      new Event("technician-logout")
    );

    setShowLogoutConfirm(false);

    navigate("/login", {
      replace: true,
    });
  };

  // =====================================================
  // RENDER PAGE CONTENT
  // =====================================================

  const renderPageContent = () => {
    // =================================================
    // MY ASSIGNMENTS
    // =================================================

    if (isAssignments) {
      return <MyAssignments />;
    }

    // =================================================
    // MY SCHEDULE
    // =================================================

    if (isSchedule) {
      return <MySchedule />;
    }

    // =================================================
    // SERVICE HISTORY
    // =================================================

    if (isServiceHistory) {
      return <ServiceHistory />;
    }

    // =================================================
    // NOTIFICATIONS
    // =================================================

    if (isNotifications) {
      return <Notifications />;
    }

    // =================================================
    // PROFILE
    // =================================================

    if (isProfile) {
      return <Profile />;
    }

    // =================================================
    // DASHBOARD
    // =================================================

    return (
      <>
        {/* =============================================
            PAGE HEADER
        ============================================== */}

        <div
          style={{
            marginBottom: "30px",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "30px",
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.25,
            }}
          >
            Technician Dashboard
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              fontSize: "15px",
              color: "#64748b",
            }}
          >
            Manage your assigned jobs and
            service activities.
          </p>
        </div>

        {/* =============================================
            STAT CARDS
        ============================================== */}

        <div
          className="technician-stat-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4, minmax(0, 1fr))",
            gap: "20px",
            marginBottom: "32px",
          }}
        >
          {/* TOTAL */}

          <div
            style={{
              backgroundColor: "#ffffff",
              border:
                "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "24px",
              minHeight: "124px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#64748b",
                marginBottom: "18px",
              }}
            >
              Total Assigned Jobs
            </div>

            <div
              style={{
                fontSize: "32px",
                lineHeight: 1,
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              {loadingAssignments
                ? "..."
                : totalAssignments}
            </div>
          </div>

          {/* PENDING */}

          <div
            style={{
              backgroundColor: "#ffffff",
              border:
                "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "24px",
              minHeight: "124px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#64748b",
                marginBottom: "18px",
              }}
            >
              Pending Jobs
            </div>

            <div
              style={{
                fontSize: "32px",
                lineHeight: 1,
                fontWeight: 800,
                color: "#f59e0b",
              }}
            >
              {loadingAssignments
                ? "..."
                : pendingAssignments}
            </div>
          </div>

          {/* IN PROGRESS */}

          <div
            style={{
              backgroundColor: "#ffffff",
              border:
                "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "24px",
              minHeight: "124px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#64748b",
                marginBottom: "18px",
              }}
            >
              In Progress
            </div>

            <div
              style={{
                fontSize: "32px",
                lineHeight: 1,
                fontWeight: 800,
                color: "#2563eb",
              }}
            >
              {loadingAssignments
                ? "..."
                : inProgressAssignments}
            </div>
          </div>

          {/* COMPLETED */}

          <div
            style={{
              backgroundColor: "#ffffff",
              border:
                "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "24px",
              minHeight: "124px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#64748b",
                marginBottom: "18px",
              }}
            >
              Completed Jobs
            </div>

            <div
              style={{
                fontSize: "32px",
                lineHeight: 1,
                fontWeight: 800,
                color: "#16a34a",
              }}
            >
              {loadingAssignments
                ? "..."
                : completedAssignments}
            </div>
          </div>
        </div>

        {/* =============================================
            API ERROR
        ============================================== */}

        {assignmentError && (
          <div
            style={{
              marginBottom: "24px",
              border:
                "1px solid #fecaca",
              backgroundColor: "#fef2f2",
              color: "#dc2626",
              borderRadius: "12px",
              padding: "14px 16px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {assignmentError}
          </div>
        )}

        {/* =============================================
            NEXT 24 HOURS
        ============================================== */}

        <div
          style={{
            backgroundColor: "#ffffff",
            border:
              "1px solid #e2e8f0",
            borderRadius: "18px",
            padding: "28px",
            boxSizing: "border-box",
          }}
        >
          {/* HEADER */}

          <div
            style={{
              marginBottom: "26px",
              display: "flex",
              alignItems: "flex-start",
              justifyContent:
                "space-between",
              gap: "20px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "21px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                Next 24 Hours
              </h2>

              <p
                style={{
                  margin: "7px 0 0",
                  fontSize: "14px",
                  color: "#64748b",
                }}
              >
                Your upcoming service jobs
                scheduled within the next 24
                hours.
              </p>
            </div>

            {!loadingAssignments && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "8px 12px",
                  borderRadius: "999px",
                  backgroundColor:
                    "#eff6ff",
                  color: "#2563eb",
                  fontSize: "12px",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                <FiClock size={14} />

                {next24HoursJobs.length}{" "}
                {next24HoursJobs.length ===
                1
                  ? "Job"
                  : "Jobs"}
              </div>
            )}
          </div>

          {/* LOADING */}

          {loadingAssignments ? (
            <div
              style={{
                minHeight: "184px",
                border:
                  "1px dashed #cbd5e1",
                borderRadius: "14px",
                backgroundColor:
                  "#f8fafc",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                textAlign: "center",
                padding: "30px",
                boxSizing:
                  "border-box",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#64748b",
                }}
              >
                Loading upcoming jobs...
              </div>
            </div>
          ) : next24HoursJobs.length ===
            0 ? (
            /* =========================================
               NO UPCOMING JOBS
            ========================================== */

            <div
              style={{
                minHeight: "184px",
                border:
                  "1px dashed #cbd5e1",
                borderRadius: "14px",
                backgroundColor:
                  "#f8fafc",
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "center",
                textAlign: "center",
                padding: "30px",
                boxSizing:
                  "border-box",
              }}
            >
              <div>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "14px",
                    backgroundColor:
                      "#eff6ff",
                    color: "#2563eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      "center",
                    margin:
                      "0 auto 14px",
                  }}
                >
                  <FiCalendar
                    size={22}
                  />
                </div>

                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: 700,
                    color: "#475569",
                    marginBottom: "8px",
                  }}
                >
                  No jobs scheduled in the
                  next 24 hours
                </div>

                <div
                  style={{
                    fontSize: "14px",
                    color: "#94a3b8",
                  }}
                >
                  Upcoming service jobs will
                  appear here automatically.
                </div>
              </div>
            </div>
          ) : (
            /* =========================================
               JOB LIST
            ========================================== */

            <div
              style={{
                display: "flex",
                flexDirection:
                  "column",
                gap: "12px",
              }}
            >
              {next24HoursJobs.map(
                (
                  item,
                  index
                ) => {
                  const job =
                    item.assignment;

                  const status =
                    normalizeStatus(
                      getAssignmentStatus(
                        job
                      )
                    );

                  const jobTitle =
                    getJobTitle(
                      job,
                      index
                    );

                  const customerName =
                    getCustomerName(
                      job
                    );

                  const scheduledDate =
                    item.dateValue;

                  let StatusIcon =
                    FiClock;

                  let statusColor =
                    "#f59e0b";

                  let statusBackground =
                    "#fffbeb";

                  let statusText =
                    "Pending";

                  if (
                    isInProgressStatus(
                      status
                    )
                  ) {
                    StatusIcon =
                      FiPlay;

                    statusColor =
                      "#2563eb";

                    statusBackground =
                      "#eff6ff";

                    statusText =
                      "In Progress";
                  }

                  if (
                    isCompletedStatus(
                      status
                    )
                  ) {
                    StatusIcon =
                      FiCheckCircle;

                    statusColor =
                      "#16a34a";

                    statusBackground =
                      "#f0fdf4";

                    statusText =
                      "Completed";
                  }

                  const validDate =
                    getValidDate(
                      scheduledDate
                    );

                  const formattedScheduledDate =
                    validDate
                      ? validDate.toLocaleString(
                          [],
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          }
                        )
                      : "";

                  return (
                    <div
                      key={
                        job.id ||
                        job.assignment_id ||
                        job.assignmentId ||
                        `next-24-job-${index}`
                      }
                      style={{
                        display: "flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "space-between",
                        gap: "20px",
                        padding: "18px",
                        border:
                          "1px solid #e2e8f0",
                        borderRadius:
                          "14px",
                        backgroundColor:
                          "#ffffff",
                      }}
                    >
                      {/* LEFT */}

                      <div
                        style={{
                          display:
                            "flex",
                          alignItems:
                            "center",
                          gap: "14px",
                          minWidth: 0,
                        }}
                      >
                        <div
                          style={{
                            width: "42px",
                            height: "42px",
                            borderRadius:
                              "12px",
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
                            flexShrink: 0,
                          }}
                        >
                          <FiTool
                            size={20}
                          />
                        </div>

                        <div
                          style={{
                            minWidth: 0,
                          }}
                        >
                          <div
                            style={{
                              fontSize:
                                "15px",
                              fontWeight:
                                800,
                              color:
                                "#0f172a",
                              overflow:
                                "hidden",
                              textOverflow:
                                "ellipsis",
                              whiteSpace:
                                "nowrap",
                            }}
                          >
                            {jobTitle}
                          </div>

                          <div
                            style={{
                              marginTop:
                                "4px",
                              fontSize:
                                "13px",
                              color:
                                "#64748b",
                            }}
                          >
                            {
                              customerName
                            }
                          </div>

                          {formattedScheduledDate && (
                            <div
                              style={{
                                marginTop:
                                  "5px",
                                display:
                                  "flex",
                                alignItems:
                                  "center",
                                gap: "5px",
                                fontSize:
                                  "12px",
                                color:
                                  "#64748b",
                              }}
                            >
                              <FiClock
                                size={
                                  12
                                }
                              />

                              {
                                formattedScheduledDate
                              }
                            </div>
                          )}
                        </div>
                      </div>

                      {/* STATUS */}

                      <div
                        style={{
                          display:
                            "inline-flex",
                          alignItems:
                            "center",
                          gap: "6px",
                          flexShrink: 0,
                          padding:
                            "7px 10px",
                          borderRadius:
                            "999px",
                          backgroundColor:
                            statusBackground,
                          color:
                            statusColor,
                          fontSize:
                            "12px",
                          fontWeight:
                            700,
                        }}
                      >
                        <StatusIcon
                          size={14}
                        />

                        {statusText}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}

          {/* WINDOW INFO */}

          {!loadingAssignments &&
            next24HoursJobs.length >
              0 && (
              <div
                style={{
                  marginTop:
                    "18px",
                  paddingTop:
                    "16px",
                  borderTop:
                    "1px solid #f1f5f9",
                  fontSize:
                    "12px",
                  color:
                    "#94a3b8",
                  textAlign:
                    "center",
                }}
              >
                Showing scheduled jobs from
                now through the next 24
                hours.
              </div>
            )}
        </div>
      </>
    );
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        backgroundColor:
          "#f8fafc",
        fontFamily: "inherit",
        zIndex: 99999,
        overflow: "hidden",
      }}
    >
      {/* =================================================
          SIDEBAR
      ================================================== */}

      <aside
        style={{
          width: "250px",
          height: "100vh",
          backgroundColor:
            "#ffffff",
          borderRight:
            "1px solid #e2e8f0",
          display: "flex",
          flexDirection:
            "column",
          flexShrink: 0,
        }}
      >
        {/* LOGO */}

        <div
          style={{
            height: "72px",
            padding: "0 20px",
            display: "flex",
            alignItems:
              "center",
            gap: "12px",
            borderBottom:
              "1px solid #e2e8f0",
            boxSizing:
              "border-box",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius:
                "12px",
              backgroundColor:
                "#2563eb",
              display: "flex",
              alignItems:
                "center",
              justifyContent:
                "center",
              color: "#ffffff",
              flexShrink: 0,
            }}
          >
            <FiZap size={21} />
          </div>

          <div>
            <div
              style={{
                fontSize:
                  "16px",
                fontWeight:
                  800,
                color:
                  "#0f172a",
                lineHeight: 1.2,
              }}
            >
              Molla IPS
            </div>

            <div
              style={{
                marginTop:
                  "3px",
                fontSize:
                  "11px",
                color:
                  "#94a3b8",
              }}
            >
              Technician Panel
            </div>
          </div>
        </div>

        {/* MENU */}

        <div
          style={{
            flex: 1,
            padding:
              "24px 14px",
            boxSizing:
              "border-box",
            overflowY:
              "auto",
          }}
        >
          <div
            style={{
              padding:
                "0 10px",
              marginBottom:
                "12px",
              fontSize:
                "11px",
              fontWeight:
                800,
              letterSpacing:
                "0.08em",
              color:
                "#94a3b8",
            }}
          >
            MENU
          </div>

          <nav
            style={{
              display:
                "flex",
              flexDirection:
                "column",
              gap: "5px",
            }}
          >
            {technicianLinks.map(
              (item) => {
                const Icon =
                  item.icon;

                return (
                  <NavLink
                    key={
                      item.name
                    }
                    to={
                      item.path
                    }
                    style={({
                      isActive,
                    }) => ({
                      display:
                        "flex",
                      alignItems:
                        "center",
                      gap: "12px",
                      padding:
                        "11px 12px",
                      borderRadius:
                        "10px",
                      textDecoration:
                        "none",
                      fontSize:
                        "14px",
                      fontWeight:
                        isActive
                          ? 700
                          : 500,
                      color:
                        isActive
                          ? "#2563eb"
                          : "#475569",
                      backgroundColor:
                        isActive
                          ? "#eff6ff"
                          : "transparent",
                      transition:
                        "all 0.2s ease",
                    })}
                  >
                    <Icon size={18} />

                    <span>
                      {
                        item.name
                      }
                    </span>
                  </NavLink>
                );
              }
            )}
          </nav>
        </div>

        {/* ACCOUNT */}

        <div
          style={{
            borderTop:
              "1px solid #e2e8f0",
            padding:
              "18px 16px",
            boxSizing:
              "border-box",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display:
                "flex",
              alignItems:
                "center",
              gap: "10px",
              marginBottom:
                "14px",
            }}
          >
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius:
                  "10px",
                backgroundColor:
                  "#2563eb",
                color:
                  "#ffffff",
                display:
                  "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                fontSize:
                  "15px",
                fontWeight:
                  800,
                flexShrink: 0,
              }}
            >
              {technicianName
                .charAt(0)
                .toUpperCase()}
            </div>

            <div
              style={{
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontSize:
                    "13px",
                  fontWeight:
                    700,
                  color:
                    "#1e293b",
                }}
              >
                {technicianName}
              </div>

              {/* REAL LOGGED-IN EMAIL */}

              <div
                style={{
                  marginTop:
                    "2px",
                  fontSize:
                    "11px",
                  color:
                    "#94a3b8",
                  overflow:
                    "hidden",
                  textOverflow:
                    "ellipsis",
                  whiteSpace:
                    "nowrap",
                }}
              >
                {technicianEmail ||
                  "Technician"}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setShowLogoutConfirm(
                true
              )
            }
            style={{
              width: "100%",
              display:
                "flex",
              alignItems:
                "center",
              gap: "10px",
              padding:
                "10px 12px",
              border: "none",
              borderRadius:
                "10px",
              backgroundColor:
                "transparent",
              color:
                "#ef4444",
              fontSize:
                "14px",
              fontWeight:
                600,
              cursor:
                "pointer",
              transition:
                "background-color 0.2s ease",
            }}
            onMouseEnter={(
              e
            ) => {
              e.currentTarget.style.backgroundColor =
                "#fef2f2";
            }}
            onMouseLeave={(
              e
            ) => {
              e.currentTarget.style.backgroundColor =
                "transparent";
            }}
          >
            <FiLogOut
              size={18}
            />

            Logout
          </button>
        </div>
      </aside>

      {/* =================================================
          MAIN AREA
      ================================================== */}

      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: "100vh",
          display:
            "flex",
          flexDirection:
            "column",
          overflow:
            "hidden",
        }}
      >
        {/* TOPBAR */}

        <header
          style={{
            height: "64px",
            minHeight: "64px",
            backgroundColor:
              "#ffffff",
            borderBottom:
              "1px solid #e2e8f0",
            display:
              "flex",
            alignItems:
              "center",
            justifyContent:
              "space-between",
            padding:
              "0 24px",
            boxSizing:
              "border-box",
            flexShrink: 0,
          }}
        >
          <div>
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
              Technician Panel
            </div>

            <div
              style={{
                marginTop:
                  "2px",
                fontSize:
                  "12px",
                color:
                  "#94a3b8",
              }}
            >
              Manage your service activities
            </div>
          </div>

          {/* RIGHT */}

          <div
            style={{
              display:
                "flex",
              alignItems:
                "center",
              gap: "16px",
            }}
          >
            <button
              type="button"
              onClick={() =>
                navigate(
                  "/technician/notifications"
                )
              }
              style={{
                position:
                  "relative",
                width: "40px",
                height: "40px",
                border: "none",
                backgroundColor:
                  "transparent",
                display:
                  "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                cursor:
                  "pointer",
                color:
                  "#64748b",
              }}
              title="Notifications"
            >
              <FiBell
                size={20}
              />

              <span
                style={{
                  position:
                    "absolute",
                  top: "7px",
                  right: "7px",
                  width: "7px",
                  height: "7px",
                  borderRadius:
                    "50%",
                  backgroundColor:
                    "#ef4444",
                  border:
                    "2px solid #ffffff",
                }}
              />
            </button>

            <div
              style={{
                width: "1px",
                height: "30px",
                backgroundColor:
                  "#e2e8f0",
              }}
            />

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/technician/profile"
                )
              }
              style={{
                border: "none",
                backgroundColor:
                  "transparent",
                display:
                  "flex",
                alignItems:
                  "center",
                gap: "10px",
                cursor:
                  "pointer",
                padding: 0,
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius:
                    "10px",
                  backgroundColor:
                    "#2563eb",
                  color:
                    "#ffffff",
                  display:
                    "flex",
                  alignItems:
                    "center",
                  justifyContent:
                    "center",
                  fontSize:
                    "14px",
                  fontWeight:
                    800,
                }}
              >
                {technicianName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div
                style={{
                  textAlign:
                    "left",
                }}
              >
                <div
                  style={{
                    fontSize:
                      "13px",
                    fontWeight:
                      700,
                    color:
                      "#1e293b",
                  }}
                >
                  {technicianName}
                </div>

                <div
                  style={{
                    marginTop:
                      "2px",
                    fontSize:
                      "10px",
                    color:
                      "#94a3b8",
                  }}
                >
                  Service Technician
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* PAGE */}

        <main
          style={{
            flex: 1,
            overflowY:
              "auto",
            padding:
              "40px 32px",
            boxSizing:
              "border-box",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth:
                "1400px",
              margin:
                "0 auto",
            }}
          >
            {renderPageContent()}
          </div>
        </main>
      </div>

      {/* =================================================
          LOGOUT MODAL
      ================================================== */}

      {showLogoutConfirm && (
        <div
          onClick={() =>
            setShowLogoutConfirm(
              false
            )
          }
          style={{
            position:
              "fixed",
            inset: 0,
            zIndex:
              999999,
            backgroundColor:
              "rgba(15, 23, 42, 0.55)",
            display:
              "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) =>
              e.stopPropagation()
            }
            style={{
              width: "100%",
              maxWidth:
                "420px",
              backgroundColor:
                "#ffffff",
              borderRadius:
                "20px",
              padding:
                "30px",
              boxShadow:
                "0 25px 60px rgba(15, 23, 42, 0.25)",
              boxSizing:
                "border-box",
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius:
                  "15px",
                backgroundColor:
                  "#fef2f2",
                color:
                  "#ef4444",
                display:
                  "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                marginBottom:
                  "18px",
              }}
            >
              <FiLogOut
                size={24}
              />
            </div>

            <h2
              style={{
                margin:
                  "0 0 8px",
                fontSize:
                  "22px",
                fontWeight:
                  800,
                color:
                  "#0f172a",
              }}
            >
              Are you sure?
            </h2>

            <p
              style={{
                margin:
                  "0 0 26px",
                fontSize:
                  "14px",
                lineHeight:
                  1.6,
                color:
                  "#64748b",
              }}
            >
              Are you sure you want to
              logout from your technician
              account?
            </p>

            <div
              style={{
                display:
                  "flex",
                gap: "12px",
                justifyContent:
                  "flex-end",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setShowLogoutConfirm(
                    false
                  )
                }
                style={{
                  flex: 1,
                  border:
                    "1px solid #e2e8f0",
                  borderRadius:
                    "10px",
                  backgroundColor:
                    "#ffffff",
                  color:
                    "#475569",
                  fontSize:
                    "14px",
                  fontWeight:
                    700,
                  padding:
                    "12px 18px",
                  cursor:
                    "pointer",
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={
                  handleLogout
                }
                style={{
                  flex: 1,
                  border:
                    "none",
                  borderRadius:
                    "10px",
                  backgroundColor:
                    "#ef4444",
                  color:
                    "#ffffff",
                  fontSize:
                    "14px",
                  fontWeight:
                    700,
                  padding:
                    "12px 18px",
                  cursor:
                    "pointer",
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          RESPONSIVE
      ================================================== */}

      <style>
        {`
          @media (max-width: 1100px) {
            .technician-stat-grid {
              grid-template-columns: repeat(
                2,
                minmax(0, 1fr)
              ) !important;
            }
          }

          @media (max-width: 800px) {
            aside {
              width: 220px !important;
            }

            main {
              padding: 28px 20px !important;
            }
          }

          @media (max-width: 650px) {
            aside {
              width: 72px !important;
            }

            aside > div:first-child {
              justify-content: center !important;
              padding: 0 !important;
            }

            aside > div:first-child > div:last-child {
              display: none !important;
            }

            aside nav span {
              display: none !important;
            }

            aside nav a {
              justify-content: center !important;
            }

            aside > div:nth-child(2) > div:first-child {
              display: none !important;
            }

            aside > div:last-child {
              padding: 14px 8px !important;
            }

            aside > div:last-child
              > div:first-child
              > div:last-child {
              display: none !important;
            }

            aside > div:last-child
              > div:first-child {
              justify-content: center !important;
            }

            aside button {
              justify-content: center !important;
            }

            aside button {
              font-size: 0 !important;
            }

            aside button svg {
              font-size: initial !important;
            }

            header {
              padding: 0 16px !important;
            }

            header > div:first-child {
              display: none;
            }

            main {
              padding: 24px 16px !important;
            }

            .technician-stat-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 600px) {
            .technician-stat-grid {
              gap: 12px !important;
            }
          }

          @media (max-width: 550px) {
            .technician-stat-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </div>
  );
}